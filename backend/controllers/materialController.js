/**
 * Material Controller
 * Handles building materials CRUD operations
 */

const Material = require('../models/Material');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * @desc    Get all materials
 * @route   GET /api/materials
 * @access  Public
 */
const getAllMaterials = asyncHandler(async (req, res) => {
    const { category, featured, inStock } = req.query;

    // Build filter
    const filter = {};
    if (category) filter.category = category.toLowerCase();
    if (featured !== undefined) filter.featured = featured === 'true';
    if (inStock !== undefined) filter.inStock = inStock === 'true';

    // Fetch materials
    const materials = await Material.find(filter).sort({ featured: -1, createdAt: -1 });

    res.status(200).json({
        success: true,
        count: materials.length,
        data: materials
    });
});

/**
 * @desc    Get material by ID
 * @route   GET /api/materials/:id
 * @access  Public
 */
const getMaterialById = asyncHandler(async (req, res) => {
    const material = await Material.findById(req.params.id);

    if (!material) {
        res.status(404);
        throw new Error('Material not found');
    }

    res.status(200).json({
        success: true,
        data: material
    });
});

/**
 * @desc    Create new material
 * @route   POST /api/materials
 * @access  Private (Admin only)
 */
const createMaterial = asyncHandler(async (req, res) => {
    const { name, category, description, price, unit, image, inStock, featured } = req.body;

    const material = await Material.create({
        name,
        category: category.toLowerCase(),
        description,
        price,
        unit,
        image: image || undefined,
        inStock: inStock !== undefined ? inStock : true,
        featured: featured || false
    });

    res.status(201).json({
        success: true,
        message: 'Material created successfully',
        data: material
    });
});

/**
 * @desc    Update material
 * @route   PUT /api/materials/:id
 * @access  Private (Admin only)
 */
const updateMaterial = asyncHandler(async (req, res) => {
    const material = await Material.findById(req.params.id);

    if (!material) {
        res.status(404);
        throw new Error('Material not found');
    }

    // Update fields
    const { name, category, description, price, unit, image, inStock, featured } = req.body;

    material.name = name || material.name;
    material.category = category ? category.toLowerCase() : material.category;
    material.description = description || material.description;
    material.price = price !== undefined ? price : material.price;
    material.unit = unit || material.unit;
    material.image = image || material.image;
    material.inStock = inStock !== undefined ? inStock : material.inStock;
    material.featured = featured !== undefined ? featured : material.featured;

    await material.save();

    res.status(200).json({
        success: true,
        message: 'Material updated successfully',
        data: material
    });
});

/**
 * @desc    Delete material
 * @route   DELETE /api/materials/:id
 * @access  Private (Admin only)
 */
const deleteMaterial = asyncHandler(async (req, res) => {
    const material = await Material.findById(req.params.id);

    if (!material) {
        res.status(404);
        throw new Error('Material not found');
    }

    await material.deleteOne();

    res.status(200).json({
        success: true,
        message: 'Material deleted successfully'
    });
});

/**
 * @desc    Get material categories
 * @route   GET /api/materials/categories/list
 * @access  Public
 */
const getCategories = asyncHandler(async (req, res) => {
    const categories = ['cement', 'bricks', 'sand', 'steel', 'aggregates', 'tiles', 'other'];

    res.status(200).json({
        success: true,
        data: categories
    });
});

module.exports = {
    getAllMaterials,
    getMaterialById,
    createMaterial,
    updateMaterial,
    deleteMaterial,
    getCategories
};
