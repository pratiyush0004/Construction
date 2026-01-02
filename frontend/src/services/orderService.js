/**
 * Order Service
 * API calls for order operations
 */

import api from './api';

const orderService = {
    // Create new order
    createOrder: async (shippingAddress, notes) => {
        try {
            const response = await api.post('/orders', {
                shippingAddress,
                notes
            });
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to create order';
        }
    },

    // Get user's orders
    getUserOrders: async () => {
        try {
            const response = await api.get('/orders/my-orders');
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to get orders';
        }
    },

    // Get single order
    getOrder: async (orderId) => {
        try {
            const response = await api.get(`/orders/${orderId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to get order';
        }
    },

    // Admin: Get all orders
    getAllOrders: async () => {
        try {
            const response = await api.get('/orders');
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to get orders';
        }
    },

    // Admin: Update order status
    updateOrderStatus: async (orderId, status, adminNotes) => {
        try {
            const response = await api.put(`/orders/${orderId}/status`, {
                status,
                adminNotes
            });
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to update order status';
        }
    },

    // Admin: Delete order
    deleteOrder: async (orderId) => {
        try {
            const response = await api.delete(`/orders/${orderId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to delete order';
        }
    }
};

export default orderService;
