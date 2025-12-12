/**
 * Application constants and configuration
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
};

// Application Configuration
export const APP_CONFIG = {
  NAME: 'Aurafit',
  VERSION: '1.0.0',
  DESCRIPTION: 'Premium Fitness Apparel Store',
  THEME_COLOR: '#667eea',
  SUPPORT_EMAIL: 'support@aurafit.com',
  SUPPORT_PHONE: '+1 (555) 123-4567',
  ADDRESS: '123 Fitness Street, New York, NY 10001',
};

// Product Categories
export const CATEGORIES = {
  MEN: 'men',
  WOMEN: 'women',
  KIDS: 'kids',
  ALL: 'all',
};

export const CATEGORY_LABELS = {
  [CATEGORIES.MEN]: "Men's Wear",
  [CATEGORIES.WOMEN]: "Women's Wear",
  [CATEGORIES.KIDS]: "Kid's Wear",
  [CATEGORIES.ALL]: "All Products",
};

// Product Sizes
export const SIZES = {
  XS: 'XS',
  S: 'S',
  M: 'M',
  L: 'L',
  XL: 'XL',
  XXL: 'XXL',
};

export const SIZE_LABELS = {
  [SIZES.XS]: 'Extra Small',
  [SIZES.S]: 'Small',
  [SIZES.M]: 'Medium',
  [SIZES.L]: 'Large',
  [SIZES.XL]: 'Extra Large',
  [SIZES.XXL]: 'Double Extra Large',
};

// Order Status
export const ORDER_STATUS = {
  PROCESSING: 'Processing',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
  REFUNDED: 'Refunded',
};

export const ORDER_STATUS_COLORS = {
  [ORDER_STATUS.PROCESSING]: '#ffa502',
  [ORDER_STATUS.SHIPPED]: '#2ed573',
  [ORDER_STATUS.DELIVERED]: '#1e90ff',
  [ORDER_STATUS.CANCELLED]: '#ff4757',
  [ORDER_STATUS.REFUNDED]: '#666',
};

export const ORDER_STATUS_ICONS = {
  [ORDER_STATUS.PROCESSING]: '⏳',
  [ORDER_STATUS.SHIPPED]: '🚚',
  [ORDER_STATUS.DELIVERED]: '✅',
  [ORDER_STATUS.CANCELLED]: '❌',
  [ORDER_STATUS.REFUNDED]: '💰',
};

// Payment Methods
export const PAYMENT_METHODS = {
  CARD: 'card',
  PAYPAL: 'paypal',
  APPLE_PAY: 'apple_pay',
  GOOGLE_PAY: 'google_pay',
  COD: 'cash_on_delivery',
};

export const PAYMENT_METHOD_LABELS = {
  [PAYMENT_METHODS.CARD]: 'Credit/Debit Card',
  [PAYMENT_METHODS.PAYPAL]: 'PayPal',
  [PAYMENT_METHODS.APPLE_PAY]: 'Apple Pay',
  [PAYMENT_METHODS.GOOGLE_PAY]: 'Google Pay',
  [PAYMENT_METHODS.COD]: 'Cash on Delivery',
};

// Shipping Options
export const SHIPPING_OPTIONS = {
  STANDARD: {
    id: 'standard',
    name: 'Standard Shipping',
    price: 5.00,
    duration: '5-7 business days',
    freeThreshold: 50,
  },
  EXPRESS: {
    id: 'express',
    name: 'Express Shipping',
    price: 12.00,
    duration: '2-3 business days',
    freeThreshold: 100,
  },
  NEXT_DAY: {
    id: 'next_day',
    name: 'Next Day Delivery',
    price: 25.00,
    duration: '1 business day',
    freeThreshold: 150,
  },
};

// Product Filters
export const FILTERS = {
  SORT_OPTIONS: [
    { value: 'newest', label: 'Newest Arrivals' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'popular', label: 'Most Popular' },
  ],
  
  PRICE_RANGES: [
    { label: 'Under $25', min: 0, max: 25 },
    { label: '$25 - $50', min: 25, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: '$100 - $200', min: 100, max: 200 },
    { label: 'Over $200', min: 200, max: 1000 },
  ],
  
  RATINGS: [
    { value: 5, label: '5 Stars & Up' },
    { value: 4, label: '4 Stars & Up' },
    { value: 3, label: '3 Stars & Up' },
    { value: 2, label: '2 Stars & Up' },
    { value: 1, label: '1 Star & Up' },
  ],
};

// User Roles
export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
  MODERATOR: 'moderator',
};

// Validation Rules
export const VALIDATION_RULES = {
  EMAIL: {
    required: 'Email is required',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Invalid email address',
    },
  },
  PASSWORD: {
    required: 'Password is required',
    minLength: {
      value: 6,
      message: 'Password must be at least 6 characters',
    },
  },
  NAME: {
    required: 'Name is required',
    minLength: {
      value: 2,
      message: 'Name must be at least 2 characters',
    },
    maxLength: {
      value: 50,
      message: 'Name cannot exceed 50 characters',
    },
  },
  PHONE: {
    pattern: {
      value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/,
      message: 'Invalid phone number',
    },
  },
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'token',
  USER_DATA: 'user',
  CART_DATA: 'cart',
  WISHLIST_DATA: 'wishlist',
  RECENT_SEARCHES: 'recent_searches',
  THEME_PREFERENCE: 'theme',
  LANGUAGE_PREFERENCE: 'language',
};

// Toast Messages
export const TOAST_MESSAGES = {
  SUCCESS: {
    LOGIN: 'Logged in successfully!',
    LOGOUT: 'Logged out successfully!',
    SIGNUP: 'Account created successfully!',
    PROFILE_UPDATE: 'Profile updated successfully!',
    ADD_TO_CART: 'Item added to cart!',
    REMOVE_FROM_CART: 'Item removed from cart!',
    CLEAR_CART: 'Cart cleared successfully!',
    ADD_TO_WISHLIST: 'Added to wishlist!',
    REMOVE_FROM_WISHLIST: 'Removed from wishlist!',
    ORDER_PLACED: 'Order placed successfully!',
    ORDER_CANCELLED: 'Order cancelled successfully!',
    REVIEW_SUBMITTED: 'Review submitted successfully!',
    PASSWORD_CHANGED: 'Password changed successfully!',
  },
  
  ERROR: {
    LOGIN: 'Invalid email or password',
    SIGNUP: 'Registration failed. Please try again.',
    NETWORK: 'Network error. Please check your connection.',
    SERVER: 'Server error. Please try again later.',
    UNAUTHORIZED: 'You need to login to access this page.',
    FORBIDDEN: 'You do not have permission to access this resource.',
    NOT_FOUND: 'Resource not found.',
    VALIDATION: 'Please check your input and try again.',
    CART_EMPTY: 'Your cart is empty.',
    OUT_OF_STOCK: 'This item is out of stock.',
    PAYMENT_FAILED: 'Payment failed. Please try again.',
  },
  
  INFO: {
    ADDING: 'Adding to cart...',
    PROCESSING: 'Processing...',
    LOADING: 'Loading...',
    SAVING: 'Saving...',
    UPDATING: 'Updating...',
    DELETING: 'Deleting...',
  },
};

// Routes
export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAILS: '/product/:id',
  CART: '/cart',
  CHECKOUT: '/checkout',
  LOGIN: '/login',
  SIGNUP: '/signup',
  PROFILE: '/profile',
  ORDERS: '/orders',
  ORDER_DETAILS: '/orders/:id',
  WISHLIST: '/wishlist',
  ABOUT: '/about',
  CONTACT: '/contact',
  FAQ: '/faq',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  RETURNS: '/returns',
  SHIPPING: '/shipping',
  
  // Admin routes
  ADMIN: '/admin',
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_ORDERS: '/admin/orders',
  ADMIN_USERS: '/admin/users',
  ADMIN_DASHBOARD: '/admin/dashboard',
};

// Theme Colors
export const COLORS = {
  PRIMARY: '#667eea',
  PRIMARY_DARK: '#5a6fd8',
  SECONDARY: '#764ba2',
  ACCENT: '#ff4757',
  SUCCESS: '#2ed573',
  WARNING: '#ffa502',
  DANGER: '#ff4757',
  INFO: '#1e90ff',
  
  // Neutrals
  DARK: '#2d3436',
  GRAY_DARK: '#636e72',
  GRAY: '#b2bec3',
  GRAY_LIGHT: '#dfe6e9',
  LIGHT: '#f5f6fa',
  WHITE: '#ffffff',
  
  // Gradients
  GRADIENT_PRIMARY: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  GRADIENT_SUCCESS: 'linear-gradient(135deg, #2ed573 0%, #1dd1a1 100%)',
  GRADIENT_WARNING: 'linear-gradient(135deg, #ffa502 0%, #ff7f00 100%)',
  GRADIENT_DANGER: 'linear-gradient(135deg, #ff4757 0%, #ff6b81 100%)',
  GRADIENT_DARK: 'linear-gradient(135deg, #2d3436 0%, #636e72 100%)',
};

// Animation Durations
export const ANIMATION = {
  FAST: '0.2s',
  NORMAL: '0.3s',
  SLOW: '0.5s',
  VERY_SLOW: '1s',
};

// Breakpoints for responsive design
export const BREAKPOINTS = {
  XS: 0,
  SM: 576,
  MD: 768,
  LG: 992,
  XL: 1200,
  XXL: 1400,
};

export const MEDIA_QUERIES = {
  SM: `@media (min-width: ${BREAKPOINTS.SM}px)`,
  MD: `@media (min-width: ${BREAKPOINTS.MD}px)`,
  LG: `@media (min-width: ${BREAKPOINTS.LG}px)`,
  XL: `@media (min-width: ${BREAKPOINTS.XL}px)`,
  XXL: `@media (min-width: ${BREAKPOINTS.XXL}px)`,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  LIMIT_OPTIONS: [12, 24, 36, 48],
};

// Feature Flags
export const FEATURES = {
  ENABLE_WISHLIST: true,
  ENABLE_REVIEWS: true,
  ENABLE_RATINGS: true,
  ENABLE_COUPONS: true,
  ENABLE_GUEST_CHECKOUT: true,
  ENABLE_MULTI_CURRENCY: false,
  ENABLE_MULTI_LANGUAGE: false,
};

// Currency Configuration
export const CURRENCY = {
  SYMBOL: '$',
  CODE: 'USD',
  NAME: 'US Dollar',
  LOCALE: 'en-US',
};

// Date Format
export const DATE_FORMAT = {
  DISPLAY: 'MMM DD, YYYY',
  API: 'YYYY-MM-DD',
  TIME: 'hh:mm A',
  DATETIME: 'MMM DD, YYYY hh:mm A',
};

// Image Configuration
export const IMAGES = {
  PLACEHOLDER: 'https://via.placeholder.com/300',
  PRODUCT_PLACEHOLDER: 'https://via.placeholder.com/300x400/667eea/ffffff?text=Product+Image',
  AVATAR_PLACEHOLDER: 'https://via.placeholder.com/150/667eea/ffffff?text=User',
  BANNER_PLACEHOLDER: 'https://via.placeholder.com/1200x400/667eea/ffffff?text=AuraFit+Banner',
  
  // Image sizes
  SIZES: {
    THUMBNAIL: 100,
    SMALL: 300,
    MEDIUM: 600,
    LARGE: 1200,
  },
  
  // Image quality
  QUALITY: 85,
};

// SEO Configuration
export const SEO = {
  DEFAULT_TITLE: 'AuraFit - Premium Fitness Apparel',
  DEFAULT_DESCRIPTION: 'Discover premium fitness apparel that combines comfort, style, and performance. Shop the latest collections for men, women, and kids.',
  DEFAULT_KEYWORDS: 'fitness, apparel, clothing, activewear, gym wear, workout clothes, sports wear',
  SITE_NAME: 'AuraFit',
  TWITTER_HANDLE: '@aurafit',
  FACEBOOK_PAGE: 'https://facebook.com/aurafit',
  INSTAGRAM_PAGE: 'https://instagram.com/aurafit',
};

// Export all constants
export default {
  API_CONFIG,
  APP_CONFIG,
  CATEGORIES,
  SIZES,
  ORDER_STATUS,
  PAYMENT_METHODS,
  SHIPPING_OPTIONS,
  FILTERS,
  USER_ROLES,
  VALIDATION_RULES,
  STORAGE_KEYS,
  TOAST_MESSAGES,
  ROUTES,
  COLORS,
  ANIMATION,
  BREAKPOINTS,
  MEDIA_QUERIES,
  PAGINATION,
  FEATURES,
  CURRENCY,
  DATE_FORMAT,
  IMAGES,
  SEO,
};
