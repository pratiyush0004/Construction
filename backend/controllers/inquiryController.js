/**
 * Inquiry Controller
 * Handles inquiry creation and management
 */

const Inquiry = require('../models/Inquiry');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * @desc    Create new inquiry
 * @route   POST /api/inquiries
 * @access  Public
 */
const createInquiry = asyncHandler(async (req, res) => {
    const { name, email, phone, subject, message, inquiryType, relatedItem } = req.body;

    // Create inquiry
    const inquiry = await Inquiry.create({
        name,
        email,
        phone,
        subject,
        message,
        inquiryType: inquiryType || 'general',
        relatedItem: relatedItem || null
    });

    res.status(201).json({
        success: true,
        message: 'Inquiry submitted successfully. We will contact you soon!',
        data: inquiry
    });
});

/**
 * @desc    Get all inquiries
 * @route   GET /api/inquiries
 * @access  Private (Admin only)
 */
const getAllInquiries = asyncHandler(async (req, res) => {
    const { status, type, limit = 50, page = 1 } = req.query;

    // Build filter
    const filter = {};
    if (status) filter.status = status;
    if (type) filter.inquiryType = type;

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Fetch inquiries
    const inquiries = await Inquiry.find(filter)
        .sort({ createdAt: -1 })
        .limit(Number(limit))
        .skip(skip);

    // Get total count
    const total = await Inquiry.countDocuments(filter);

    res.status(200).json({
        success: true,
        data: inquiries,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / limit)
        }
    });
});

/**
 * @desc    Get inquiry by ID
 * @route   GET /api/inquiries/:id
 * @access  Private (Admin only)
 */
const getInquiryById = asyncHandler(async (req, res) => {
    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
        res.status(404);
        throw new Error('Inquiry not found');
    }

    res.status(200).json({
        success: true,
        data: inquiry
    });
});

/**
 * @desc    Update inquiry status
 * @route   PUT /api/inquiries/:id
 * @access  Private (Admin only)
 */
const updateInquiryStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;

    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
        res.status(404);
        throw new Error('Inquiry not found');
    }

    inquiry.status = status || inquiry.status;
    await inquiry.save();

    res.status(200).json({
        success: true,
        message: 'Inquiry status updated',
        data: inquiry
    });
});

/**
 * @desc    Delete inquiry
 * @route   DELETE /api/inquiries/:id
 * @access  Private (Admin only)
 */
const deleteInquiry = asyncHandler(async (req, res) => {
    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
        res.status(404);
        throw new Error('Inquiry not found');
    }

    await inquiry.deleteOne();

    res.status(200).json({
        success: true,
        message: 'Inquiry deleted successfully'
    });
});

module.exports = {
    createInquiry,
    getAllInquiries,
    getInquiryById,
    updateInquiryStatus,
    deleteInquiry
};
