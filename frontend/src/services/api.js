/**
 * Base URL for the API endpoints
 * Falls back to localhost if NEXT_PUBLIC_API_URL environment variable is not set
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * ApiService Class
 * Handles all API communications for the pet adoption platform
 * Implements authentication, pets, adoptions, and file upload endpoints
 */
class ApiService {
    /**
     * Initialize the API service with the base URL
     */
    constructor() {
        this.baseURL = API_BASE_URL;
    }

    /**
     * Generates authorization headers for API requests
     * @returns {Object} Headers object with Content-Type and optional Authorization token
     */
    getAuthHeaders() {
        const token = localStorage.getItem('token');
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        return headers;
    }

    /**
     * Generic response handler for API calls
     * @param {Response} response - Fetch API response object
     * @returns {Promise<any>} Parsed response data
     * @throws {Error} If response is not ok
     */
    async handleResponse(response) {
        const data = await response.json();

        if (!response.ok) {
            if (response.status === 401) {
                // Clear auth data on unauthorized
                localStorage.removeItem('token');
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('user');
            }
            throw new Error(data.message || 'Something went wrong');
        }

        return data;
    }

    /**
     * Authentication Methods
     */

    /**
     * Register a new user
     * @param {Object} userData - User registration data
     * @returns {Promise<Object>} Registered user data and token
     */
    async register(userData) {
        const response = await fetch(`${this.baseURL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        const data = await this.handleResponse(response);

        if (data.token) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('user', JSON.stringify(data.user));
        }

        return data;
    }

    /**
     * Log in an existing user
     * @param {Object} credentials - User login credentials
     * @returns {Promise<Object>} Logged in user data and token
     */
    async login(credentials) {
        const response = await fetch(`${this.baseURL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(credentials)
        });

        const data = await this.handleResponse(response);

        if (data.token) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('user', JSON.stringify(data.user));
        }

        return data;
    }

    /**
     * Log out the current user
     * @returns {Promise<Object>} Logout confirmation
     */
    async logout() {
        const response = await fetch(`${this.baseURL}/auth/logout`, {
            method: 'POST',
            headers: this.getAuthHeaders()
        });

        localStorage.removeItem('token');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('user');

        return this.handleResponse(response);
    }

    /**
     * Get current user's profile
     * @returns {Promise<Object>} Current user data
     */
    async getCurrentUser() {
        const token = localStorage.getItem('token');
        if (!token) {
            localStorage.clear(); // Clear all auth data if no token
            throw new Error('No token found');
        }

        try {
            const response = await fetch(`${this.baseURL}/auth/me`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                credentials: 'include'
            });

            const data = await response.json();

            if (!response.ok) {
                // Clear auth data on authentication errors
                if (response.status === 401 || response.status === 403) {
                    localStorage.clear();
                }
                throw new Error(data.message || 'Failed to get current user');
            }

            if (!data.user) {
                localStorage.clear();
                throw new Error('No user data received');
            }

            // Update local storage with fresh data
            localStorage.setItem('user', JSON.stringify(data.user));
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('token', token); // Ensure token is still stored

            return {
                success: true,
                user: data.user
            };
        } catch (error) {
            console.error('Error getting current user:', error);
            // Clear auth data on any error
            localStorage.clear();
            throw error;
        }
    }

    /**
     * Update user profile
     * @param {Object} profileData - Updated profile information
     * @returns {Promise<Object>} Updated user data
     */
    async updateProfile(profileData) {
        const response = await fetch(`${this.baseURL}/auth/profile`, {
            method: 'PUT',
            headers: this.getAuthHeaders(),
            body: JSON.stringify(profileData)
        });

        const data = await this.handleResponse(response);

        // Update local storage
        if (data.user) {
            localStorage.setItem('user', JSON.stringify(data.user));
        }

        return data;
    }

    /**
     * Pets Methods
     */

    /**
     * Get list of pets with optional filters
     * @param {Object} params - Query parameters for filtering
     * @returns {Promise<Object>} List of pets matching criteria
     */
    async getPets(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const response = await fetch(`${this.baseURL}/pets?${queryString}`, {
            headers: this.getAuthHeaders()
        });

        return this.handleResponse(response);
    }

    /**
     * Get detailed information about a specific pet
     * @param {string} id - Pet ID
     * @returns {Promise<Object>} Pet details
     */
    async getPet(id) {
        const response = await fetch(`${this.baseURL}/pets/${id}`, {
            headers: this.getAuthHeaders()
        });

        return this.handleResponse(response);
    }

    /**
     * Get featured pets for homepage
     * @param {number} limit - Number of featured pets to retrieve
     * @returns {Promise<Array>} List of featured pets
     */
    async getFeaturedPets(limit = 6) {
        const response = await fetch(`${this.baseURL}/pets/featured?limit=${limit}`, {
            headers: this.getAuthHeaders()
        });

        return this.handleResponse(response);
    }

    /**
     * Toggle favorite status for a pet
     * @param {string} petId - Pet ID to toggle favorite status
     * @returns {Promise<Object>} Updated favorite status
     */
    async toggleFavorite(petId) {
        const response = await fetch(`${this.baseURL}/pets/${petId}/favorite`, {
            method: 'POST',
            headers: this.getAuthHeaders()
        });

        return this.handleResponse(response);
    }

    /**
     * Get user's favorite pets
     * @param {Object} params - Query parameters for filtering
     * @returns {Promise<Array>} List of favorite pets
     */
    async getFavoritePets(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const response = await fetch(`${this.baseURL}/pets/favorites/list?${queryString}`, {
            headers: this.getAuthHeaders()
        });

        return this.handleResponse(response);
    }

    /**
     * Adoption Methods
     */

    /**
     * Create new adoption application
     * @param {Object} adoptionData - Adoption application details
     * @returns {Promise<Object>} Created adoption application
     */
    async createAdoption(adoptionData) {
        const response = await fetch(`${this.baseURL}/adoptions`, {
            method: 'POST',
            headers: this.getAuthHeaders(),
            body: JSON.stringify(adoptionData)
        });

        return this.handleResponse(response);
    }

    /**
     * Get user's adoption applications
     * @param {Object} params - Query parameters for filtering
     * @returns {Promise<Array>} List of user's adoption applications
     */
    async getMyApplications(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const response = await fetch(`${this.baseURL}/adoptions/my-applications?${queryString}`, {
            headers: this.getAuthHeaders()
        });

        return this.handleResponse(response);
    }

    /**
     * Get specific adoption application details
     * @param {string} id - Adoption application ID
     * @returns {Promise<Object>} Adoption application details
     */
    async getAdoption(id) {
        const response = await fetch(`${this.baseURL}/adoptions/${id}`, {
            headers: this.getAuthHeaders()
        });

        return this.handleResponse(response);
    }

    /**
     * File Upload Methods
     */

    /**
     * Upload single image file
     * @param {File} file - Image file to upload
     * @returns {Promise<Object>} Uploaded file information
     */
    async uploadImage(file) {
        const formData = new FormData();
        formData.append('image', file);

        const response = await fetch(`${this.baseURL}/upload/single`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: formData
        });

        return this.handleResponse(response);
    }

    /**
     * Upload multiple image files
     * @param {File[]} files - Array of image files to upload
     * @returns {Promise<Object>} Uploaded files information
     */
    async uploadMultipleImages(files) {
        const formData = new FormData();
        files.forEach(file => {
            formData.append('images', file);
        });

        const response = await fetch(`${this.baseURL}/upload/multiple`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: formData
        });

        return this.handleResponse(response);
    }

    /**
     * Utility Methods
     */

    /**
     * Check if user is currently authenticated
     * @returns {boolean} True if user is authenticated
     */
    isAuthenticated() {
        return localStorage.getItem('isLoggedIn') === 'true';
    }

    /**
     * Get current authentication token
     * @returns {string|null} Authentication token if exists
     */
    getToken() {
        return localStorage.getItem('token');
    }

    /**
     * Get current user data from local storage
     * @returns {Object|null} User data if exists
     */
    getUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }

    /**
     * Submit contact form
     * @param {Object} contactData - Contact form data
     * @returns {Promise<Object>} Contact submission response
     */
    async submitContact(contactData) {
        const response = await fetch(`${this.baseURL}/contact`, {
            method: 'POST',
            headers: this.getAuthHeaders(),
            body: JSON.stringify(contactData)
        });

        return this.handleResponse(response);
    }

    /**
     * Get list of contact messages
     * @param {Object} params - Optional pagination params { page, limit }
     * @returns {Promise<Object>} List of contacts and pagination
     */
    async getContacts(params = {}) {
        const qs = new URLSearchParams(params).toString();
        const url = `${this.baseURL}/contact${qs ? `?${qs}` : ''}`;
        const response = await fetch(url, {
            headers: this.getAuthHeaders()
        });
        return this.handleResponse(response);
    }
}

/**
 * Create and export a singleton instance of ApiService
 * This ensures only one instance is used throughout the application
 */
const apiService = new ApiService();
export default apiService;




