'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';

// Mock data for pets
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
        available: true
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
        available: true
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
        available: true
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
        available: true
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
        available: true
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
        available: true
    },  
    {
        id: 7,
        name: "Kittens",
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
        available: true
    },
    {
        id: 8,
        name: "little kittens",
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
        available: true
    },
    {
        id: 9,
        name: "big kittens",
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
        available: true
    }
];

const BrowsePetsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBreed, setSelectedBreed] = useState('');
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedGender, setSelectedGender] = useState('');
    const [sortBy, setSortBy] = useState('name');

    // Get unique breeds for filter
    const breeds = [...new Set(mockPets.map(pet => pet.breed))];
    const sizes = [...new Set(mockPets.map(pet => pet.size))];
    const genders = [...new Set(mockPets.map(pet => pet.gender))];

    // Filter and sort pets
    const filteredPets = useMemo(() => {
        let filtered = mockPets.filter(pet => {
            const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                pet.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
                pet.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesBreed = !selectedBreed || pet.breed === selectedBreed;
            const matchesSize = !selectedSize || pet.size === selectedSize;
            const matchesGender = !selectedGender || pet.gender === selectedGender;

            return matchesSearch && matchesBreed && matchesSize && matchesGender;
        });

        // Sort pets
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'age':
                    return a.age.localeCompare(b.age);
                case 'fee':
                    return a.adoptionFee - b.adoptionFee;
                default:
                    return 0;
            }
        });

        return filtered;
    }, [searchTerm, selectedBreed, selectedSize, selectedGender, sortBy]);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Browse Available Pets</h1>
                    <p className="text-lg text-gray-600">Find your perfect companion from our loving pets waiting for their forever homes.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <div className="lg:w-1/4">
                        <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                            <h3 className="text-xl font-semibold mb-6 text-black">Filter & Search</h3>

                            {/* Search */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                                <input
                                    type="text"
                                    placeholder="Search by name, breed, or description..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Breed Filter */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Breed</label>
                                <select
                                    value={selectedBreed}
                                    onChange={(e) => setSelectedBreed(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">All Breeds</option>
                                    {breeds.map(breed => (
                                        <option key={breed} value={breed}>{breed}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Size Filter */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                                <select
                                    value={selectedSize}
                                    onChange={(e) => setSelectedSize(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">All Sizes</option>
                                    {sizes.map(size => (
                                        <option key={size} value={size}>{size}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Gender Filter */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                                <select
                                    value={selectedGender}
                                    onChange={(e) => setSelectedGender(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">All Genders</option>
                                    {genders.map(gender => (
                                        <option key={gender} value={gender}>{gender}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Sort By */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="name">Name</option>
                                    <option value="age">Age</option>
                                    <option value="fee">Adoption Fee</option>
                                </select>
                            </div>

                            {/* Clear Filters */}
                            <button
                                onClick={() => {
                                    setSearchTerm('');
                                    setSelectedBreed('');
                                    setSelectedSize('');
                                    setSelectedGender('');
                                    setSortBy('name');
                                }}
                                className="w-full bg-gray-200 text-black py-2 px-4 rounded-md hover:bg-gray-300 transition-colors duration-200"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    </div>

                    {/* Pets Grid */}
                    <div className="lg:w-3/4">
                        <div className="mb-6">
                            <p className="text-gray-600">
                                Showing {filteredPets.length} of {mockPets.length} pets
                            </p>
                        </div>

                        {filteredPets.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="text-gray-400 text-6xl mb-4">🐾</div>
                                <h3 className="text-xl font-semibold text-gray-600 mb-2">No pets found</h3>
                                <p className="text-gray-500">Try adjusting your search criteria or filters.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredPets.map(pet => (
                                    <div key={pet.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
                                        {/* Pet Image */}
                                        <div className="relative h-48">
                                            <img
                                                src={pet.image}
                                                alt={`${pet.name} - ${pet.breed}`}
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.nextSibling.style.display = 'flex';
                                                }}
                                            />
                                            {/* Fallback placeholder */}
                                            <div className="hidden h-full bg-gray-200 flex items-center justify-center text-gray-400">
                                                <div className="text-center">
                                                    <div className="text-4xl mb-2">🐕</div>
                                                    <p className="text-sm">Pet Image</p>
                                                    <p className="text-xs text-gray-500">Image not available</p>
                                                </div>
                                            </div>
                                            {pet.available && (
                                                <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                                                    Available
                                                </div>
                                            )}
                                        </div>

                                        {/* Pet Info */}
                                        <div className="p-6">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-xl font-semibold text-gray-800">{pet.name}</h3>
                                                <span className="text-lg font-bold text-blue-600">${pet.adoptionFee}</span>
                                            </div>

                                            <div className="space-y-1 mb-4">
                                                <p className="text-gray-600"><span className="font-medium">Breed:</span> {pet.breed}</p>
                                                <p className="text-gray-600"><span className="font-medium">Age:</span> {pet.age}</p>
                                                <p className="text-gray-600"><span className="font-medium">Gender:</span> {pet.gender}</p>
                                                <p className="text-gray-600"><span className="font-medium">Size:</span> {pet.size}</p>
                                                <p className="text-gray-600"><span className="font-medium">Location:</span> {pet.location}</p>
                                            </div>

                                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{pet.description}</p>

                                            {/* Health Info */}
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {pet.vaccinated && (
                                                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Vaccinated</span>
                                                )}
                                                {pet.neutered && (
                                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Neutered</span>
                                                )}
                                                {pet.microchipped && (
                                                    <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">Microchipped</span>
                                                )}
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex gap-2">
                                                <Link
                                                    href={`/pets/${pet.id}`}
                                                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 text-center"
                                                >
                                                    View Details
                                                </Link>
                                                <button
                                                    onClick={() => {
                                                        const isLoggedIn = localStorage.getItem('isLoggedIn');
                                                        if (!isLoggedIn) {
                                                            window.location.href = `/login?redirect=/adopt/${pet.id}`;
                                                        } else {
                                                            window.location.href = `/adopt/${pet.id}`;
                                                        }
                                                    }}
                                                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors duration-200"
                                                >
                                                    Adopt Now
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BrowsePetsPage;
