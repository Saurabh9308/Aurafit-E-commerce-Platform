import { authAPI } from './api';
import toast from 'react-hot-toast';

/**
 * Authentication service for handling user authentication
 */
class AuthService {
  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Promise<Object>} - User data and token
   */
  async register(userData) {
    try {
      const response = await authAPI.signup(userData);
      
      if (response.data.success) {
        // Store token and user data in localStorage
        const { user, token } = response.data;
        this.setAuthData(user, token);
        
        toast.success('Account created successfully!');
        return { user, token };
      }
      
      throw new Error(response.data.message || 'Registration failed');
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  /**
   * Login user
   * @param {Object} credentials - Login credentials
   * @returns {Promise<Object>} - User data and token
   */
  async login(credentials) {
    try {
      const response = await authAPI.login(credentials);
      
      if (response.data.success) {
        // Store token and user data in localStorage
        const { user, token } = response.data;
        this.setAuthData(user, token);
        
        toast.success('Logged in successfully!');
        return { user, token };
      }
      
      throw new Error(response.data.message || 'Login failed');
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  /**
   * Logout user
   */
  async logout() {
    try {
      await authAPI.logout();
    } catch {
      void 0;
    } finally {
      this.clearAuthData();
      toast.success('Logged out successfully!');
    }
  }

  /**
   * Get current user profile
   * @returns {Promise<Object>} - User profile data
   */
  async getProfile() {
    try {
      const response = await authAPI.profile();
      
      if (response.data.success) {
        return response.data.user;
      }
      
      throw new Error('Failed to fetch profile');
    } catch (error) {
      console.error('Get profile error:', error);
      this.clearAuthData();
      throw error;
    }
  }

  /**
   * Update user profile
   * @param {Object} profileData - Updated profile data
   * @returns {Promise<Object>} - Updated user data
   */
  async updateProfile(profileData) {
    try {
      const response = await authAPI.updateProfile(profileData);
      
      if (response.data.success) {
        const user = response.data.user;
        // Update stored user data
        const currentUser = this.getCurrentUser();
        const updatedUser = { ...currentUser, ...user };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        toast.success('Profile updated successfully!');
        return updatedUser;
      }
      
      throw new Error(response.data.message || 'Profile update failed');
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  }

  /**
   * Check if user is authenticated
   * @returns {boolean} - Authentication status
   */
  isAuthenticated() {
    const token = this.getToken();
    if (!token) return false;

    try {
      // Check if token is expired
      const payload = JSON.parse(atob(token.split('.')[1]));
      const isExpired = payload.exp * 1000 < Date.now();
      
      if (isExpired) {
        this.clearAuthData();
        return false;
      }
      
      return true;
    } catch (error) {
      console.error('Token validation error:', error);
      this.clearAuthData();
      return false;
    }
  }

  /**
   * Get current user from localStorage
   * @returns {Object|null} - Current user data
   */
  getCurrentUser() {
    try {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  }

  /**
   * Get auth token from localStorage
   * @returns {string|null} - Auth token
   */
  getToken() {
    return localStorage.getItem('token');
  }

  /**
   * Set authentication data in localStorage
   * @param {Object} user - User data
   * @param {string} token - Auth token
   */
  setAuthData(user, token) {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
  }

  /**
   * Clear authentication data from localStorage
   */
  clearAuthData() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }

  /**
   * Check if user has specific role
   * @param {string} role - Role to check
   * @returns {boolean} - Has role or not
   */
  hasRole(role) {
    const user = this.getCurrentUser();
    return user && user.role === role;
  }

  /**
   * Check if user is admin
   * @returns {boolean} - Is admin or not
   */
  isAdmin() {
    return this.hasRole('admin');
  }

  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean} - Is valid email or not
   */
  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  /**
   * Validate password strength
   * @param {string} password - Password to validate
   * @returns {Object} - Validation result with score and feedback
   */
  validatePassword(password) {
    let score = 0;
    const feedback = [];

    if (password.length >= 8) score++;
    else feedback.push('Password should be at least 8 characters long');

    if (/[A-Z]/.test(password)) score++;
    else feedback.push('Include at least one uppercase letter');

    if (/[a-z]/.test(password)) score++;
    else feedback.push('Include at least one lowercase letter');

    if (/[0-9]/.test(password)) score++;
    else feedback.push('Include at least one number');

    if (/[^A-Za-z0-9]/.test(password)) score++;
    else feedback.push('Include at least one special character');

    const strength = score <= 2 ? 'weak' : score <= 4 ? 'medium' : 'strong';

    return {
      score,
      strength,
      feedback: feedback.length > 0 ? feedback : ['Strong password!'],
      isValid: score >= 3
    };
  }

  /**
   * Refresh auth token
   * @returns {Promise<string|null>} - New token or null
   */
  async refreshToken() {
    try {
      // This would typically call a refresh token endpoint
      const currentToken = this.getToken();
      if (!currentToken) return null;

      // Mock refresh for now - in production, you'd call your backend
      // const response = await API.post('/auth/refresh', { token: currentToken });
      // return response.data.token;
      
      return currentToken;
    } catch (error) {
      console.error('Refresh token error:', error);
      this.clearAuthData();
      return null;
    }
  }

  /**
   * Initialize authentication state
   * @returns {Promise<Object|null>} - User data if authenticated
   */
  async initialize() {
    if (!this.isAuthenticated()) {
      return null;
    }

    try {
      const user = await this.getProfile();
      return user;
    } catch {
      this.clearAuthData();
      return null;
    }
  }
}

// Create singleton instance
const authService = new AuthService();

export default authService;
