/**
 * Environment Configuration Module
 * Loads and exports environment variables using dotenv
 */

require('dotenv').config();

module.exports = {
    // Server Configuration
    PORT: process.env.PORT || 5000,
    NODE_ENV: process.env.NODE_ENV || 'development',

    // MongoDB Configuration
    MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/construction_business',

    // Session Configuration
    SESSION_SECRET: process.env.SESSION_SECRET || 'default_secret_key_change_in_production',

    // Frontend URL (for CORS)
    FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',

    // Admin Credentials (for initial setup)
    ADMIN_USERNAME: process.env.ADMIN_USERNAME || 'admin',
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'admin123'
};
