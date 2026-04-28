const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.post('/bus', authMiddleware, adminMiddleware, adminController.addBus);
router.post('/route', authMiddleware, adminMiddleware, adminController.addRoute);
router.get('/stats', authMiddleware, adminMiddleware, adminController.getDashboardStats);
router.delete('/route/:routeId', authMiddleware, adminMiddleware, adminController.deleteRoute);

module.exports = router;
