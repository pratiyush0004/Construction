/**
 * Service Model
 * Schema for construction services offered
 */

const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Service title is required'],
        trim: true,
        minlength: [3, 'Title must be at least 3 characters']
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        minlength: [20, 'Description must be at least 20 characters']
    },
    icon: {
        type: String,
        default: '🏗️'
    },
    features: [{
        type: String,
        trim: true
    }],
    image: {
        type: String,
        default: 'https://via.placeholder.com/400x300?text=Service'
    },
    active: {
        type: Boolean,
        default: true
    },
    order: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Index for ordering
serviceSchema.index({ order: 1 });

module.exports = mongoose.model('Service', serviceSchema);
