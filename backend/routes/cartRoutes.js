/**
 * Cart Routes
 * API endpoints for shopping cart operations
 */

const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { authenticate } = require('../middleware/authMiddleware');

// All routes require authentication
router.use(authenticate);

// Cart operations
router.get('/', cartController.getCart);
router.post('/add', cartController.addToCart);
router.put('/update', cartController.updateCartItem);
router.delete('/remove/:materialId', cartController.removeFromCart);
router.delete('/clear', cartController.clearCart);

module.exports = router;
