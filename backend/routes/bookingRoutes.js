const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, bookingController.createBooking);
router.get('/my-bookings', authMiddleware, bookingController.getUserBookings);
router.delete('/:bookingId', authMiddleware, bookingController.cancelBooking);
router.get('/:bookingId/ticket', authMiddleware, bookingController.generateTicket);
router.get('/', authMiddleware, adminMiddleware, bookingController.getAllBookings);

module.exports = router;
