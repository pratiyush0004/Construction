/**
 * Project Controller
 * Handles portfolio projects management
 */

const Project = require('../models/Project');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * @desc    Get all projects
 * @route   GET /api/projects
 * @access  Public
 */
const getAllProjects = asyncHandler(async (req, res) => {
    const { category, featured } = req.query;

    // Build filter
    const filter = {};
    if (category) filter.category = category.toLowerCase();
    if (featured !== undefined) filter.featured = featured === 'true';

    // Fetch projects
    const projects = await Project.find(filter).sort({ featured: -1, completedDate: -1 });

    res.status(200).json({
        success: true,
        count: projects.length,
        data: projects
    });
});

/**
 * @desc    Get project by ID
 * @route   GET /api/projects/:id
 * @access  Public
 */
const getProjectById = asyncHandler(async (req, res) => {
    const project = await Project.findById(req.params.id);

    if (!project) {
        res.status(404);
        throw new Error('Project not found');
    }

    res.status(200).json({
        success: true,
        data: project
    });
});

/**
 * @desc    Create new project
 * @route   POST /api/projects
 * @access  Private (Admin only)
 */
const createProject = asyncHandler(async (req, res) => {
    const { title, description, category, location, client, duration, completedDate, images, featured } = req.body;

    const project = await Project.create({
        title,
        description,
        category: category.toLowerCase(),
        location,
        client: client || 'Confidential',
        duration,
        completedDate,
        images: images || [],
        featured: featured || false
    });

    res.status(201).json({
        success: true,
        message: 'Project created successfully',
        data: project
    });
});

/**
 * @desc    Update project
 * @route   PUT /api/projects/:id
 * @access  Private (Admin only)
 */
const updateProject = asyncHandler(async (req, res) => {
    const project = await Project.findById(req.params.id);

    if (!project) {
        res.status(404);
        throw new Error('Project not found');
    }

    // Update fields
    const { title, description, category, location, client, duration, completedDate, images, featured } = req.body;

    project.title = title || project.title;
    project.description = description || project.description;
    project.category = category ? category.toLowerCase() : project.category;
    project.location = location || project.location;
    project.client = client || project.client;
    project.duration = duration || project.duration;
    project.completedDate = completedDate || project.completedDate;
    project.images = images || project.images;
    project.featured = featured !== undefined ? featured : project.featured;

    await project.save();

    res.status(200).json({
        success: true,
        message: 'Project updated successfully',
        data: project
    });
});

/**
 * @desc    Delete project
 * @route   DELETE /api/projects/:id
 * @access  Private (Admin only)
 */
const deleteProject = asyncHandler(async (req, res) => {
    const project = await Project.findById(req.params.id);

    if (!project) {
        res.status(404);
        throw new Error('Project not found');
    }

    await project.deleteOne();

    res.status(200).json({
        success: true,
        message: 'Project deleted successfully'
    });
});

module.exports = {
    getAllProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject
};
