/**
 * Server Entry Point
 * Starts the HTTP server and connects to MongoDB
 */

const http = require('http');
const app = require('./app');
const connectDB = require('./config/db');
const config = require('./config/env');

// Connect to MongoDB
connectDB();

// Create HTTP server
const server = http.createServer(app);

// Start server
const PORT = config.PORT;

server.listen(PORT, () => {
    console.log('');
    console.log('🚀 ============================================');
    console.log(`🏗️  Construction Business API Server`);
    console.log('🚀 ============================================');
    console.log(`📡 Server running on port: ${PORT}`);
    console.log(`🌍 Environment: ${config.NODE_ENV}`);
    console.log(`🔗 API URL: http://localhost:${PORT}`);
    console.log(`🔗 Frontend URL: ${config.FRONTEND_URL}`);
    console.log('🚀 ============================================');
    console.log('');
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error(`❌ Unhandled Rejection: ${err.message}`);
    // Close server & exit process
    server.close(() => process.exit(1));
});

// Handle SIGTERM
process.on('SIGTERM', () => {
    console.log('👋 SIGTERM received. Shutting down gracefully...');
    server.close(() => {
        console.log('✅ Process terminated');
    });
});
