const express = require('express');
const Adoption = require('../models/Adoption');
const Pet = require('../models/Pet');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const { validateAdoptionApplication, validateObjectId, validatePagination } = require('../middleware/validation');

const router = express.Router();

// @desc    Create adoption application
// @route   POST /api/adoptions
// @access  Private
const createAdoption = async (req, res) => {
    try {
        const { pet, applicationData } = req.body;

        // Check if pet exists and is available
        const petData = await Pet.findById(pet);
        if (!petData) {
            return res.status(404).json({
                success: false,
                message: 'Pet not found'
            });
        }

        if (!petData.adoption.available) {
            return res.status(400).json({
                success: false,
                message: 'Pet is not available for adoption'
            });
        }

        // Check if user already has a pending application for this pet
        const existingApplication = await Adoption.findOne({
            pet: pet,
            adopter: req.user.id,
            status: { $in: ['pending', 'under_review'] }
        });

        if (existingApplication) {
            return res.status(400).json({
                success: false,
                message: 'You already have a pending application for this pet'
            });
        }

        // Create adoption application
        const adoption = await Adoption.create({
            pet,
            adopter: req.user.id,
            shelter: petData.shelter,
            applicationData: {
                ...applicationData,
                firstName: applicationData.firstName,
                lastName: applicationData.lastName,
                email: applicationData.email,
                phone: applicationData.phone,
                address: applicationData.address
            },
            adoptionFee: petData.adoption.fee
        });

        // Populate the adoption with pet and adopter details
        await adoption.populate([
            { path: 'pet', select: 'name breed age images' },
            { path: 'adopter', select: 'firstName lastName email' },
            { path: 'shelter', select: 'name contactInfo' }
        ]);

        res.status(201).json({
            success: true,
            message: 'Adoption application submitted successfully',
            data: adoption
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating adoption application',
            error: error.message
        });
    }
};

// @desc    Get user's adoption applications
// @route   GET /api/adoptions/my-applications
// @access  Private
const getMyApplications = async (req, res) => {
    try {
        const { page = 1, limit = 10, status } = req.query;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const filter = { adopter: req.user.id };
        if (status && status !== 'all') {
            filter.status = status;
        }

        const adoptions = await Adoption.find(filter)
            .populate('pet', 'name breed age images location adoption.fee')
            .populate('shelter', 'name contactInfo')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Adoption.countDocuments(filter);

        res.status(200).json({
            success: true,
            count: adoptions.length,
            total,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / parseInt(limit)),
                hasNextPage: page < Math.ceil(total / parseInt(limit)),
                hasPrevPage: page > 1,
                limit: parseInt(limit)
            },
            data: adoptions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching adoption applications',
            error: error.message
        });
    }
};

// @desc    Get single adoption application
// @route   GET /api/adoptions/:id
// @access  Private
const getAdoption = async (req, res) => {
    try {
        const adoption = await Adoption.findById(req.params.id)
            .populate('pet', 'name breed age images location adoption.fee')
            .populate('adopter', 'firstName lastName email phone address')
            .populate('shelter', 'name contactInfo address');

        if (!adoption) {
            return res.status(404).json({
                success: false,
                message: 'Adoption application not found'
            });
        }

        // Check if user has access to this adoption
        if (adoption.adopter._id.toString() !== req.user.id &&
            adoption.shelter._id.toString() !== req.user.shelter?.toString() &&
            req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        res.status(200).json({
            success: true,
            data: adoption
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching adoption application',
            error: error.message
        });
    }
};

// @desc    Update adoption status
// @route   PUT /api/adoptions/:id/status
// @access  Private/Shelter/Admin
const updateAdoptionStatus = async (req, res) => {
    try {
        const { status, notes } = req.body;

        const adoption = await Adoption.findById(req.params.id);

        if (!adoption) {
            return res.status(404).json({
                success: false,
                message: 'Adoption application not found'
            });
        }

        // Check if user has permission to update status
        if (adoption.shelter.toString() !== req.user.shelter?.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        // Update status
        await adoption.updateStatus(status, notes);

        // If approved, mark pet as unavailable
        if (status === 'approved') {
            await Pet.findByIdAndUpdate(adoption.pet, {
                'adoption.available': false
            });
        }

        // If rejected or cancelled, mark pet as available again
        if (status === 'rejected' || status === 'cancelled') {
            await Pet.findByIdAndUpdate(adoption.pet, {
                'adoption.available': true
            });
        }

        await adoption.populate([
            { path: 'pet', select: 'name breed age images' },
            { path: 'adopter', select: 'firstName lastName email' },
            { path: 'shelter', select: 'name contactInfo' }
        ]);

        res.status(200).json({
            success: true,
            message: 'Adoption status updated successfully',
            data: adoption
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating adoption status',
            error: error.message
        });
    }
};

// @desc    Get shelter's adoption applications
// @route   GET /api/adoptions/shelter
// @access  Private/Shelter
const getShelterApplications = async (req, res) => {
    try {
        const { page = 1, limit = 10, status } = req.query;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const filter = { shelter: req.user.shelter };
        if (status && status !== 'all') {
            filter.status = status;
        }

        const adoptions = await Adoption.find(filter)
            .populate('pet', 'name breed age images')
            .populate('adopter', 'firstName lastName email phone')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Adoption.countDocuments(filter);

        res.status(200).json({
            success: true,
            count: adoptions.length,
            total,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / parseInt(limit)),
                hasNextPage: page < Math.ceil(total / parseInt(limit)),
                hasPrevPage: page > 1,
                limit: parseInt(limit)
            },
            data: adoptions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching shelter applications',
            error: error.message
        });
    }
};

// @desc    Get all adoptions (Admin only)
// @route   GET /api/adoptions
// @access  Private/Admin
const getAllAdoptions = async (req, res) => {
    try {
        const { page = 1, limit = 10, status, shelter } = req.query;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const filter = {};
        if (status && status !== 'all') {
            filter.status = status;
        }
        if (shelter) {
            filter.shelter = shelter;
        }

        const adoptions = await Adoption.find(filter)
            .populate('pet', 'name breed age images')
            .populate('adopter', 'firstName lastName email')
            .populate('shelter', 'name contactInfo')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Adoption.countDocuments(filter);

        res.status(200).json({
            success: true,
            count: adoptions.length,
            total,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / parseInt(limit)),
                hasNextPage: page < Math.ceil(total / parseInt(limit)),
                hasPrevPage: page > 1,
                limit: parseInt(limit)
            },
            data: adoptions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching adoptions',
            error: error.message
        });
    }
};

// @desc    Get adoption statistics
// @route   GET /api/adoptions/stats
// @access  Private
const getAdoptionStats = async (req, res) => {
    try {
        let matchFilter = {};

        // Shelter users can only see their own stats
        if (req.user.role === 'shelter') {
            matchFilter.shelter = req.user.shelter;
        }

        // Regular users can only see their own stats
        if (req.user.role === 'adopter') {
            matchFilter.adopter = req.user.id;
        }

        const stats = await Adoption.aggregate([
            { $match: matchFilter },
            {
                $group: {
                    _id: null,
                    totalApplications: { $sum: 1 },
                    pendingApplications: {
                        $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
                    },
                    approvedApplications: {
                        $sum: { $cond: [{ $eq: ['$status', 'approved'] }, 1, 0] }
                    },
                    completedAdoptions: {
                        $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
                    },
                    rejectedApplications: {
                        $sum: { $cond: [{ $eq: ['$status', 'rejected'] }, 1, 0] }
                    }
                }
            }
        ]);

        const monthlyStats = await Adoption.aggregate([
            { $match: matchFilter },
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' }
                    },
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { '_id.year': -1, '_id.month': -1 }
            },
            {
                $limit: 12
            }
        ]);

        res.status(200).json({
            success: true,
            data: {
                overview: stats[0] || {
                    totalApplications: 0,
                    pendingApplications: 0,
                    approvedApplications: 0,
                    completedAdoptions: 0,
                    rejectedApplications: 0
                },
                monthlyApplications: monthlyStats
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching adoption statistics',
            error: error.message
        });
    }
};

// Routes
router.post('/', protect, validateAdoptionApplication, createAdoption);
router.get('/my-applications', protect, validatePagination, getMyApplications);
router.get('/shelter', protect, authorize('shelter', 'admin'), validatePagination, getShelterApplications);
router.get('/stats', protect, getAdoptionStats);
router.get('/', protect, authorize('admin'), validatePagination, getAllAdoptions);
router.get('/:id', protect, validateObjectId('id'), getAdoption);
router.put('/:id/status', protect, authorize('shelter', 'admin'), updateAdoptionStatus);

module.exports = router;
