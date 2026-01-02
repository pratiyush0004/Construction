/**
 * Authentication Service
 * API calls for admin authentication
 */

import api from './api';

const authService = {
    /**
     * Admin login
     * @param {string} username 
     * @param {string} password 
     * @returns {Promise}
     */
    login: async (username, password) => {
        const response = await api.post('/auth/login', { username, password });
        return response;
    },

    /**
     * Admin logout
     * @returns {Promise}
     */
    logout: async () => {
        const response = await api.post('/auth/logout');
        return response;
    },

    /**
     * Check authentication status
     * @returns {Promise}
     */
    checkAuth: async () => {
        const response = await api.get('/auth/check');
        return response;
    }
};

export default authService;
