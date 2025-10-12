const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Pet = require('./models/Pet');
const Shelter = require('./models/Shelter');
const Adoption = require('./models/Adoption');

// Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pet-adoption');
        console.log('🗄️  MongoDB Connected');
    } catch (error) {
        console.error('❌ Database connection error:', error.message);
        process.exit(1);
    }
};

// Sample data
const sampleShelters = [
    {
        name: "New York Animal Rescue",
        description: "Dedicated to rescuing and rehoming animals in the New York area.",
        contactInfo: {
            email: "contact@nyanimalrescue.org",
            phone: "(555) 123-4567",
            website: "https://nyanimalrescue.org"
        },
        address: {
            street: "123 Animal Way",
            city: "New York",
            state: "NY",
            zipCode: "10001"
        },
        operatingHours: {
            monday: { open: "9:00 AM", close: "6:00 PM", closed: false },
            tuesday: { open: "9:00 AM", close: "6:00 PM", closed: false },
            wednesday: { open: "9:00 AM", close: "6:00 PM", closed: false },
            thursday: { open: "9:00 AM", close: "6:00 PM", closed: false },
            friday: { open: "9:00 AM", close: "6:00 PM", closed: false },
            saturday: { open: "10:00 AM", close: "4:00 PM", closed: false },
            sunday: { open: "10:00 AM", close: "4:00 PM", closed: false }
        },
        services: ["adoption", "fostering", "volunteering", "donations", "spay_neuter", "vaccination"],
        capacity: { total: 100, current: 45 },
        verified: true
    },
    {
        name: "LA Cat Rescue",
        description: "Specializing in cat rescue and adoption in Los Angeles.",
        contactInfo: {
            email: "info@lacatrescue.org",
            phone: "(555) 987-6543",
            website: "https://lacatrescue.org"
        },
        address: {
            street: "456 Feline Street",
            city: "Los Angeles",
            state: "CA",
            zipCode: "90210"
        },
        operatingHours: {
            monday: { open: "10:00 AM", close: "5:00 PM", closed: false },
            tuesday: { open: "10:00 AM", close: "5:00 PM", closed: false },
            wednesday: { open: "10:00 AM", close: "5:00 PM", closed: false },
            thursday: { open: "10:00 AM", close: "5:00 PM", closed: false },
            friday: { open: "10:00 AM", close: "5:00 PM", closed: false },
            saturday: { open: "11:00 AM", close: "3:00 PM", closed: false },
            sunday: { closed: true }
        },
        services: ["adoption", "fostering", "volunteering", "donations", "spay_neuter", "vaccination", "microchipping"],
        capacity: { total: 50, current: 23 },
        verified: true
    }
];

const samplePets = [
    {
        name: "Buddy",
        breed: "Golden Retriever",
        age: "2 years",
        gender: "male",
        size: "large",
        color: "Golden",
        description: "Friendly and energetic Golden Retriever who loves playing fetch and going for walks. Great with kids and other pets.",
        images: [{
            url: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop&crop=face",
            isPrimary: true
        }],
        location: {
            city: "New York",
            state: "NY",
            zipCode: "10001"
        },
        health: {
            vaccinated: true,
            neutered: true,
            microchipped: true,
            healthStatus: "excellent",
            specialNeeds: "None"
        },
        behavior: {
            houseTrained: true,
            goodWithKids: true,
            goodWithCats: true,
            goodWithDogs: true,
            energyLevel: "high",
            personality: ["Friendly", "Energetic", "Good with kids", "Loves walks"]
        },
        adoption: {
            fee: 150,
            available: true
        },
        contactInfo: {
            email: "contact@nyanimalrescue.org",
            phone: "(555) 123-4567"
        },
        featured: true
    },
    {
        name: "Luna",
        breed: "Siamese",
        age: "1 year",
        gender: "female",
        size: "medium",
        color: "Cream",
        description: "Playful and affectionate Siamese cat. She's very social and loves attention. Perfect for families.",
        images: [{
            url: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop&crop=face",
            isPrimary: true
        }],
        location: {
            city: "Los Angeles",
            state: "CA",
            zipCode: "90210"
        },
        health: {
            vaccinated: true,
            neutered: true,
            microchipped: true,
            healthStatus: "excellent",
            specialNeeds: "None"
        },
        behavior: {
            houseTrained: true,
            goodWithKids: true,
            goodWithCats: true,
            goodWithDogs: false,
            energyLevel: "medium",
            personality: ["Playful", "Affectionate", "Social", "Independent"]
        },
        adoption: {
            fee: 100,
            available: true
        },
        contactInfo: {
            email: "info@lacatrescue.org",
            phone: "(555) 987-6543"
        },
        featured: true
    }
];

const sampleUsers = [
    {
        firstName: "Demo",
        lastName: "User",
        email: "demo@petadopt.com",
        password: "password123",
        phone: "(555) 123-4567",
        address: {
            street: "123 Demo Street",
            city: "Demo City",
            state: "DC",
            zipCode: "12345"
        },
        preferences: {
            petType: "both",
            ageRange: "any",
            size: "any",
            gender: "any",
            goodWithKids: true,
            goodWithCats: true,
            goodWithDogs: true,
            energyLevel: "any"
        },
        role: "adopter"
    },
    {
        firstName: "Admin",
        lastName: "User",
        email: "admin@petadopt.com",
        password: "admin123",
        phone: "(555) 987-6543",
        address: {
            street: "456 Admin Avenue",
            city: "Admin City",
            state: "AC",
            zipCode: "54321"
        },
        role: "admin"
    }
];

// Setup function
const setupDatabase = async () => {
    try {
        console.log('🚀 Starting database setup...');

        // Clear existing data
        await User.deleteMany({});
        await Pet.deleteMany({});
        await Shelter.deleteMany({});
        await Adoption.deleteMany({});
        console.log('🗑️  Cleared existing data');

        // Create shelters
        const shelters = await Shelter.insertMany(sampleShelters);
        console.log(`🏠 Created ${shelters.length} shelters`);

        // Create users
        const users = await User.insertMany(sampleUsers);
        console.log(`👥 Created ${users.length} users`);

        // Create pets with shelter references
        const petsWithShelters = samplePets.map((pet, index) => ({
            ...pet,
            shelter: shelters[index % shelters.length]._id
        }));
        const pets = await Pet.insertMany(petsWithShelters);
        console.log(`🐕 Created ${pets.length} pets`);

        console.log('✅ Database setup completed successfully!');
        console.log('\n📋 Sample Data Created:');
        console.log(`- ${shelters.length} Shelters`);
        console.log(`- ${users.length} Users`);
        console.log(`- ${pets.length} Pets`);
        console.log('\n🔑 Demo Credentials:');
        console.log('Email: demo@petadopt.com');
        console.log('Password: password123');
        console.log('\nAdmin Credentials:');
        console.log('Email: admin@petadopt.com');
        console.log('Password: admin123');

    } catch (error) {
        console.error('❌ Setup error:', error.message);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
        process.exit(0);
    }
};

// Run setup
connectDB().then(() => {
    setupDatabase();
});
