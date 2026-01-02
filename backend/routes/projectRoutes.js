/**
 * Project Routes
 * Routes for portfolio projects management
 */

const express = require('express');
const router = express.Router();
const {
    getAllProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject
} = require('../controllers/projectController');
const { isAuthenticated } = require('../middleware/authMiddleware');
const { sanitizeInput } = require('../middleware/validation');

// @route   GET /api/projects
// @desc    Get all projects
// @access  Public
router.get('/', getAllProjects);

// @route   GET /api/projects/:id
// @desc    Get project by ID
// @access  Public
router.get('/:id', getProjectById);

// @route   POST /api/projects
// @desc    Create new project
// @access  Private (Admin only)
router.post('/', isAuthenticated, sanitizeInput, createProject);

// @route   PUT /api/projects/:id
// @desc    Update project
// @access  Private (Admin only)
router.put('/:id', isAuthenticated, sanitizeInput, updateProject);

// @route   DELETE /api/projects/:id
// @desc    Delete project
// @access  Private (Admin only)
router.delete('/:id', isAuthenticated, deleteProject);

module.exports = router;
