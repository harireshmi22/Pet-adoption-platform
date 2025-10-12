const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Pet name is required'],
        trim: true,
        maxlength: [50, 'Pet name cannot be more than 50 characters']
    },
    breed: {
        type: String,
        required: [true, 'Breed is required'],
        trim: true,
        maxlength: [100, 'Breed cannot be more than 100 characters']
    },
    age: {
        type: String,
        required: [true, 'Age is required'],
        trim: true
    },
    gender: {
        type: String,
        required: [true, 'Gender is required'],
        enum: ['male', 'female']
    },
    size: {
        type: String,
        required: [true, 'Size is required'],
        enum: ['small', 'medium', 'large']
    },
    color: {
        type: String,
        required: [true, 'Color is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        maxlength: [1000, 'Description cannot be more than 1000 characters']
    },
    images: [{
        url: {
            type: String,
            required: true
        },
        publicId: String,
        isPrimary: {
            type: Boolean,
            default: false
        }
    }],
    location: {
        city: {
            type: String,
            required: [true, 'City is required'],
            trim: true
        },
        state: {
            type: String,
            required: [true, 'State is required'],
            trim: true
        },
        zipCode: {
            type: String,
            required: [true, 'ZIP code is required'],
            trim: true
        }
    },
    health: {
        vaccinated: {
            type: Boolean,
            default: false
        },
        neutered: {
            type: Boolean,
            default: false
        },
        microchipped: {
            type: Boolean,
            default: false
        },
        healthStatus: {
            type: String,
            enum: ['excellent', 'good', 'fair', 'poor'],
            default: 'good'
        },
        specialNeeds: {
            type: String,
            default: 'None'
        }
    },
    behavior: {
        houseTrained: {
            type: Boolean,
            default: false
        },
        goodWithKids: {
            type: Boolean,
            default: true
        },
        goodWithCats: {
            type: Boolean,
            default: true
        },
        goodWithDogs: {
            type: Boolean,
            default: true
        },
        energyLevel: {
            type: String,
            enum: ['low', 'medium', 'high'],
            default: 'medium'
        },
        personality: [{
            type: String,
            trim: true
        }]
    },
    adoption: {
        fee: {
            type: Number,
            required: [true, 'Adoption fee is required'],
            min: [0, 'Adoption fee cannot be negative']
        },
        available: {
            type: Boolean,
            default: true
        },
        availableDate: {
            type: Date,
            default: Date.now
        }
    },
    shelter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Shelter',
        required: [true, 'Shelter is required']
    },
    contactInfo: {
        email: {
            type: String,
            required: [true, 'Contact email is required'],
            lowercase: true,
            trim: true
        },
        phone: {
            type: String,
            required: [true, 'Contact phone is required'],
            trim: true
        }
    },
    featured: {
        type: Boolean,
        default: false
    },
    views: {
        type: Number,
        default: 0
    },
    favorites: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Indexes for better query performance
petSchema.index({ name: 'text', breed: 'text', description: 'text' });
petSchema.index({ 'adoption.available': 1 });
petSchema.index({ featured: 1 });
petSchema.index({ shelter: 1 });
petSchema.index({ 'location.city': 1, 'location.state': 1 });
petSchema.index({ breed: 1 });
petSchema.index({ age: 1 });
petSchema.index({ gender: 1 });
petSchema.index({ size: 1 });
petSchema.index({ 'behavior.energyLevel': 1 });
petSchema.index({ createdAt: -1 });

// Virtual for full location
petSchema.virtual('fullLocation').get(function () {
    return `${this.location.city}, ${this.location.state}`;
});

// Virtual for primary image
petSchema.virtual('primaryImage').get(function () {
    const primaryImg = this.images.find(img => img.isPrimary);
    return primaryImg ? primaryImg.url : (this.images[0] ? this.images[0].url : null);
});

// Method to increment views
petSchema.methods.incrementViews = function () {
    this.views += 1;
    return this.save();
};

// Method to add/remove from favorites
petSchema.methods.toggleFavorite = function (userId) {
    const index = this.favorites.indexOf(userId);
    if (index > -1) {
        this.favorites.splice(index, 1);
    } else {
        this.favorites.push(userId);
    }
    return this.save();
};

module.exports = mongoose.model('Pet', petSchema);
