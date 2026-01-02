/**
 * Inquiry Routes
 * Routes for inquiry management
 */

const express = require('express');
const router = express.Router();
const {
    createInquiry,
    getAllInquiries,
    getInquiryById,
    updateInquiryStatus,
    deleteInquiry
} = require('../controllers/inquiryController');
const { isAuthenticated } = require('../middleware/authMiddleware');
const { validateInquiry, sanitizeInput } = require('../middleware/validation');

// @route   POST /api/inquiries
// @desc    Create new inquiry
// @access  Public
router.post('/', sanitizeInput, validateInquiry, createInquiry);

// @route   GET /api/inquiries
// @desc    Get all inquiries
// @access  Private (Admin only)
router.get('/', isAuthenticated, getAllInquiries);

// @route   GET /api/inquiries/:id
// @desc    Get inquiry by ID
// @access  Private (Admin only)
router.get('/:id', isAuthenticated, getInquiryById);

// @route   PUT /api/inquiries/:id
// @desc    Update inquiry status
// @access  Private (Admin only)
router.put('/:id', isAuthenticated, sanitizeInput, updateInquiryStatus);

// @route   DELETE /api/inquiries/:id
// @desc    Delete inquiry
// @access  Private (Admin only)
router.delete('/:id', isAuthenticated, deleteInquiry);

module.exports = router;
