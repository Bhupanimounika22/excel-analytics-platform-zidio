import axios from 'axios';

// Base API URL - can be changed from environment variable or default to localhost:5001
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token to all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('Adding token to request:', config.url);
    } else {
      console.log('No token found for request:', config.url);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.log('API Error:', error.response?.status, error.response?.data);
    // Handle 401 errors (unauthorized) - redirect to login
    if (error.response?.status === 401) {
      console.log('Unauthorized, redirecting to login');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API endpoints object for easy reference
export const API_ENDPOINTS = {
  // Auth endpoints
  REGISTER: '/api/users/register',
  LOGIN: '/api/users/login',
  
  // User endpoints
  PROFILE: '/api/users/profile',
  UPDATE_PROFILE: '/api/users/profile',
  CHANGE_PASSWORD: '/api/users/password',
  
  // Upload endpoints
  UPLOAD_FILE: '/api/users/upload',
  GET_UPLOADS: '/api/users/uploads',
  GET_AI_SUMMARY: (id) => `/api/users/uploads/${id}/ai-summary`,
  
  // Feedback endpoints
  SUBMIT_FEEDBACK: '/api/users/bug-report',
  
  // Admin endpoints
  ADMIN_USERS: '/api/users/admin/users',
  ADMIN_DELETE_USER: (id) => `/api/users/admin/users/${id}`,
  ADMIN_DISABLE_USER: (id) => `/api/users/admin/users/${id}/disable`,
  ADMIN_ENABLE_USER: (id) => `/api/users/admin/users/${id}/enable`,
  ADMIN_UPLOADS: '/api/users/admin/uploads',
  ADMIN_BUG_REPORTS: '/api/users/admin/bug-reports',
  ADMIN_ANALYTICS: '/api/users/admin/analytics',
  SYSTEM_HEALTH: '/api/system/health',
};

// API service functions
export const authAPI = {
  register: (userData) => api.post(API_ENDPOINTS.REGISTER, userData),
  login: (credentials) => api.post(API_ENDPOINTS.LOGIN, credentials),
};

export const userAPI = {
  getProfile: () => api.get(API_ENDPOINTS.PROFILE),
  updateProfile: (data) => api.put(API_ENDPOINTS.UPDATE_PROFILE, data),
  changePassword: (data) => api.put(API_ENDPOINTS.CHANGE_PASSWORD, data),
};

export const uploadAPI = {
  uploadFile: (formData) => api.post(API_ENDPOINTS.UPLOAD_FILE, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getUploads: () => api.get(API_ENDPOINTS.GET_UPLOADS),
  getAISummary: (id) => api.get(API_ENDPOINTS.GET_AI_SUMMARY(id)),
};

export const feedbackAPI = {
  submitFeedback: (data) => api.post(API_ENDPOINTS.SUBMIT_FEEDBACK, data),
};

export const adminAPI = {
  getUsers: () => api.get(API_ENDPOINTS.ADMIN_USERS),
  deleteUser: (id) => api.delete(API_ENDPOINTS.ADMIN_DELETE_USER(id)),
  disableUser: (id) => api.put(API_ENDPOINTS.ADMIN_DISABLE_USER(id)),
  enableUser: (id) => api.put(API_ENDPOINTS.ADMIN_ENABLE_USER(id)),
  getAllUploads: () => api.get(API_ENDPOINTS.ADMIN_UPLOADS),
  getBugReports: () => api.get(API_ENDPOINTS.ADMIN_BUG_REPORTS),
  getAnalytics: () => api.get(API_ENDPOINTS.ADMIN_ANALYTICS),
  getSystemHealth: () => api.get(API_ENDPOINTS.SYSTEM_HEALTH),
};

export default api; 