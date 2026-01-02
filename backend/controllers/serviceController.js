/**
 * Service Controller
 * Handles construction services management
 */

const Service = require('../models/Service');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * @desc    Get all services
 * @route   GET /api/services
 * @access  Public
 */
const getAllServices = asyncHandler(async (req, res) => {
    const { active } = req.query;

    // Build filter
    const filter = {};
    if (active !== undefined) filter.active = active === 'true';

    // Fetch services
    const services = await Service.find(filter).sort({ order: 1, createdAt: -1 });

    res.status(200).json({
        success: true,
        count: services.length,
        data: services
    });
});

/**
 * @desc    Get service by ID
 * @route   GET /api/services/:id
 * @access  Public
 */
const getServiceById = asyncHandler(async (req, res) => {
    const service = await Service.findById(req.params.id);

    if (!service) {
        res.status(404);
        throw new Error('Service not found');
    }

    res.status(200).json({
        success: true,
        data: service
    });
});

/**
 * @desc    Create new service
 * @route   POST /api/services
 * @access  Private (Admin only)
 */
const createService = asyncHandler(async (req, res) => {
    const { title, description, icon, features, image, active, order } = req.body;

    const service = await Service.create({
        title,
        description,
        icon: icon || '🏗️',
        features: features || [],
        image: image || undefined,
        active: active !== undefined ? active : true,
        order: order || 0
    });

    res.status(201).json({
        success: true,
        message: 'Service created successfully',
        data: service
    });
});

/**
 * @desc    Update service
 * @route   PUT /api/services/:id
 * @access  Private (Admin only)
 */
const updateService = asyncHandler(async (req, res) => {
    const service = await Service.findById(req.params.id);

    if (!service) {
        res.status(404);
        throw new Error('Service not found');
    }

    // Update fields
    const { title, description, icon, features, image, active, order } = req.body;

    service.title = title || service.title;
    service.description = description || service.description;
    service.icon = icon || service.icon;
    service.features = features || service.features;
    service.image = image || service.image;
    service.active = active !== undefined ? active : service.active;
    service.order = order !== undefined ? order : service.order;

    await service.save();

    res.status(200).json({
        success: true,
        message: 'Service updated successfully',
        data: service
    });
});

/**
 * @desc    Delete service
 * @route   DELETE /api/services/:id
 * @access  Private (Admin only)
 */
const deleteService = asyncHandler(async (req, res) => {
    const service = await Service.findById(req.params.id);

    if (!service) {
        res.status(404);
        throw new Error('Service not found');
    }

    await service.deleteOne();

    res.status(200).json({
        success: true,
        message: 'Service deleted successfully'
    });
});

module.exports = {
    getAllServices,
    getServiceById,
    createService,
    updateService,
    deleteService
};
