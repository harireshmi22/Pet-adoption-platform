const express = require('express');
const {
    register,
    login,
    getMe,
    logout,
    updateProfile,
    changePassword
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const {
    validateUserRegistration,
    validateUserLogin,
    validateUserUpdate
} = require('../middleware/validation');

const router = express.Router();

// Public routes
router.post('/register', validateUserRegistration, register);
router.post('/login', validateUserLogin, login);

// Protected routes
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);
router.put('/profile', protect, validateUserUpdate, updateProfile);
router.put('/change-password', protect, changePassword);

module.exports = router;
