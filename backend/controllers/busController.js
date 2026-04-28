const db = require('../config/database');
const Bus = db.Bus;
const Route = db.Route;
const Seat = db.Seat;
const { Op } = require('sequelize');

// Search buses
exports.searchBuses = async (req, res) => {
  try {
    const { source, destination, date } = req.query;

    if (!source || !destination) {
      return res.status(400).json({ error: 'Source and destination are required' });
    }

    // Build where clause
    const whereClause = {
      source: { [Op.like]: `%${source}%` },
      destination: { [Op.like]: `%${destination}%` }
    };

    // If date is provided, filter by date
    if (date) {
      const selectedDate = new Date(date);
      const startOfDay = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
      const endOfDay = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate() + 1);
      
      whereClause.departure_time = {
        [Op.between]: [startOfDay, endOfDay]
      };
    }

    const routes = await Route.findAll({
      where: whereClause,
      include: [{ model: Bus }],
      order: [['departure_time', 'ASC']]
    });

    res.status(200).json(routes);
  } catch (err) {
    console.error('Search error:', err);
    res.status(500).json({ error: err.message });
  }
};

// Get bus details with seats
exports.getBusSeats = async (req, res) => {
  try {
    const { routeId } = req.params;

    const route = await Route.findByPk(routeId, {
      include: [{ model: Bus }]
    });

    if (!route) {
      return res.status(404).json({ error: 'Route not found' });
    }

    const seats = await Seat.findAll({
      where: { bus_id: route.bus_id }
    });

    res.status(200).json({
      route,
      seats
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all buses (Admin)
exports.getAllBuses = async (req, res) => {
  try {
    const buses = await Bus.findAll({
      include: [{ model: Route }]
    });
    res.status(200).json(buses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
