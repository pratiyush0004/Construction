/**
 * Order Controller
 * Handle order operations
 */

const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Material = require('../models/Material');

// Create new order
exports.createOrder = async (req, res) => {
    try {
        const { shippingAddress, notes } = req.body;

        // Get user's cart
        const cart = await Cart.findOne({ user: req.user._id }).populate('items.material');
        
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        // Verify stock availability for all items
        for (const item of cart.items) {
            const material = await Material.findById(item.material._id);
            if (!material.inStock || material.stock < item.quantity) {
                return res.status(400).json({ 
                    message: `Insufficient stock for ${material.name}` 
                });
            }
        }

        // Create order items
        const orderItems = cart.items.map(item => ({
            material: item.material._id,
            materialName: item.material.name,
            quantity: item.quantity,
            price: item.price,
            unit: item.material.unit
        }));

        // Create order
        const order = new Order({
            user: req.user._id,
            items: orderItems,
            totalAmount: cart.totalAmount,
            shippingAddress,
            notes: notes || ''
        });

        await order.save();

        // Clear cart
        cart.items = [];
        cart.totalAmount = 0;
        await cart.save();

        res.status(201).json(order);
    } catch (error) {
        console.error('Create order error:', error);
        res.status(500).json({ message: 'Failed to create order' });
    }
};

// Get user's orders
exports.getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id })
            .populate('items.material')
            .sort({ createdAt: -1 });
        
        res.json(orders);
    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({ message: 'Failed to get orders' });
    }
};

// Get single order
exports.getOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('items.material')
            .populate('user', 'name email phone');
        
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Check if user owns this order or is admin
        if (order.user._id.toString() !== req.user._id.toString() && req.user.userType !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(order);
    } catch (error) {
        console.error('Get order error:', error);
        res.status(500).json({ message: 'Failed to get order' });
    }
};

// Admin: Get all orders
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('user', 'name email phone')
            .populate('items.material')
            .sort({ createdAt: -1 });
        
        res.json(orders);
    } catch (error) {
        console.error('Get all orders error:', error);
        res.status(500).json({ message: 'Failed to get orders' });
    }
};

// Admin: Update order status
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status, adminNotes } = req.body;
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        order.status = status;
        if (adminNotes) {
            order.adminNotes = adminNotes;
        }

        // If confirmed, reduce stock quantities
        if (status === 'confirmed' && order.status === 'pending') {
            for (const item of order.items) {
                const material = await Material.findById(item.material);
                if (material) {
                    material.stock -= item.quantity;
                    if (material.stock === 0) {
                        material.inStock = false;
                    }
                    await material.save();
                }
            }
        }

        await order.save();
        await order.populate('user', 'name email phone');
        await order.populate('items.material');

        res.json(order);
    } catch (error) {
        console.error('Update order status error:', error);
        res.status(500).json({ message: 'Failed to update order status' });
    }
};

// Admin: Delete order
exports.deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json({ message: 'Order deleted successfully' });
    } catch (error) {
        console.error('Delete order error:', error);
        res.status(500).json({ message: 'Failed to delete order' });
    }
};
