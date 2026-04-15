import api from './axiosInstance';

export const authService = {
    // Register a new user
    signup: (data) => api.post('/auth/signup', data),
    // data = { name, email, password }

    // Login existing user → returns { user, token }
    login: (data) => api.post('/auth/login', data),
    // data = { email, password }

    // Logout (invalidate token on backend)
    logout: () => api.post('/auth/logout'),

    // Get logged-in user's profile
    getMe: () => api.get('/auth/me'),

    // Update user profile
    updateProfile: (data) => api.put('/auth/profile', data),
    // data = { name, phone, avatar }

    // Change password
    changePassword: (data) => api.put('/auth/change-password', data),
    // data = { currentPassword, newPassword }
};
