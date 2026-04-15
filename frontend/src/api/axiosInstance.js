import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000, // 10 seconds
});

// ─── REQUEST INTERCEPTOR ───────────────────────────────────────────────────────
// Automatically attaches JWT token to every outgoing request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('talkngo_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ─── RESPONSE INTERCEPTOR ──────────────────────────────────────────────────────
// Handles common errors globally so you don't repeat this in every component
api.interceptors.response.use(
    (response) => response, // success → pass through
    (error) => {
        const status = error?.response?.status;

        if (status === 401) {
            // Token expired or invalid → logout and redirect to login
            localStorage.removeItem('talkngo_token');
            localStorage.removeItem('talkngo_user');
            window.location.href = '/login';
            toast.error('Session expired. Please login again.');
        } else if (status === 403) {
            toast.error('You are not authorized to do this.');
        } else if (status === 404) {
            toast.error('Resource not found.');
        } else if (status === 500) {
            toast.error('Server error. Please try again later.');
        } else if (!error.response) {
            // No response from server (network issue)
            toast.error('Network error. Check your internet connection.');
        }

        return Promise.reject(error);
    }
);

export default api;
