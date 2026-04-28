const db = require('../config/database');
const Bus = db.Bus;
const Route = db.Route;
const Seat = db.Seat;

// Add new bus
exports.addBus = async (req, res) => {
  try {
    const { bus_number, type, total_seats, operator } = req.body;

    const bus = await Bus.create({
      bus_number,
      type,
      total_seats,
      operator
    });

    // Create seats for this bus
    for (let i = 1; i <= total_seats; i++) {
      await Seat.create({
        bus_id: bus.id,
        seat_number: `${String.fromCharCode(65 + Math.floor((i - 1) / 10))}${(i % 10) || 10}`,
        is_booked: false
      });
    }

    res.status(201).json({
      message: 'Bus added successfully',
      bus
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add route
exports.addRoute = async (req, res) => {
  try {
    const { bus_id, source, destination, departure_time, arrival_time, price } = req.body;

    const bus = await Bus.findByPk(bus_id);
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }

    const route = await Route.create({
      bus_id,
      source,
      destination,
      departure_time,
      arrival_time,
      price,
      available_seats: bus.total_seats
    });

    res.status(201).json({
      message: 'Route added successfully',
      route
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const totalBuses = await Bus.count();
    const totalRoutes = await Route.count();
    const totalBookings = await db.Booking.count();
    const totalRevenue = await db.Payment.sum('amount');

    res.status(200).json({
      totalBuses,
      totalRoutes,
      totalBookings,
      totalRevenue: totalRevenue || 0
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete route
exports.deleteRoute = async (req, res) => {
  try {
    const { routeId } = req.params;

    const route = await Route.findByPk(routeId);
    if (!route) {
      return res.status(404).json({ error: 'Route not found' });
    }

    await route.destroy();
    res.status(200).json({ message: 'Route deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
