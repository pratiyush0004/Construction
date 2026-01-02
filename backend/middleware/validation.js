/**
 * Input Validation Middleware
 * Validates request data before processing
 */

/**
 * Validate inquiry data
 */
const validateInquiry = (req, res, next) => {
    const { name, email, phone, subject, message } = req.body;
    const errors = [];

    // Name validation
    if (!name || name.trim().length < 2) {
        errors.push({ field: 'name', message: 'Name must be at least 2 characters' });
    }

    // Email validation
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!email || !emailRegex.test(email)) {
        errors.push({ field: 'email', message: 'Please provide a valid email address' });
    }

    // Phone validation (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phone || !phoneRegex.test(phone.replace(/\s|-/g, ''))) {
        errors.push({ field: 'phone', message: 'Please provide a valid 10-digit phone number' });
    }

    // Subject validation
    if (!subject || subject.trim().length < 3) {
        errors.push({ field: 'subject', message: 'Subject must be at least 3 characters' });
    }

    // Message validation
    if (!message || message.trim().length < 10) {
        errors.push({ field: 'message', message: 'Message must be at least 10 characters' });
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors
        });
    }

    next();
};

/**
 * Validate material data
 */
const validateMaterial = (req, res, next) => {
    const { name, category, description, price, unit } = req.body;
    const errors = [];

    if (!name || name.trim().length < 2) {
        errors.push({ field: 'name', message: 'Material name must be at least 2 characters' });
    }

    const validCategories = ['cement', 'bricks', 'sand', 'steel', 'aggregates', 'tiles', 'other'];
    if (!category || !validCategories.includes(category.toLowerCase())) {
        errors.push({ field: 'category', message: 'Invalid category' });
    }

    if (!description || description.trim().length < 10) {
        errors.push({ field: 'description', message: 'Description must be at least 10 characters' });
    }

    if (!price || isNaN(price) || Number(price) < 0) {
        errors.push({ field: 'price', message: 'Price must be a positive number' });
    }

    const validUnits = ['bag', 'ton', 'piece', 'sq.ft', 'cubic meter', 'kg'];
    if (!unit || !validUnits.includes(unit)) {
        errors.push({ field: 'unit', message: 'Invalid unit' });
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors
        });
    }

    next();
};

/**
 * Sanitize input to prevent injection attacks
 * Removes potentially harmful characters
 */
const sanitizeInput = (req, res, next) => {
    if (req.body) {
        Object.keys(req.body).forEach(key => {
            if (typeof req.body[key] === 'string') {
                // Remove HTML tags and script tags
                req.body[key] = req.body[key]
                    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                    .replace(/<[^>]+>/g, '')
                    .trim();
            }
        });
    }
    next();
};

module.exports = {
    validateInquiry,
    validateMaterial,
    sanitizeInput
};
