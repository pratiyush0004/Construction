/**
 * Authentication Routes
 * Routes for user and admin authentication
 */

const express = require('express');
const router = express.Router();
const { login, logout, checkAuth, register, userLogin, checkUserAuth } = require('../controllers/authController');
const { isAuthenticated } = require('../middleware/authMiddleware');
const { sanitizeInput } = require('../middleware/validation');

// User Routes
// @route   POST /api/auth/register
// @desc    User registration
// @access  Public
router.post('/register', sanitizeInput, register);

// @route   POST /api/auth/user/login
// @desc    User login
// @access  Public
router.post('/user/login', sanitizeInput, userLogin);

// @route   GET /api/auth/user/check
// @desc    Check user authentication status
// @access  Public
router.get('/user/check', checkUserAuth);

// Admin Routes
// @route   POST /api/auth/login
// @desc    Admin login
// @access  Public
router.post('/login', sanitizeInput, login);

// @route   POST /api/auth/logout
// @desc    User/Admin logout
// @access  Private
router.post('/logout', isAuthenticated, logout);

// @route   GET /api/auth/check
// @desc    Check admin authentication status
// @access  Public
router.get('/check', checkAuth);

module.exports = router;
