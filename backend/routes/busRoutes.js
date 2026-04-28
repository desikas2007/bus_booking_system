const express = require('express');
const router = express.Router();
const busController = require('../controllers/busController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/search', busController.searchBuses);
router.get('/:routeId/seats', authMiddleware, busController.getBusSeats);
router.get('/', busController.getAllBuses);

module.exports = router;
