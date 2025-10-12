const { body, param, query, validationResult } = require('express-validator');

// Handle validation errors
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array().map(error => ({
                field: error.path,
                message: error.msg,
                value: error.value
            }))
        });
    }
    next();
};

// User validation rules
const validateUserRegistration = [
    body('firstName')
        .trim()
        .notEmpty()
        .withMessage('First name is required')
        .isLength({ max: 50 })
        .withMessage('First name cannot be more than 50 characters'),

    body('lastName')
        .trim()
        .notEmpty()
        .withMessage('Last name is required')
        .isLength({ max: 50 })
        .withMessage('Last name cannot be more than 50 characters'),

    body('email')
        .isEmail()
        .withMessage('Please provide a valid email')
        .normalizeEmail(),

    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),

    body('phone')
        .trim()
        .notEmpty()
        .withMessage('Phone number is required'),

    body('address.street')
        .trim()
        .notEmpty()
        .withMessage('Street address is required'),

    body('address.city')
        .trim()
        .notEmpty()
        .withMessage('City is required'),

    body('address.state')
        .trim()
        .notEmpty()
        .withMessage('State is required'),

    body('address.zipCode')
        .trim()
        .notEmpty()
        .withMessage('ZIP code is required'),

    handleValidationErrors
];

const validateUserLogin = [
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email')
        .normalizeEmail(),

    body('password')
        .notEmpty()
        .withMessage('Password is required'),

    handleValidationErrors
];

const validateUserUpdate = [
    body('firstName')
        .optional()
        .trim()
        .isLength({ max: 50 })
        .withMessage('First name cannot be more than 50 characters'),

    body('lastName')
        .optional()
        .trim()
        .isLength({ max: 50 })
        .withMessage('Last name cannot be more than 50 characters'),

    body('email')
        .optional()
        .isEmail()
        .withMessage('Please provide a valid email')
        .normalizeEmail(),

    body('phone')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Phone number cannot be empty'),

    handleValidationErrors
];

// Pet validation rules
const validatePetCreation = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Pet name is required')
        .isLength({ max: 50 })
        .withMessage('Pet name cannot be more than 50 characters'),

    body('breed')
        .trim()
        .notEmpty()
        .withMessage('Breed is required')
        .isLength({ max: 100 })
        .withMessage('Breed cannot be more than 100 characters'),

    body('age')
        .trim()
        .notEmpty()
        .withMessage('Age is required'),

    body('gender')
        .isIn(['male', 'female'])
        .withMessage('Gender must be either male or female'),

    body('size')
        .isIn(['small', 'medium', 'large'])
        .withMessage('Size must be small, medium, or large'),

    body('color')
        .trim()
        .notEmpty()
        .withMessage('Color is required'),

    body('description')
        .trim()
        .notEmpty()
        .withMessage('Description is required')
        .isLength({ max: 1000 })
        .withMessage('Description cannot be more than 1000 characters'),

    body('adoption.fee')
        .isNumeric()
        .withMessage('Adoption fee must be a number')
        .isFloat({ min: 0 })
        .withMessage('Adoption fee cannot be negative'),

    body('shelter')
        .isMongoId()
        .withMessage('Invalid shelter ID'),

    handleValidationErrors
];

// Adoption validation rules
const validateAdoptionApplication = [
    body('pet')
        .isMongoId()
        .withMessage('Invalid pet ID'),

    body('applicationData.firstName')
        .trim()
        .notEmpty()
        .withMessage('First name is required'),

    body('applicationData.lastName')
        .trim()
        .notEmpty()
        .withMessage('Last name is required'),

    body('applicationData.email')
        .isEmail()
        .withMessage('Please provide a valid email')
        .normalizeEmail(),

    body('applicationData.phone')
        .trim()
        .notEmpty()
        .withMessage('Phone number is required'),

    body('applicationData.homeType')
        .isIn(['house', 'apartment', 'condo', 'townhouse', 'other'])
        .withMessage('Invalid home type'),

    body('applicationData.petExperience')
        .isIn(['none', 'some', 'experienced', 'very-experienced'])
        .withMessage('Invalid pet experience level'),

    body('applicationData.timeCommitment')
        .isIn(['1-2 hours', '2-4 hours', '4-6 hours', '6+ hours'])
        .withMessage('Invalid time commitment'),

    body('applicationData.adoptionReason')
        .trim()
        .notEmpty()
        .withMessage('Adoption reason is required')
        .isLength({ max: 1000 })
        .withMessage('Adoption reason cannot be more than 1000 characters'),

    body('applicationData.agreeToTerms')
        .isBoolean()
        .withMessage('Must agree to terms and conditions'),

    body('applicationData.agreeToHomeVisit')
        .isBoolean()
        .withMessage('Must agree to home visit'),

    handleValidationErrors
];

// Parameter validation
const validateObjectId = (paramName) => [
    param(paramName)
        .isMongoId()
        .withMessage(`Invalid ${paramName} ID`),

    handleValidationErrors
];

// Query validation
const validatePagination = [
    query('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),

    query('limit')
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('Limit must be between 1 and 100'),

    handleValidationErrors
];

module.exports = {
    handleValidationErrors,
    validateUserRegistration,
    validateUserLogin,
    validateUserUpdate,
    validatePetCreation,
    validateAdoptionApplication,
    validateObjectId,
    validatePagination
};
