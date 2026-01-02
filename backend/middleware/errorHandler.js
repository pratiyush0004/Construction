/**
 * Error Handling Middleware
 * Centralized error handling for the application
 */

/**
 * Not Found Error Handler
 * Catches 404 errors for undefined routes
 */
const notFound = (req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error);
};

/**
 * Global Error Handler
 * Handles all errors and sends appropriate response
 * @param {Error} err - Error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Next middleware function
 */
const errorHandler = (err, req, res, next) => {
    // Status code: use existing status code or default to 500
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    // Log error for debugging (in development)
    if (process.env.NODE_ENV === 'development') {
        console.error('❌ Error:', err.message);
        console.error('Stack:', err.stack);
    }

    // Send error response
    res.status(statusCode).json({
        success: false,
        message: err.message,
        // Only send stack trace in development
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
        // Mongoose validation errors
        errors: err.errors ? Object.keys(err.errors).map(key => ({
            field: key,
            message: err.errors[key].message
        })) : undefined
    });
};

/**
 * Async Error Handler Wrapper
 * Wraps async route handlers to catch errors
 * @param {Function} fn - Async function to wrap
 * @returns {Function} - Wrapped function
 */
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
    notFound,
    errorHandler,
    asyncHandler
};
