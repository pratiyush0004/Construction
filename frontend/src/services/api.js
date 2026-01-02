/**
 * Axios API Configuration
 * Base configuration for all API calls
 */

import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true // Important for session cookies
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        // You can add auth tokens here if needed
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => {
        // Return only the data portion of the response
        return response.data;
    },
    (error) => {
        // Handle errors globally
        const message = error.response?.data?.message || error.message || 'An error occurred';

        // Log error in development
        if (process.env.NODE_ENV === 'development') {
            console.error('API Error:', message);
        }

        return Promise.reject(new Error(message));
    }
);

export default api;
