/**
 * Material Service
 * API calls for building materials
 */

import api from './api';

const materialService = {
    /**
     * Get all materials
     * @param {Object} params - Query parameters
     * @returns {Promise}
     */
    getAllMaterials: async (params = {}) => {
        const response = await api.get('/materials', { params });
        return response;
    },

    /**
     * Get material by ID
     * @param {string} id 
     * @returns {Promise}
     */
    getMaterialById: async (id) => {
        const response = await api.get(`/materials/${id}`);
        return response;
    },

    /**
     * Create new material (Admin only)
     * @param {Object} materialData 
     * @returns {Promise}
     */
    createMaterial: async (materialData) => {
        const response = await api.post('/materials', materialData);
        return response;
    },

    /**
     * Update material (Admin only)
     * @param {string} id 
     * @param {Object} materialData 
     * @returns {Promise}
     */
    updateMaterial: async (id, materialData) => {
        const response = await api.put(`/materials/${id}`, materialData);
        return response;
    },

    /**
     * Delete material (Admin only)
     * @param {string} id 
     * @returns {Promise}
     */
    deleteMaterial: async (id) => {
        const response = await api.delete(`/materials/${id}`);
        return response;
    },

    /**
     * Get material categories
     * @returns {Promise}
     */
    getCategories: async () => {
        const response = await api.get('/materials/categories/list');
        return response;
    }
};

export default materialService;
