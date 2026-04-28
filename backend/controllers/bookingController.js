const db = require('../config/database');
const Booking = db.Booking;
const Route = db.Route;
const Seat = db.Seat;
const Bus = db.Bus;
const { jsPDF } = require('jspdf');

// Create booking
exports.createBooking = async (req, res) => {
  try {
    const { route_id, seat_id } = req.body;
    const user_id = req.user.id;

    const route = await Route.findByPk(route_id);
    if (!route) {
      return res.status(404).json({ error: 'Route not found' });
    }

    const seat = await Seat.findByPk(seat_id);
    if (!seat || seat.is_booked) {
      return res.status(400).json({ error: 'Seat not available' });
    }

    const booking = await Booking.create({
      user_id,
      route_id,
      seat_id,
      total_price: route.price,
      status: 'pending'
    });

    // Update seat status
    await seat.update({ is_booked: true });

    // Update available seats in route
    await route.update({ available_seats: route.available_seats - 1 });

    res.status(201).json({
      message: 'Booking created successfully',
      booking
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get user bookings
exports.getUserBookings = async (req, res) => {
  try {
    const user_id = req.user.id;

    const bookings = await Booking.findAll({
      where: { user_id },
      include: [
        { model: Route, include: [Bus] },
        { model: Seat }
      ],
      order: [['booking_date', 'DESC']]
    });

    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Cancel booking
exports.cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const booking = await Booking.findByPk(bookingId);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    if (booking.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    // Update booking status
    await booking.update({ status: 'cancelled' });

    // Release seat
    const seat = await Seat.findByPk(booking.seat_id);
    await seat.update({ is_booked: false });

    // Update available seats
    const route = await Route.findByPk(booking.route_id);
    await route.update({ available_seats: route.available_seats + 1 });

    res.status(200).json({ message: 'Booking cancelled successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Generate e-ticket
exports.generateTicket = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const booking = await Booking.findByPk(bookingId, {
      include: [
        { model: Route, include: [Bus] },
        { model: Seat },
        db.User
      ]
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Generate PDF
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text('Bus Ticket', 105, 20, { align: 'center' });

    doc.setFontSize(12);
    doc.text(`Booking ID: ${booking.booking_id}`, 20, 40);
    doc.text(`Passenger: ${booking.User.name}`, 20, 55);
    doc.text(`Email: ${booking.User.email}`, 20, 70);
    doc.text(`Bus: ${booking.Route.Bus.bus_number}`, 20, 85);
    doc.text(`Type: ${booking.Route.Bus.type}`, 20, 100);
    doc.text(`From: ${booking.Route.source}`, 20, 115);
    doc.text(`To: ${booking.Route.destination}`, 20, 130);
    doc.text(`Departure: ${new Date(booking.Route.departure_time).toLocaleString()}`, 20, 145);
    doc.text(`Seat: ${booking.Seat.seat_number}`, 20, 160);
    doc.text(`Price: ₹${booking.total_price}`, 20, 175);
    doc.text(`Status: ${booking.status.toUpperCase()}`, 20, 190);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=ticket_${booking.booking_id}.pdf`);
    doc.output('arraybuffer', (buffer) => {
      res.send(Buffer.from(buffer, 'binary'));
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all bookings (Admin)
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      include: [
        { model: Route, include: [Bus] },
        { model: Seat },
        db.User
      ]
    });
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
