/**
 * Project Model
 * Schema for portfolio/completed projects
 */

const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Project title is required'],
        trim: true,
        minlength: [3, 'Title must be at least 3 characters']
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        minlength: [20, 'Description must be at least 20 characters']
    },
    category: {
        type: String,
        required: [true, 'Please provide project category'],
        enum: {
            values: ['residential', 'commercial', 'renovation', 'interior', 'railway', 'bridges', 'roads', 'other'],
            message: 'Category must be one of: residential, commercial, renovation, interior, railway, bridges, roads, or other'
        }
    },
    location: {
        type: String,
        required: [true, 'Location is required'],
        trim: true
    },
    client: {
        type: String,
        trim: true,
        default: 'Confidential'
    },
    duration: {
        type: String,
        trim: true
    },
    completedDate: {
        type: Date,
        required: [true, 'Completion date is required']
    },
    images: [{
        type: String,
        default: 'https://via.placeholder.com/600x400?text=Project+Image'
    }],
    featured: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Index for faster queries
projectSchema.index({ featured: -1, completedDate: -1 });
projectSchema.index({ category: 1 });

module.exports = mongoose.model('Project', projectSchema);
