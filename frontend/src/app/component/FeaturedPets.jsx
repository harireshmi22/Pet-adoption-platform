'use client';

import Link from 'next/link';
import { useState } from 'react';

const FeaturedPets = () => {
    const [imageErrors, setImageErrors] = useState({});
    const featuredPets = [
        {
            id: 1,
            name: "Max",
            breed: "German Shepherd",
            age: "4 years",
            location: "Chicago, IL",
            image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=200&fit=crop&crop=face",
            description: "Loyal and protective companion",
            adoptionFee: 200,
            featured: true
        },
        {
            id: 2,
            name: "Luna",
            breed: "Siamese Cat",
            age: "1 year",
            location: "Los Angeles, CA",
            image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=200&fit=crop&crop=face",
            description: "Playful and affectionate",
            adoptionFee: 100,
            featured: true
        },
        {
            id: 3,
            name: "Bella",
            breed: "Labrador Mix",
            age: "6 months",
            location: "Seattle, WA",
            image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&h=200&fit=crop&crop=face",
            description: "Energetic and loving puppy",
            adoptionFee: 180,
            featured: true
        }
    ];

    return (
        <section className="py-16 sm:py-20 bg-gradient-to-br from-blue-50 to-purple-50">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Featured Pets</h2>
                    <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                        Meet some of our amazing pets looking for their forever homes
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {featuredPets.map((pet) => (
                        <div key={pet.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                            {/* Pet Image */}
                            <div className="relative h-48 sm:h-56">
                                {!imageErrors[pet.id] ? (
                                    <img
                                        src={pet.image}
                                        alt={`${pet.name} - ${pet.breed}`}
                                        className="w-full h-full object-cover"
                                        onError={() => setImageErrors(prev => ({ ...prev, [pet.id]: true }))}
                                    />
                                ) : (
                                    <div className="h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="text-4xl mb-2">🐕</div>
                                            <p className="text-sm text-gray-500">Pet Image</p>
                                        </div>
                                    </div>
                                )}

                                {/* Featured Badge */}
                                {pet.featured && (
                                    <div className="absolute top-3 left-3 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
                                        ⭐ Featured
                                    </div>
                                )}

                                {/* Adoption Fee */}
                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-semibold">
                                    ${pet.adoptionFee}
                                </div>
                            </div>

                            {/* Pet Info */}
                            <div className="p-4 sm:p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold text-gray-800">{pet.name}</h3>
                                    <span className="text-sm text-gray-500">{pet.age}</span>
                                </div>

                                <p className="text-gray-600 mb-2">{pet.breed}</p>
                                <p className="text-sm text-gray-500 mb-4 flex items-center">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {pet.location}
                                </p>

                                <p className="text-gray-600 text-sm mb-4">{pet.description}</p>

                                <div className="flex gap-2">
                                    <Link
                                        href={`/pets/${pet.id}`}
                                        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-semibold text-center"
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
                                        className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-200 text-sm font-semibold"
                                    >
                                        Adopt Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <Link
                        href="/pets"
                        className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
                    >
                        View All Available Pets
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FeaturedPets;
