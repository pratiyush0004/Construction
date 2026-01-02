/**
 * Service Service
 * API calls for construction services
 */

import api from './api';

const serviceService = {
    /**
     * Get all services
     * @param {Object} params - Query parameters
     * @returns {Promise}
     */
    getAllServices: async (params = {}) => {
        const response = await api.get('/services', { params });
        return response;
    },

    /**
     * Get service by ID
     * @param {string} id 
     * @returns {Promise}
     */
    getServiceById: async (id) => {
        const response = await api.get(`/services/${id}`);
        return response;
    },

    /**
     * Create new service (Admin only)
     * @param {Object} serviceData 
     * @returns {Promise}
     */
    createService: async (serviceData) => {
        const response = await api.post('/services', serviceData);
        return response;
    },

    /**
     * Update service (Admin only)
     * @param {string} id 
     * @param {Object} serviceData 
     * @returns {Promise}
     */
    updateService: async (id, serviceData) => {
        const response = await api.put(`/services/${id}`, serviceData);
        return response;
    },

    /**
     * Delete service (Admin only)
     * @param {string} id 
     * @returns {Promise}
     */
    deleteService: async (id) => {
        const response = await api.delete(`/services/${id}`);
        return response;
    }
};

export default serviceService;
