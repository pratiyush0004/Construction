/**
 * Material Routes
 * Routes for building materials management
 */

const express = require('express');
const router = express.Router();
const {
    getAllMaterials,
    getMaterialById,
    createMaterial,
    updateMaterial,
    deleteMaterial,
    getCategories
} = require('../controllers/materialController');
const { isAuthenticated } = require('../middleware/authMiddleware');
const { validateMaterial, sanitizeInput } = require('../middleware/validation');

// Special route for categories - must come before /:id route
// @route   GET /api/materials/categories/list
// @desc    Get material categories
// @access  Public
router.get('/categories/list', getCategories);

// @route   GET /api/materials
// @desc    Get all materials
// @access  Public
router.get('/', getAllMaterials);

// @route   GET /api/materials/:id
// @desc    Get material by ID
// @access  Public
router.get('/:id', getMaterialById);

// @route   POST /api/materials
// @desc    Create new material
// @access  Private (Admin only)
router.post('/', isAuthenticated, sanitizeInput, validateMaterial, createMaterial);

// @route   PUT /api/materials/:id
// @desc    Update material
// @access  Private (Admin only)
router.put('/:id', isAuthenticated, sanitizeInput, validateMaterial, updateMaterial);

// @route   DELETE /api/materials/:id
// @desc    Delete material
// @access  Private (Admin only)
router.delete('/:id', isAuthenticated, deleteMaterial);

module.exports = router;
