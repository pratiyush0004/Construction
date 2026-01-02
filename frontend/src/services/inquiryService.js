/**
 * Inquiry Service
 * API calls for inquiry management
 */

import api from './api';

const inquiryService = {
    /**
     * Submit new inquiry
     * @param {Object} inquiryData 
     * @returns {Promise}
     */
    submitInquiry: async (inquiryData) => {
        const response = await api.post('/inquiries', inquiryData);
        return response;
    },

    /**
     * Get all inquiries (Admin only)
     * @param {Object} params - Query parameters
     * @returns {Promise}
     */
    getAllInquiries: async (params = {}) => {
        const response = await api.get('/inquiries', { params });
        return response;
    },

    /**
     * Get inquiry by ID (Admin only)
     * @param {string} id 
     * @returns {Promise}
     */
    getInquiryById: async (id) => {
        const response = await api.get(`/inquiries/${id}`);
        return response;
    },

    /**
     * Update inquiry status (Admin only)
     * @param {string} id 
     * @param {string} status 
     * @returns {Promise}
     */
    updateInquiryStatus: async (id, status) => {
        const response = await api.put(`/inquiries/${id}`, { status });
        return response;
    },

    /**
     * Delete inquiry (Admin only)
     * @param {string} id 
     * @returns {Promise}
     */
    deleteInquiry: async (id) => {
        const response = await api.delete(`/inquiries/${id}`);
        return response;
    }
};

export default inquiryService;
