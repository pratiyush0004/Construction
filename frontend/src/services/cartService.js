/**
 * Cart Service
 * API calls for shopping cart operations
 */

import api from './api';

const cartService = {
    // Get user's cart
    getCart: async () => {
        try {
            const response = await api.get('/cart');
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to get cart';
        }
    },

    // Add item to cart
    addToCart: async (materialId, quantity) => {
        try {
            const response = await api.post('/cart/add', {
                materialId,
                quantity
            });
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to add to cart';
        }
    },

    // Update cart item quantity
    updateCartItem: async (materialId, quantity) => {
        try {
            const response = await api.put('/cart/update', {
                materialId,
                quantity
            });
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to update cart';
        }
    },

    // Remove item from cart
    removeFromCart: async (materialId) => {
        try {
            const response = await api.delete(`/cart/remove/${materialId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to remove item';
        }
    },

    // Clear cart
    clearCart: async () => {
        try {
            const response = await api.delete('/cart/clear');
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to clear cart';
        }
    }
};

export default cartService;
