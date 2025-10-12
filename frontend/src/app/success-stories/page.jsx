'use client';

import { useState } from 'react';
import Link from 'next/link';

const SuccessStoriesPage = () => {
    const [imageErrors, setImageErrors] = useState({});
    const successStories = [
        {
            id: 1,
            petName: "Max",
            petType: "German Shepherd",
            adopterName: "The Johnson Family",
            location: "Chicago, IL",
            adoptionDate: "March 2024",
            story: "Max came to us as a shy, nervous dog who had been in the shelter for 6 months. The Johnson family saw his potential and gave him the love and patience he needed. Today, Max is a confident, happy dog who loves playing with their two children and going on family hikes every weekend.",
            beforeImage: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=200&fit=crop&crop=face",
            afterImage: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=200&fit=crop&crop=face",
            tags: ["Senior Dog", "Family Pet", "Transformation"]
        },
        {
            id: 2,
            petName: "Luna",
            petType: "Siamese Cat",
            adopterName: "Sarah & Tom",
            location: "Los Angeles, CA",
            adoptionDate: "February 2024",
            story: "Luna was found as a stray with a broken leg. After surgery and recovery, she was ready for a forever home. Sarah and Tom fell in love with her gentle nature and playful personality. She now rules their apartment and has become the queen of their household.",
            beforeImage: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=200&fit=crop&crop=face",
            afterImage: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=300&h=200&fit=crop&crop=face",
            tags: ["Special Needs", "Cat", "Recovery"]
        },
        {
            id: 3,
            petName: "Bella",
            petType: "Labrador Mix",
            adopterName: "The Martinez Family",
            location: "Seattle, WA",
            adoptionDate: "January 2024",
            story: "Bella was just 8 weeks old when she was surrendered to the shelter. The Martinez family was looking for their first family dog and Bella was the perfect match. She's grown into a loving, energetic dog who adores their three children and has become an integral part of their family.",
            beforeImage: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&h=200&fit=crop&crop=face",
            afterImage: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=200&fit=crop&crop=face",
            tags: ["Puppy", "First Pet", "Family Dog"]
        },
        {
            id: 4,
            petName: "Whiskers",
            petType: "Persian Cat",
            adopterName: "Margaret (Age 72)",
            location: "Miami, FL",
            adoptionDate: "December 2023",
            story: "Margaret was looking for a calm companion after losing her previous cat. Whiskers, a senior Persian cat, was perfect for her quiet lifestyle. They've formed an incredible bond, and Margaret says Whiskers has brought so much joy and comfort to her daily life.",
            beforeImage: "https://images.unsplash.com/photo-1513245543132-31f507417b26?w=300&h=200&fit=crop&crop=face",
            afterImage: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=300&h=200&fit=crop&crop=face",
            tags: ["Senior Pet", "Companion", "Elderly Adopter"]
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Success Stories</h1>
                    <p className="text-lg text-gray-600">Real families, real pets, real happiness. See how we&apos;ve helped create perfect matches.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid gap-8">
                    {successStories.map((story) => (
                        <div key={story.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                            <div className="md:flex">
                                {/* Images */}
                                <div className="md:w-1/3">
                                    <div className="relative">
                                        <div className="h-64 md:h-full rounded-xl overflow-hidden">
                                            <div className="grid grid-cols-2 gap-2 h-full">
                                                <div className="relative">
                                                    {!imageErrors[`${story.id}-before`] ? (
                                                        <img
                                                            src={story.beforeImage}
                                                            alt={`${story.petName} before adoption`}
                                                            className="w-full h-full object-cover"
                                                            onError={() => setImageErrors(prev => ({ ...prev, [`${story.id}-before`]: true }))}
                                                        />
                                                    ) : (
                                                        <div className="h-full bg-gray-200 flex items-center justify-center">
                                                            <div className="text-center">
                                                                <div className="text-2xl mb-2">🐕</div>
                                                                <p className="text-xs text-gray-500">Before</p>
                                                            </div>
                                                        </div>
                                                    )}
                                                    <div className="absolute bottom-1 left-1 bg-black/70 text-white px-2 py-1 rounded text-xs">
                                                        Before
                                                    </div>
                                                </div>
                                                <div className="relative">
                                                    {!imageErrors[`${story.id}-after`] ? (
                                                        <img
                                                            src={story.afterImage}
                                                            alt={`${story.petName} after adoption`}
                                                            className="w-full h-full object-cover"
                                                            onError={() => setImageErrors(prev => ({ ...prev, [`${story.id}-after`]: true }))}
                                                        />
                                                    ) : (
                                                        <div className="h-full bg-gray-200 flex items-center justify-center">
                                                            <div className="text-center">
                                                                <div className="text-2xl mb-2">🐕</div>
                                                                <p className="text-xs text-gray-500">After</p>
                                                            </div>
                                                        </div>
                                                    )}
                                                    <div className="absolute bottom-1 left-1 bg-black/70 text-white px-2 py-1 rounded text-xs">
                                                        After
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                            Success Story
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="md:w-2/3 p-6">
                                    <div className="flex flex-wrap items-center gap-2 mb-4">
                                        <h2 className="text-2xl font-bold text-gray-800">{story.petName}</h2>
                                        <span className="text-gray-600">•</span>
                                        <span className="text-gray-600">{story.petType}</span>
                                    </div>

                                    <div className="mb-4">
                                        <p className="text-gray-600">
                                            <span className="font-semibold">Adopted by:</span> {story.adopterName}
                                        </p>
                                        <p className="text-gray-600">
                                            <span className="font-semibold">Location:</span> {story.location}
                                        </p>
                                        <p className="text-gray-600">
                                            <span className="font-semibold">Adopted:</span> {story.adoptionDate}
                                        </p>
                                    </div>

                                    <p className="text-gray-700 mb-4 leading-relaxed">
                                        {story.story}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {story.tags.map((tag, index) => (
                                            <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center text-sm text-gray-500">
                                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        Adoption Successful
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="mt-12 text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Create Your Own Success Story?</h2>
                    <p className="text-lg text-gray-600 mb-8">
                        Join thousands of families who have found their perfect companions through PetAdopt.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/pets"
                            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold"
                        >
                            Browse Available Pets
                        </Link>
                        <Link
                            href="/contact"
                            className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200 font-semibold"
                        >
                            Share Your Story
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SuccessStoriesPage;
