import axios from 'axios';
import toast from 'react-hot-toast';

// Create axios instance with default config
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Request interceptor to add auth token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors globally
API.interceptors.response.use(
  (response) => {
    // Handle successful responses
    if (response.data && response.data.success === false) {
      toast.error(response.data.message || 'Something went wrong');
      return Promise.reject(new Error(response.data.message));
    }
    return response;
  },
  (error) => {
    // Handle response errors
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          toast.error(data.message || 'Bad request');
          break;
        case 401:
          // Clear local storage and redirect to login
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          toast.error('Session expired. Please login again.');
          break;
        case 403:
          toast.error('Access denied. You do not have permission.');
          break;
        case 404:
          toast.error('Resource not found');
          break;
        case 429:
          toast.error('Too many requests. Please try again later.');
          break;
        case 500:
          toast.error('Server error. Please try again later.');
          break;
        default:
          toast.error(data.message || 'Something went wrong');
      }
    } else if (error.request) {
      // Request was made but no response received
      toast.error('Network error. Please check your connection.');
    } else {
      // Something happened in setting up the request
      toast.error('Request error: ' + error.message);
    }
    
    return Promise.reject(error);
  }
);

// Authentication API endpoints
export const authAPI = {
  signup: (data) => API.post('/user/signup', data),
  login: (data) => API.post('/user/login', data),
  logout: () => API.post('/user/logout'),
  profile: () => API.get('/user/profile'),
  updateProfile: (data) => API.put('/user/profile', data),
};

// Products API endpoints
export const productAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `/product?${queryString}` : '/product';
    return API.get(url);
  },
  getById: (id) => API.get(`/product/${id}`),
  create: (data) => API.post('/product/createProduct', data),
  update: (id, data) => API.put(`/product/updateProduct/${id}`, data),
  delete: (id) => API.delete(`/product/deleteProduct/${id}`),
  getFeatured: () => API.get('/product?limit=8&sort=newest'),
  getByCategory: (category) => API.get(`/product?category=${category}`),
};

// Cart API endpoints
export const cartAPI = {
  get: () => API.get('/cart'),
  add: (data) => API.post('/cart', data),
  update: (itemId, data) => API.put(`/cart/${itemId}`, data),
  remove: (itemId) => API.delete(`/cart/${itemId}`),
  clear: () => API.delete('/cart'),
  updateQuantity: (itemId, quantity) => API.put(`/cart/${itemId}`, { quantity }),
};

// Orders API endpoints
export const orderAPI = {
  create: (data) => API.post('/order/create', data),
  getMyOrders: () => API.get('/order/me'),
  getById: (id) => API.get(`/order/${id}`),
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `/order?${queryString}` : '/order';
    return API.get(url);
  },
  updateStatus: (id, data) => API.put(`/order/${id}`, data),
  delete: (id) => API.delete(`/order/${id}`),
  cancel: (id) => API.post(`/order/${id}/cancel`),
  getOrderStats: () => API.get('/order/stats'),
};

// Wishlist API endpoints
export const wishlistAPI = {
  get: () => API.get('/wishlist'),
  add: (productId) => API.post('/wishlist', { productId }),
  remove: (productId) => API.delete(`/wishlist/${productId}`),
  check: (productId) => API.get(`/wishlist/check/${productId}`),
};

// Categories API endpoints
export const categoryAPI = {
  getAll: () => API.get('/categories'),
  getById: (id) => API.get(`/categories/${id}`),
  getProducts: (categoryId) => API.get(`/categories/${categoryId}/products`),
};

// Reviews API endpoints
export const reviewAPI = {
  getProductReviews: (productId) => API.get(`/reviews/product/${productId}`),
  create: (data) => API.post('/reviews', data),
  update: (reviewId, data) => API.put(`/reviews/${reviewId}`, data),
  delete: (reviewId) => API.delete(`/reviews/${reviewId}`),
  getUserReviews: () => API.get('/reviews/user'),
};

// File upload API endpoint
export const uploadAPI = {
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return API.post('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  uploadMultiple: (files) => {
    const formData = new FormData();
    files.forEach((file, index) => {
      formData.append(`images[${index}]`, file);
    });
    return API.post('/upload/multiple', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

// Helper function for handling image uploads
export const handleImageUpload = async (file) => {
  try {
    // In production, you would upload to a cloud service or your backend
    // For now, we'll use a placeholder service
    if (import.meta.env.PROD) {
      const response = await uploadAPI.uploadImage(file);
      return response.data.url;
    } else {
      // Mock upload for development
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result);
        };
        reader.readAsDataURL(file);
      });
    }
  } catch (error) {
    toast.error('Failed to upload image');
    throw error;
  }
};

// Helper function for pagination
export const paginate = (array, page, limit) => {
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  return {
    items: array.slice(startIndex, endIndex),
    total: array.length,
    pages: Math.ceil(array.length / limit),
    currentPage: page,
  };
};

// Export default axios instance
export default API;
