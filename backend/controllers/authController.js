/**
 * Authentication Controller
 * Handles user/admin login, logout, registration, and session management
 */

const Admin = require('../models/Admin');
const User = require('../models/User');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * @desc    Admin login
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = asyncHandler(async (req, res) => {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
        res.status(400);
        throw new Error('Please provide username and password');
    }

    // Find admin by username
    const admin = await Admin.findOne({ username: username.toLowerCase() });

    if (!admin) {
        res.status(401);
        throw new Error('Invalid credentials');
    }

    // Check password
    const isPasswordValid = admin.comparePassword(password);

    if (!isPasswordValid) {
        res.status(401);
        throw new Error('Invalid credentials');
    }

    // Create session
    req.session.isAuthenticated = true;
    req.session.adminId = admin._id;
    req.session.username = admin.username;
    req.session.userType = 'admin';

    res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
            username: admin.username,
            id: admin._id
        }
    });
});

/**
 * @desc    Admin logout
 * @route   POST /api/auth/logout
 * @access  Private
 */
const logout = asyncHandler(async (req, res) => {
    // Destroy session
    req.session.destroy((err) => {
        if (err) {
            res.status(500);
            throw new Error('Could not log out, please try again');
        }

        res.clearCookie('connect.sid');
        res.status(200).json({
            success: true,
            message: 'Logout successful'
        });
    });
});

/**
 * @desc    Check authentication status
 * @route   GET /api/auth/check
 * @access  Public
 */
const checkAuth = asyncHandler(async (req, res) => {
    if (req.session && req.session.isAuthenticated) {
        res.status(200).json({
            success: true,
            isAuthenticated: true,
            data: {
                username: req.session.username,
                id: req.session.adminId
            }
        });
    } else {
        res.status(200).json({
            success: true,
            isAuthenticated: false
        });
    }
});

/**
 * @desc    User registration
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = asyncHandler(async (req, res) => {
    const { name, email, phone, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
        res.status(400);
        throw new Error('Please provide name, email, and password');
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
        res.status(400);
        throw new Error('User already exists with this email');
    }

    // Create new user
    const user = await User.create({
        name,
        email: email.toLowerCase(),
        phone,
        password
    });

    // Create session
    req.session.isAuthenticated = true;
    req.session.userId = user._id;
    req.session.userEmail = user.email;
    req.session.userName = user.name;
    req.session.userType = 'user';

    res.status(201).json({
        success: true,
        message: 'Registration successful',
        data: {
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone
        }
    });
});

/**
 * @desc    User login
 * @route   POST /api/auth/user/login
 * @access  Public
 */
const userLogin = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
        res.status(400);
        throw new Error('Please provide email and password');
    }

    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
        res.status(401);
        throw new Error('Invalid credentials');
    }

    // Check password
    const isPasswordValid = user.comparePassword(password);

    if (!isPasswordValid) {
        res.status(401);
        throw new Error('Invalid credentials');
    }

    // Create session
    req.session.isAuthenticated = true;
    req.session.userId = user._id;
    req.session.userEmail = user.email;
    req.session.userName = user.name;
    req.session.userType = 'user';

    res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone
        }
    });
});

/**
 * @desc    Check user authentication status
 * @route   GET /api/auth/user/check
 * @access  Public
 */
const checkUserAuth = asyncHandler(async (req, res) => {
    if (req.session && req.session.isAuthenticated && req.session.userType === 'user') {
        res.status(200).json({
            success: true,
            isAuthenticated: true,
            data: {
                id: req.session.userId,
                name: req.session.userName,
                email: req.session.userEmail
            }
        });
    } else {
        res.status(200).json({
            success: true,
            isAuthenticated: false
        });
    }
});

module.exports = {
    login,
    logout,
    checkAuth,
    register,
    userLogin,
    checkUserAuth
};
