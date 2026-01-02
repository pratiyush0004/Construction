/**
 * Authentication Middleware
 * Protects routes that require admin authentication
 */

/**
 * Check if user is authenticated (admin or regular user)
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Next middleware function
 */
const authenticate = (req, res, next) => {
    // Check if session exists and user is logged in
    if (req.session && req.session.isAuthenticated) {
        // Add user info to request
        req.user = {
            _id: req.session.userId || req.session.adminId,
            userType: req.session.userType || 'user'
        };
        return next();
    }

    // User is not authenticated
    return res.status(401).json({
        success: false,
        message: 'Authentication required. Please login to access this resource.'
    });
};

/**
 * Check if user is authenticated (backward compatibility)
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Next middleware function
 */
const isAuthenticated = (req, res, next) => {
    // Check if session exists and user is logged in
    if (req.session && req.session.isAuthenticated && req.session.adminId) {
        // User is authenticated, proceed to next middleware
        return next();
    }

    // User is not authenticated
    return res.status(401).json({
        success: false,
        message: 'Authentication required. Please login to access this resource.'
    });
};

/**
 * Check if user is admin
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Next middleware function
 */
const isAdmin = (req, res, next) => {
    if (req.session && req.session.isAuthenticated && req.session.userType === 'admin') {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: 'Admin access required.'
    });
};

/**
 * Optional authentication check (doesn't block request)
 * Useful for routes that behave differently for authenticated users
 */
const checkAuth = (req, res, next) => {
    if (req.session && req.session.isAuthenticated) {
        req.isAuth = true;
    } else {
        req.isAuth = false;
    }
    next();
};

module.exports = {
    authenticate,
    isAuthenticated,
    isAdmin,
    checkAuth
};
