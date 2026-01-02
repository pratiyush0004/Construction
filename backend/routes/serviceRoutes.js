/**
 * Service Routes
 * Routes for construction services management
 */

const express = require('express');
const router = express.Router();
const {
    getAllServices,
    getServiceById,
    createService,
    updateService,
    deleteService
} = require('../controllers/serviceController');
const { isAuthenticated } = require('../middleware/authMiddleware');
const { sanitizeInput } = require('../middleware/validation');

// @route   GET /api/services
// @desc    Get all services
// @access  Public
router.get('/', getAllServices);

// @route   GET /api/services/:id
// @desc    Get service by ID
// @access  Public
router.get('/:id', getServiceById);

// @route   POST /api/services
// @desc    Create new service
// @access  Private (Admin only)
router.post('/', isAuthenticated, sanitizeInput, createService);

// @route   PUT /api/services/:id
// @desc    Update service
// @access  Private (Admin only)
router.put('/:id', isAuthenticated, sanitizeInput, updateService);

// @route   DELETE /api/services/:id
// @desc    Delete service
// @access  Private (Admin only)
router.delete('/:id', isAuthenticated, deleteService);

module.exports = router;
