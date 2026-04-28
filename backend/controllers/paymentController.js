const db = require('../config/database');
const Booking = db.Booking;
const Payment = db.Payment;

// Create payment (Razorpay integration placeholder)
exports.createPayment = async (req, res) => {
  try {
    const { booking_id, amount, payment_method } = req.body;

    const booking = await Booking.findByPk(booking_id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    const payment = await Payment.create({
      booking_id,
      amount,
      payment_method,
      payment_status: 'pending'
    });

    // In production, integrate with Razorpay here
    // For now, simulate success
    await payment.update({ payment_status: 'completed' });
    await booking.update({ status: 'confirmed' });

    res.status(201).json({
      message: 'Payment processed successfully',
      payment
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get payment details
exports.getPaymentDetails = async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await Payment.findByPk(paymentId, {
      include: [{ model: Booking }]
    });

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    res.status(200).json(payment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
