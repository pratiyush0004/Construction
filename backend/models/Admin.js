/**
 * Admin Model
 * Schema for admin user authentication
 */

const mongoose = require('mongoose');
const crypto = require('crypto');

const adminSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: true,
        trim: true,
        lowercase: true,
        minlength: [3, 'Username must be at least 3 characters']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

/**
 * Hash password using crypto module before saving
 * This is a simplified hashing - in production consider bcrypt
 */
adminSchema.pre('save', function (next) {
    // Only hash if password is modified
    if (!this.isModified('password')) {
        return next();
    }

    // Create hash using crypto module (taught in Node.js fundamentals)
    this.password = crypto
        .createHash('sha256')
        .update(this.password)
        .digest('hex');

    next();
});

/**
 * Method to compare passwords
 * @param {String} candidatePassword - Password to check
 * @returns {Boolean} - True if passwords match
 */
adminSchema.methods.comparePassword = function (candidatePassword) {
    const hashedCandidate = crypto
        .createHash('sha256')
        .update(candidatePassword)
        .digest('hex');

    return this.password === hashedCandidate;
};

module.exports = mongoose.model('Admin', adminSchema);
