const mongoose = require('mongoose');

const shelterSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Shelter name is required'],
        trim: true,
        maxlength: [100, 'Shelter name cannot be more than 100 characters']
    },
    description: {
        type: String,
        maxlength: [1000, 'Description cannot be more than 1000 characters']
    },
    contactInfo: {
        email: {
            type: String,
            required: [true, 'Email is required'],
            lowercase: true,
            trim: true,
            match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
        },
        phone: {
            type: String,
            required: [true, 'Phone number is required'],
            trim: true
        },
        website: {
            type: String,
            trim: true
        }
    },
    address: {
        street: {
            type: String,
            required: [true, 'Street address is required'],
            trim: true
        },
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
    operatingHours: {
        monday: {
            open: String,
            close: String,
            closed: {
                type: Boolean,
                default: false
            }
        },
        tuesday: {
            open: String,
            close: String,
            closed: {
                type: Boolean,
                default: false
            }
        },
        wednesday: {
            open: String,
            close: String,
            closed: {
                type: Boolean,
                default: false
            }
        },
        thursday: {
            open: String,
            close: String,
            closed: {
                type: Boolean,
                default: false
            }
        },
        friday: {
            open: String,
            close: String,
            closed: {
                type: Boolean,
                default: false
            }
        },
        saturday: {
            open: String,
            close: String,
            closed: {
                type: Boolean,
                default: false
            }
        },
        sunday: {
            open: String,
            close: String,
            closed: {
                type: Boolean,
                default: false
            }
        }
    },
    services: [{
        type: String,
        enum: ['adoption', 'fostering', 'volunteering', 'donations', 'spay_neuter', 'vaccination', 'microchipping', 'training', 'grooming']
    }],
    capacity: {
        total: {
            type: Number,
            default: 0
        },
        current: {
            type: Number,
            default: 0
        }
    },
    images: [{
        url: String,
        publicId: String,
        isPrimary: {
            type: Boolean,
            default: false
        }
    }],
    socialMedia: {
        facebook: String,
        twitter: String,
        instagram: String,
        youtube: String
    },
    license: {
        number: String,
        expiryDate: Date,
        issuingAuthority: String
    },
    rating: {
        average: {
            type: Number,
            default: 0,
            min: 0,
            max: 5
        },
        count: {
            type: Number,
            default: 0
        }
    },
    isActive: {
        type: Boolean,
        default: true
    },
    verified: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Indexes for better query performance
shelterSchema.index({ name: 'text', description: 'text' });
shelterSchema.index({ 'address.city': 1, 'address.state': 1 });
shelterSchema.index({ verified: 1 });
shelterSchema.index({ isActive: 1 });
shelterSchema.index({ 'rating.average': -1 });

// Virtual for full address
shelterSchema.virtual('fullAddress').get(function () {
    return `${this.address.street}, ${this.address.city}, ${this.address.state} ${this.address.zipCode}`;
});

// Virtual for primary image
shelterSchema.virtual('primaryImage').get(function () {
    const primaryImg = this.images.find(img => img.isPrimary);
    return primaryImg ? primaryImg.url : (this.images[0] ? this.images[0].url : null);
});

// Method to update capacity
shelterSchema.methods.updateCapacity = function (current) {
    this.capacity.current = current;
    return this.save();
};

// Method to add rating
shelterSchema.methods.addRating = function (rating) {
    const totalRating = this.rating.average * this.rating.count + rating;
    this.rating.count += 1;
    this.rating.average = totalRating / this.rating.count;
    return this.save();
};

module.exports = mongoose.model('Shelter', shelterSchema);
