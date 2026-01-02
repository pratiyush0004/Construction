/**
 * Cart Controller
 * Handle shopping cart operations
 */

const Cart = require('../models/Cart');
const Material = require('../models/Material');

// Get user's cart
exports.getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id }).populate('items.material');
        
        if (!cart) {
            return res.json({ items: [], totalAmount: 0 });
        }

        res.json(cart);
    } catch (error) {
        console.error('Get cart error:', error);
        res.status(500).json({ message: 'Failed to get cart' });
    }
};

// Add item to cart
exports.addToCart = async (req, res) => {
    try {
        const { materialId, quantity } = req.body;

        // Verify material exists and is in stock
        const material = await Material.findById(materialId);
        if (!material) {
            return res.status(404).json({ message: 'Material not found' });
        }

        if (!material.inStock || material.stock < quantity) {
            return res.status(400).json({ message: 'Insufficient stock available' });
        }

        // Find or create cart
        let cart = await Cart.findOne({ user: req.user._id });
        
        if (!cart) {
            cart = new Cart({
                user: req.user._id,
                items: []
            });
        }

        // Check if material already in cart
        const existingItemIndex = cart.items.findIndex(
            item => item.material.toString() === materialId
        );

        if (existingItemIndex > -1) {
            // Update quantity
            cart.items[existingItemIndex].quantity += quantity;
            
            // Check if new quantity exceeds stock
            if (cart.items[existingItemIndex].quantity > material.stock) {
                return res.status(400).json({ message: 'Requested quantity exceeds available stock' });
            }
        } else {
            // Add new item
            cart.items.push({
                material: materialId,
                quantity: quantity,
                price: material.price
            });
        }

        await cart.save();
        await cart.populate('items.material');
        
        res.json(cart);
    } catch (error) {
        console.error('Add to cart error:', error);
        res.status(500).json({ message: 'Failed to add item to cart' });
    }
};

// Update cart item quantity
exports.updateCartItem = async (req, res) => {
    try {
        const { materialId, quantity } = req.body;

        const cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        // Verify stock availability
        const material = await Material.findById(materialId);
        if (quantity > material.stock) {
            return res.status(400).json({ message: 'Requested quantity exceeds available stock' });
        }

        const itemIndex = cart.items.findIndex(
            item => item.material.toString() === materialId
        );

        if (itemIndex === -1) {
            return res.status(404).json({ message: 'Item not found in cart' });
        }

        if (quantity === 0) {
            cart.items.splice(itemIndex, 1);
        } else {
            cart.items[itemIndex].quantity = quantity;
        }

        await cart.save();
        await cart.populate('items.material');
        
        res.json(cart);
    } catch (error) {
        console.error('Update cart error:', error);
        res.status(500).json({ message: 'Failed to update cart' });
    }
};

// Remove item from cart
exports.removeFromCart = async (req, res) => {
    try {
        const { materialId } = req.params;

        const cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        cart.items = cart.items.filter(
            item => item.material.toString() !== materialId
        );

        await cart.save();
        await cart.populate('items.material');
        
        res.json(cart);
    } catch (error) {
        console.error('Remove from cart error:', error);
        res.status(500).json({ message: 'Failed to remove item' });
    }
};

// Clear cart
exports.clearCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            return res.json({ message: 'Cart already empty' });
        }

        cart.items = [];
        cart.totalAmount = 0;
        await cart.save();
        
        res.json(cart);
    } catch (error) {
        console.error('Clear cart error:', error);
        res.status(500).json({ message: 'Failed to clear cart' });
    }
};
