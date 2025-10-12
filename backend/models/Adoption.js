const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
    pet: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pet',
        required: [true, 'Pet is required']
    },
    adopter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Adopter is required']
    },
    shelter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Shelter',
        required: [true, 'Shelter is required']
    },
    status: {
        type: String,
        enum: ['pending', 'under_review', 'approved', 'rejected', 'completed', 'cancelled'],
        default: 'pending'
    },
    applicationData: {
        // Personal Information
        firstName: {
            type: String,
            required: true,
            trim: true
        },
        lastName: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },
        phone: {
            type: String,
            required: true,
            trim: true
        },
        address: {
            street: {
                type: String,
                required: true,
                trim: true
            },
            city: {
                type: String,
                required: true,
                trim: true
            },
            state: {
                type: String,
                required: true,
                trim: true
            },
            zipCode: {
                type: String,
                required: true,
                trim: true
            }
        },
        // Home Information
        homeType: {
            type: String,
            required: true,
            enum: ['house', 'apartment', 'condo', 'townhouse', 'other']
        },
        hasYard: {
            type: Boolean,
            required: true
        },
        hasOtherPets: {
            type: Boolean,
            required: true
        },
        otherPetsDetails: String,
        hasChildren: {
            type: Boolean,
            required: true
        },
        childrenAges: String,
        // Experience
        petExperience: {
            type: String,
            required: true,
            enum: ['none', 'some', 'experienced', 'very-experienced']
        },
        currentPets: String,
        vetReference: String,
        // Adoption Details
        adoptionReason: {
            type: String,
            required: true,
            maxlength: [1000, 'Adoption reason cannot be more than 1000 characters']
        },
        timeCommitment: {
            type: String,
            required: true,
            enum: ['1-2 hours', '2-4 hours', '4-6 hours', '6+ hours']
        },
        emergencyContact: {
            type: String,
            required: true,
            trim: true
        },
        emergencyPhone: {
            type: String,
            required: true,
            trim: true
        },
        additionalInfo: String,
        // Agreements
        agreeToTerms: {
            type: Boolean,
            required: true,
            default: false
        },
        agreeToHomeVisit: {
            type: Boolean,
            required: true,
            default: false
        }
    },
    reviewNotes: {
        shelterNotes: String,
        adminNotes: String,
        homeVisitNotes: String
    },
    documents: [{
        type: {
            type: String,
            enum: ['id', 'proof_of_address', 'vet_reference', 'home_visit_photos', 'other']
        },
        url: String,
        publicId: String,
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }],
    scheduledHomeVisit: {
        date: Date,
        time: String,
        address: String,
        contactPerson: String,
        contactPhone: String,
        completed: {
            type: Boolean,
            default: false
        }
    },
    adoptionDate: Date,
    adoptionFee: {
        type: Number,
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'refunded'],
        default: 'pending'
    },
    followUp: {
        scheduled: Date,
        completed: {
            type: Boolean,
            default: false
        },
        notes: String
    }
}, {
    timestamps: true
});

// Indexes for better query performance
adoptionSchema.index({ pet: 1 });
adoptionSchema.index({ adopter: 1 });
adoptionSchema.index({ shelter: 1 });
adoptionSchema.index({ status: 1 });
adoptionSchema.index({ createdAt: -1 });
adoptionSchema.index({ adoptionDate: -1 });

// Virtual for full adopter name
adoptionSchema.virtual('adopterName').get(function () {
    return `${this.applicationData.firstName} ${this.applicationData.lastName}`;
});

// Virtual for full address
adoptionSchema.virtual('fullAddress').get(function () {
    const addr = this.applicationData.address;
    return `${addr.street}, ${addr.city}, ${addr.state} ${addr.zipCode}`;
});

// Method to update status
adoptionSchema.methods.updateStatus = function (newStatus, notes = '') {
    this.status = newStatus;
    if (notes) {
        this.reviewNotes.shelterNotes = notes;
    }
    return this.save();
};

// Method to schedule home visit
adoptionSchema.methods.scheduleHomeVisit = function (visitData) {
    this.scheduledHomeVisit = {
        ...visitData,
        completed: false
    };
    return this.save();
};

// Method to complete home visit
adoptionSchema.methods.completeHomeVisit = function (notes = '') {
    this.scheduledHomeVisit.completed = true;
    if (notes) {
        this.scheduledHomeVisit.notes = notes;
    }
    return this.save();
};

module.exports = mongoose.model('Adoption', adoptionSchema);




