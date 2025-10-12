const Pet = require('../models/Pet');
const Shelter = require('../models/Shelter');

// @desc    Get all pets
// @route   GET /api/pets
// @access  Public
const getPets = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 12,
            search,
            breed,
            age,
            gender,
            size,
            energyLevel,
            goodWithKids,
            goodWithCats,
            goodWithDogs,
            location,
            minFee,
            maxFee,
            sort = 'createdAt',
            order = 'desc'
        } = req.query;

        // Build filter object
        const filter = { 'adoption.available': true, isActive: true };

        // Text search
        if (search) {
            filter.$text = { $search: search };
        }

        // Breed filter
        if (breed && breed !== 'all') {
            filter.breed = new RegExp(breed, 'i');
        }

        // Age filter
        if (age && age !== 'all') {
            if (age === 'puppy') {
                filter.age = { $regex: /(puppy|kitten|month|0-1|1 year)/i };
            } else if (age === 'young') {
                filter.age = { $regex: /(1-3|2-3|young)/i };
            } else if (age === 'adult') {
                filter.age = { $regex: /(3-7|4-6|adult)/i };
            } else if (age === 'senior') {
                filter.age = { $regex: /(7\+|8\+|senior|old)/i };
            }
        }

        // Gender filter
        if (gender && gender !== 'all') {
            filter.gender = gender;
        }

        // Size filter
        if (size && size !== 'all') {
            filter.size = size;
        }

        // Energy level filter
        if (energyLevel && energyLevel !== 'all') {
            filter['behavior.energyLevel'] = energyLevel;
        }

        // Compatibility filters
        if (goodWithKids === 'true') {
            filter['behavior.goodWithKids'] = true;
        }
        if (goodWithCats === 'true') {
            filter['behavior.goodWithCats'] = true;
        }
        if (goodWithDogs === 'true') {
            filter['behavior.goodWithDogs'] = true;
        }

        // Location filter
        if (location) {
            filter['location.city'] = new RegExp(location, 'i');
        }

        // Fee range filter
        if (minFee || maxFee) {
            filter['adoption.fee'] = {};
            if (minFee) filter['adoption.fee'].$gte = parseInt(minFee);
            if (maxFee) filter['adoption.fee'].$lte = parseInt(maxFee);
        }

        // Sort options
        const sortOptions = {};
        if (sort === 'name') {
            sortOptions.name = order === 'desc' ? -1 : 1;
        } else if (sort === 'age') {
            sortOptions.age = order === 'desc' ? -1 : 1;
        } else if (sort === 'fee') {
            sortOptions['adoption.fee'] = order === 'desc' ? -1 : 1;
        } else {
            sortOptions[sort] = order === 'desc' ? -1 : 1;
        }

        // Calculate pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);

        // Execute query
        const pets = await Pet.find(filter)
            .populate('shelter', 'name contactInfo address')
            .sort(sortOptions)
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        // Get total count for pagination
        const total = await Pet.countDocuments(filter);

        // Calculate pagination info
        const totalPages = Math.ceil(total / parseInt(limit));
        const hasNextPage = page < totalPages;
        const hasPrevPage = page > 1;

        res.status(200).json({
            success: true,
            count: pets.length,
            total,
            pagination: {
                currentPage: parseInt(page),
                totalPages,
                hasNextPage,
                hasPrevPage,
                limit: parseInt(limit)
            },
            data: pets
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching pets',
            error: error.message
        });
    }
};

// @desc    Get single pet
// @route   GET /api/pets/:id
// @access  Public
const getPet = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id)
            .populate('shelter', 'name contactInfo address operatingHours')
            .populate('favorites', 'firstName lastName');

        if (!pet) {
            return res.status(404).json({
                success: false,
                message: 'Pet not found'
            });
        }

        if (!pet.isActive) {
            return res.status(404).json({
                success: false,
                message: 'Pet not available'
            });
        }

        // Increment view count
        await pet.incrementViews();

        res.status(200).json({
            success: true,
            data: pet
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching pet',
            error: error.message
        });
    }
};

// @desc    Get featured pets
// @route   GET /api/pets/featured
// @access  Public
const getFeaturedPets = async (req, res) => {
    try {
        const { limit = 6 } = req.query;

        const pets = await Pet.find({
            featured: true,
            'adoption.available': true,
            isActive: true
        })
            .populate('shelter', 'name contactInfo')
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .lean();

        res.status(200).json({
            success: true,
            count: pets.length,
            data: pets
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching featured pets',
            error: error.message
        });
    }
};

// @desc    Get pets by shelter
// @route   GET /api/pets/shelter/:shelterId
// @access  Public
const getPetsByShelter = async (req, res) => {
    try {
        const { shelterId } = req.params;
        const { page = 1, limit = 12 } = req.query;

        const skip = (parseInt(page) - 1) * parseInt(limit);

        const pets = await Pet.find({
            shelter: shelterId,
            'adoption.available': true,
            isActive: true
        })
            .populate('shelter', 'name contactInfo address')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Pet.countDocuments({
            shelter: shelterId,
            'adoption.available': true,
            isActive: true
        });

        const totalPages = Math.ceil(total / parseInt(limit));

        res.status(200).json({
            success: true,
            count: pets.length,
            total,
            pagination: {
                currentPage: parseInt(page),
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1,
                limit: parseInt(limit)
            },
            data: pets
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching shelter pets',
            error: error.message
        });
    }
};

// @desc    Toggle pet favorite
// @route   POST /api/pets/:id/favorite
// @access  Private
const toggleFavorite = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);

        if (!pet) {
            return res.status(404).json({
                success: false,
                message: 'Pet not found'
            });
        }

        await pet.toggleFavorite(req.user.id);

        res.status(200).json({
            success: true,
            message: 'Favorite status updated',
            isFavorite: pet.favorites.includes(req.user.id)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating favorite status',
            error: error.message
        });
    }
};

// @desc    Get user's favorite pets
// @route   GET /api/pets/favorites
// @access  Private
const getFavoritePets = async (req, res) => {
    try {
        const { page = 1, limit = 12 } = req.query;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const pets = await Pet.find({
            favorites: req.user.id,
            'adoption.available': true,
            isActive: true
        })
            .populate('shelter', 'name contactInfo')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Pet.countDocuments({
            favorites: req.user.id,
            'adoption.available': true,
            isActive: true
        });

        const totalPages = Math.ceil(total / parseInt(limit));

        res.status(200).json({
            success: true,
            count: pets.length,
            total,
            pagination: {
                currentPage: parseInt(page),
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1,
                limit: parseInt(limit)
            },
            data: pets
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching favorite pets',
            error: error.message
        });
    }
};

// @desc    Get pet statistics
// @route   GET /api/pets/stats
// @access  Public
const getPetStats = async (req, res) => {
    try {
        const stats = await Pet.aggregate([
            {
                $match: {
                    'adoption.available': true,
                    isActive: true
                }
            },
            {
                $group: {
                    _id: null,
                    totalPets: { $sum: 1 },
                    averageFee: { $avg: '$adoption.fee' },
                    minFee: { $min: '$adoption.fee' },
                    maxFee: { $max: '$adoption.fee' },
                    totalViews: { $sum: '$views' }
                }
            }
        ]);

        const breedStats = await Pet.aggregate([
            {
                $match: {
                    'adoption.available': true,
                    isActive: true
                }
            },
            {
                $group: {
                    _id: '$breed',
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            },
            {
                $limit: 10
            }
        ]);

        const sizeStats = await Pet.aggregate([
            {
                $match: {
                    'adoption.available': true,
                    isActive: true
                }
            },
            {
                $group: {
                    _id: '$size',
                    count: { $sum: 1 }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            data: {
                overview: stats[0] || {
                    totalPets: 0,
                    averageFee: 0,
                    minFee: 0,
                    maxFee: 0,
                    totalViews: 0
                },
                topBreeds: breedStats,
                sizeDistribution: sizeStats
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching pet statistics',
            error: error.message
        });
    }
};

module.exports = {
    getPets,
    getPet,
    getFeaturedPets,
    getPetsByShelter,
    toggleFavorite,
    getFavoritePets,
    getPetStats
};
