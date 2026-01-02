/**
 * Material Model
 * Schema for building materials catalog
 */

const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Material name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters']
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: ['cement', 'bricks', 'sand', 'steel', 'aggregates', 'tiles', 'other'],
        lowercase: true
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        minlength: [10, 'Description must be at least 10 characters']
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price must be positive']
    },
    unit: {
        type: String,
        required: [true, 'Unit is required'],
        enum: ['bag', 'ton', 'piece', 'sq.ft', 'cubic meter', 'kg'],
        default: 'piece'
    },
    image: {
        type: String,
        default: 'https://via.placeholder.com/300x200?text=Material'
    },
    inStock: {
        type: Boolean,
        default: true
    },
    stock: {
        type: Number,
        default: 0,
        min: [0, 'Stock cannot be negative']
    },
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
materialSchema.index({ category: 1 });
materialSchema.index({ featured: -1, createdAt: -1 });

module.exports = mongoose.model('Material', materialSchema);
