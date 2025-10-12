const express = require('express');
const {
    getPets,
    getPet,
    getFeaturedPets,
    getPetsByShelter,
    toggleFavorite,
    getFavoritePets,
    getPetStats
} = require('../controllers/petController');
const { protect, optionalAuth } = require('../middleware/auth');
const { validateObjectId, validatePagination } = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/', validatePagination, optionalAuth, getPets);
router.get('/featured', getFeaturedPets);
router.get('/stats', getPetStats);
router.get('/shelter/:shelterId', validateObjectId('shelterId'), validatePagination, getPetsByShelter);
router.get('/:id', validateObjectId('id'), optionalAuth, getPet);

// Protected routes
router.post('/:id/favorite', protect, validateObjectId('id'), toggleFavorite);
router.get('/favorites/list', protect, validatePagination, getFavoritePets);

module.exports = router;
