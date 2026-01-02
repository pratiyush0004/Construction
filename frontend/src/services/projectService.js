/**
 * Project Service
 * API calls for portfolio projects
 */

import api from './api';

const projectService = {
    /**
     * Get all projects
     * @param {Object} params - Query parameters
     * @returns {Promise}
     */
    getAllProjects: async (params = {}) => {
        const response = await api.get('/projects', { params });
        return response;
    },

    /**
     * Get project by ID
     * @param {string} id 
     * @returns {Promise}
     */
    getProjectById: async (id) => {
        const response = await api.get(`/projects/${id}`);
        return response;
    },

    /**
     * Create new project (Admin only)
     * @param {Object} projectData 
     * @returns {Promise}
     */
    createProject: async (projectData) => {
        const response = await api.post('/projects', projectData);
        return response;
    },

    /**
     * Update project (Admin only)
     * @param {string} id 
     * @param {Object} projectData 
     * @returns {Promise}
     */
    updateProject: async (id, projectData) => {
        const response = await api.put(`/projects/${id}`, projectData);
        return response;
    },

    /**
     * Delete project (Admin only)
     * @param {string} id 
     * @returns {Promise}
     */
    deleteProject: async (id) => {
        const response = await api.delete(`/projects/${id}`);
        return response;
    }
};

export default projectService;
