/**
 * User Model
 * Schema for regular user authentication and profile
 */

const mongoose = require('mongoose');
const crypto = require('crypto');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    phone: {
        type: String,
        trim: true,
        match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number']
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
 */
userSchema.pre('save', function (next) {
    // Only hash if password is modified
    if (!this.isModified('password')) {
        return next();
    }

    // Create hash using crypto module
    this.password = crypto
        .createHash('sha256')
        .update(this.password)
        .digest('hex');

    next();
});

/**
 * Method to compare password for login
 * @param {string} candidatePassword - Password to check
 * @returns {boolean} - True if password matches
 */
userSchema.methods.comparePassword = function (candidatePassword) {
    const hashedPassword = crypto
        .createHash('sha256')
        .update(candidatePassword)
        .digest('hex');

    return hashedPassword === this.password;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
