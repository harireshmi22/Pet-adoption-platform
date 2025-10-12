'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

// Mock data for pets (same as in browse page)
const mockPets = [
    {
        id: 1,
        name: "Buddy",
        age: "2 years",
        breed: "Golden Retriever",
        gender: "Male",
        size: "Large",
        color: "Golden",
        location: "New York, NY",
        description: "Friendly and energetic Golden Retriever who loves playing fetch and going for walks. Great with kids and other pets.",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop&crop=face",
        vaccinated: true,
        neutered: true,
        microchipped: true,
        adoptionFee: 150,
        available: true,
        personality: ["Friendly", "Energetic", "Good with kids", "Loves walks"],
        healthStatus: "Excellent",
        specialNeeds: "None",
        houseTrained: true,
        goodWithCats: true,
        goodWithDogs: true,
        goodWithKids: true,
        energyLevel: "High",
        shelter: "New York Animal Rescue",
        contactInfo: "contact@nyanimalrescue.org",
        phone: "(555) 123-4567"
    },
    {
        id: 2,
        name: "Luna",
        age: "1 year",
        breed: "Siamese",
        gender: "Female",
        size: "Medium",
        color: "Cream",
        location: "Los Angeles, CA",
        description: "Playful and affectionate Siamese cat. She's very social and loves attention. Perfect for families.",
        image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop&crop=face",
        vaccinated: true,
        neutered: true,
        microchipped: true,
        adoptionFee: 100,
        available: true,
        personality: ["Playful", "Affectionate", "Social", "Independent"],
        healthStatus: "Excellent",
        specialNeeds: "None",
        houseTrained: true,
        goodWithCats: true,
        goodWithDogs: false,
        goodWithKids: true,
        energyLevel: "Medium",
        shelter: "LA Cat Rescue",
        contactInfo: "info@lacatrescue.org",
        phone: "(555) 987-6543"
    },
    {
        id: 3,
        name: "Max",
        age: "4 years",
        breed: "German Shepherd",
        gender: "Male",
        size: "Large",
        color: "Black & Tan",
        location: "Chicago, IL",
        description: "Loyal and protective German Shepherd. Great guard dog and family companion. Needs experienced owner.",
        image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop&crop=face",
        vaccinated: true,
        neutered: false,
        microchipped: true,
        adoptionFee: 200,
        available: true,
        personality: ["Loyal", "Protective", "Intelligent", "Needs training"],
        healthStatus: "Good",
        specialNeeds: "Needs experienced owner",
        houseTrained: true,
        goodWithCats: false,
        goodWithDogs: true,
        goodWithKids: true,
        energyLevel: "High",
        shelter: "Chicago Dog Rescue",
        contactInfo: "adopt@chicagodogrescue.org",
        phone: "(555) 456-7890"
    },
    {
        id: 4,
        name: "Whiskers",
        age: "3 years",
        breed: "Persian",
        gender: "Male",
        size: "Medium",
        color: "White",
        location: "Miami, FL",
        description: "Calm and gentle Persian cat. Loves to be pampered and enjoys quiet environments.",
        image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&h=300&fit=crop&crop=face",
        vaccinated: true,
        neutered: true,
        microchipped: true,
        adoptionFee: 120,
        available: true,
        personality: ["Calm", "Gentle", "Quiet", "Loves attention"],
        healthStatus: "Excellent",
        specialNeeds: "Regular grooming needed",
        houseTrained: true,
        goodWithCats: true,
        goodWithDogs: true,
        goodWithKids: true,
        energyLevel: "Low",
        shelter: "Miami Pet Haven",
        contactInfo: "hello@miamipethaven.org",
        phone: "(555) 321-0987"
    },
    {
        id: 5,
        name: "Bella",
        age: "6 months",
        breed: "Labrador Mix",
        gender: "Female",
        size: "Medium",
        color: "Chocolate",
        location: "Seattle, WA",
        description: "Young and energetic Labrador mix puppy. Very playful and needs lots of exercise and training.",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=300&fit=crop&crop=face",
        vaccinated: true,
        neutered: false,
        microchipped: true,
        adoptionFee: 180,
        available: true,
        personality: ["Playful", "Energetic", "Curious", "Loves to learn"],
        healthStatus: "Excellent",
        specialNeeds: "Puppy training required",
        houseTrained: false,
        goodWithCats: true,
        goodWithDogs: true,
        goodWithKids: true,
        energyLevel: "Very High",
        shelter: "Seattle Puppy Rescue",
        contactInfo: "puppies@seattlerescue.org",
        phone: "(555) 654-3210"
    },
    {
        id: 6,
        name: "Mittens",
        age: "2 years",
        breed: "Maine Coon",
        gender: "Female",
        size: "Large",
        color: "Tabby",
        location: "Boston, MA",
        description: "Large and majestic Maine Coon. Very friendly and gets along well with other pets.",
        image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?w=400&h=300&fit=crop&crop=face",
        vaccinated: true,
        neutered: true,
        microchipped: true,
        adoptionFee: 160,
        available: true,
        personality: ["Friendly", "Majestic", "Social", "Gentle giant"],
        healthStatus: "Excellent",
        specialNeeds: "None",
        houseTrained: true,
        goodWithCats: true,
        goodWithDogs: true,
        goodWithKids: true,
        energyLevel: "Medium",
        shelter: "Boston Cat Society",
        contactInfo: "adopt@bostoncats.org",
        phone: "(555) 789-0123"
    }
];

const PetDetailsPage = () => {
    const params = useParams();
    const router = useRouter();
    const [pet, setPet] = useState(null);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        const petId = parseInt(params.id);
        const foundPet = mockPets.find(p => p.id === petId);
        if (foundPet) {
            setPet(foundPet);
        }
    }, [params.id]);

    if (!pet) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">🐾</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Pet Not Found</h2>
                    <p className="text-gray-600 mb-4">The pet you're looking for doesn't exist.</p>
                    <Link href="/pets" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                        Browse All Pets
                    </Link>
                </div>
            </div>
        );
    }

    const handleAdoptNow = () => {
        // Check if user is logged in (you can implement this later)
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        if (!isLoggedIn) {
            router.push('/login?redirect=/adopt/' + pet.id);
        } else {
            router.push('/adopt/' + pet.id);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header with Pet Info */}
            <div className="bg-white shadow-sm border-b">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex items-center space-x-4">
                            <Link href="/pets" className="text-blue-600 hover:text-blue-800 flex items-center">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Back to Browse Pets
                            </Link>
                        </div>

                        {/* Pet Basic Info */}
                        <div className="flex-1 lg:text-center">
                            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">{pet.name}</h1>
                            <div className="flex flex-wrap items-center justify-center gap-4 text-gray-600">
                                <span className="text-lg font-medium">{pet.breed}</span>
                                <span className="text-gray-400">•</span>
                                <span className="text-lg">{pet.age}</span>
                                <span className="text-gray-400">•</span>
                                <span className="text-lg">{pet.gender}</span>
                                <span className="text-gray-400">•</span>
                                <span className="text-lg">{pet.size}</span>
                            </div>
                        </div>

                        {/* Adopt Button */}
                        <div className="flex space-x-4">
                            <button
                                onClick={handleAdoptNow}
                                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors duration-200 font-semibold text-lg shadow-lg"
                            >
                                Adopt Now - ${pet.adoptionFee}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 max-w-7xl">
                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column - Pet Image & Key Info */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Pet Image */}
                        <div className="relative">
                            <img
                                src={pet.image}
                                alt={`${pet.name} - ${pet.breed}`}
                                className="w-full h-80 lg:h-96 object-cover rounded-xl shadow-xl"
                                onError={() => setImageError(true)}
                            />
                            {imageError && (
                                <div className="w-full h-80 lg:h-96 bg-gray-200 rounded-xl flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="text-6xl mb-4">🐕</div>
                                        <p className="text-gray-500">Image not available</p>
                                    </div>
                                </div>
                            )}
                            {pet.available && (
                                <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                                    Available for Adoption
                                </div>
                            )}
                        </div>

                        {/* Quick Stats Cards */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
                                <h3 className="font-semibold text-gray-800 mb-2">Adoption Fee</h3>
                                <p className="text-3xl font-bold text-blue-600">${pet.adoptionFee}</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
                                <h3 className="font-semibold text-gray-800 mb-2">Health Status</h3>
                                <p className="text-xl text-green-600 font-semibold">{pet.healthStatus}</p>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="bg-white p-6 rounded-xl shadow-lg">
                            <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                                <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Location
                            </h3>
                            <p className="text-gray-700 text-lg">{pet.location}</p>
                        </div>

                        {/* Contact Information */}
                        <div className="bg-white p-6 rounded-xl shadow-lg">
                            <h3 className="font-semibold text-gray-800 mb-4">Contact Information</h3>
                            <div className="space-y-3">
                                <div>
                                    <span className="font-medium text-gray-600">Shelter:</span>
                                    <p className="text-gray-800">{pet.shelter}</p>
                                </div>
                                <div>
                                    <span className="font-medium text-gray-600">Email:</span>
                                    <p className="text-blue-600">{pet.contactInfo}</p>
                                </div>
                                <div>
                                    <span className="font-medium text-gray-600">Phone:</span>
                                    <p className="text-gray-800">{pet.phone}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Detailed Information */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Description */}
                        <div className="bg-white p-8 rounded-xl shadow-lg">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">About {pet.name}</h2>
                            <p className="text-lg text-gray-700 leading-relaxed">{pet.description}</p>
                        </div>

                        {/* Personality Traits */}
                        <div className="bg-white p-8 rounded-xl shadow-lg">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6">Personality</h3>
                            <div className="flex flex-wrap gap-3">
                                {pet.personality.map((trait, index) => (
                                    <span key={index} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                                        {trait}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Compatibility & Health Grid */}
                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Compatibility */}
                            <div className="bg-white p-8 rounded-xl shadow-lg">
                                <h3 className="text-xl font-bold text-gray-800 mb-6">Compatibility</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-700 font-medium">Good with kids</span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${pet.goodWithKids ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {pet.goodWithKids ? '✓ Yes' : '✗ No'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-700 font-medium">Good with cats</span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${pet.goodWithCats ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {pet.goodWithCats ? '✓ Yes' : '✗ No'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-700 font-medium">Good with dogs</span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${pet.goodWithDogs ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {pet.goodWithDogs ? '✓ Yes' : '✗ No'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between py-2">
                                        <span className="text-gray-700 font-medium">House trained</span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${pet.houseTrained ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {pet.houseTrained ? '✓ Yes' : '✗ No'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Health & Care */}
                            <div className="bg-white p-8 rounded-xl shadow-lg">
                                <h3 className="text-xl font-bold text-gray-800 mb-6">Health & Care</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-700 font-medium">Vaccinated</span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${pet.vaccinated ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {pet.vaccinated ? '✓ Yes' : '✗ No'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-700 font-medium">Neutered/Spayed</span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${pet.neutered ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {pet.neutered ? '✓ Yes' : '✗ No'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-700 font-medium">Microchipped</span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${pet.microchipped ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {pet.microchipped ? '✓ Yes' : '✗ No'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                        <span className="text-gray-700 font-medium">Energy Level</span>
                                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                                            {pet.energyLevel}
                                        </span>
                                    </div>
                                    {pet.specialNeeds !== "None" && (
                                        <div className="py-2">
                                            <span className="text-gray-700 font-medium">Special Needs:</span>
                                            <p className="text-orange-600 font-medium mt-1">{pet.specialNeeds}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Additional Details */}
                        <div className="bg-white p-8 rounded-xl shadow-lg">
                            <h3 className="text-xl font-bold text-gray-800 mb-6">Additional Details</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <span className="text-gray-600 font-medium">Color:</span>
                                    <p className="text-gray-800 text-lg">{pet.color}</p>
                                </div>
                                <div>
                                    <span className="text-gray-600 font-medium">Size:</span>
                                    <p className="text-gray-800 text-lg capitalize">{pet.size}</p>
                                </div>
                            </div>
                        </div>

                        {/* Call to Action */}
                        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 rounded-xl shadow-lg text-white text-center">
                            <h3 className="text-2xl font-bold mb-4">Ready to Meet {pet.name}?</h3>
                            <p className="text-lg mb-6 opacity-90">
                                Start your adoption journey today and give {pet.name} the loving home they deserve.
                            </p>
                            <button
                                onClick={handleAdoptNow}
                                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg"
                            >
                                Begin Adoption Process
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PetDetailsPage;
