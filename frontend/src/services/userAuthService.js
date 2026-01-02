/**
 * User Authentication Service
 * Handles user registration, login, logout, and authentication checks
 */

import api from './api';

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @returns {Promise<Object>} - API response
 */
export const register = async (userData) => {
    try {
        const response = await api.post('/auth/register', userData);
        return response.data;
    } catch (error) {
        throw error.response?.data?.message || 'Registration failed';
    }
};

/**
 * Login user
 * @param {Object} credentials - User login credentials (email, password)
 * @returns {Promise<Object>} - API response
 */
export const userLogin = async (credentials) => {
    try {
        const response = await api.post('/auth/user/login', credentials);
        return response.data;
    } catch (error) {
        throw error.response?.data?.message || 'Login failed';
    }
};

/**
 * Logout user
 * @returns {Promise<Object>} - API response
 */
export const logout = async () => {
    try {
        const response = await api.post('/auth/logout');
        return response.data;
    } catch (error) {
        throw error.response?.data?.message || 'Logout failed';
    }
};

/**
 * Check if user is authenticated
 * @returns {Promise<Object>} - Authentication status
 */
export const checkUserAuth = async () => {
    try {
        const response = await api.get('/auth/user/check');
        return response.data;
    } catch (error) {
        return { success: false, isAuthenticated: false };
    }
};
