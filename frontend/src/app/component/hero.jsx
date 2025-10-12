'use client';

import Link from 'next/link';
import { useState } from 'react';

const Hero = () => {
    const [imageError, setImageError] = useState(false);
    return (
        <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 min-h-screen flex items-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-black opacity-20"></div>
            <div className="absolute inset-0 opacity-30">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    backgroundRepeat: 'repeat'
                }}></div>
            </div>

            <div className="container mx-auto px-4 relative z-10 max-w-7xl">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Left Content */}
                    <div className="text-white lg:pr-8">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                            Find Your Perfect
                            <span className="block text-yellow-300">Furry Friend</span>
                        </h1>
                        <p className="text-lg sm:text-xl lg:text-2xl mb-8 text-gray-100 leading-relaxed">
                            Connect with loving pets waiting for their forever homes.
                            Browse, meet, and adopt your new family member today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <Link
                                href="/pets"
                                className="bg-yellow-400 text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-lg text-center"
                            >
                                Browse Available Pets
                            </Link>
                            <Link
                                href="/about"
                                className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 text-center"
                            >
                                Learn More
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 sm:gap-6">
                            <div className="text-center">
                                <div className="text-2xl sm:text-3xl font-bold text-yellow-300">10,000+</div>
                                <div className="text-xs sm:text-sm text-gray-200">Pets Adopted</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl sm:text-3xl font-bold text-yellow-300">500+</div>
                                <div className="text-xs sm:text-sm text-gray-200">Partner Shelters</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl sm:text-3xl font-bold text-yellow-300">98%</div>
                                <div className="text-xs sm:text-sm text-gray-200">Success Rate</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Dog Image */}
                    <div className="relative lg:pl-4">
                        <div className="relative z-10 max-w-md mx-auto lg:max-w-none">
                            {/* Main Dog Image */}
                            <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                                <div className="relative rounded-xl overflow-hidden">
                                    {/* Real Pet Image */}
                                    {!imageError ? (
                                        <img
                                            src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop&crop=face"
                                            alt="Golden Retriever dog available for adoption"
                                            className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                                            onError={() => setImageError(true)}
                                        />
                                    ) : (
                                        <div className="bg-gradient-to-br from-blue-100 to-purple-100 h-64 sm:h-80 lg:h-96 flex items-center justify-center">
                                            <div className="text-center">
                                                <div className="text-6xl sm:text-8xl mb-4">🐕</div>
                                                <p className="text-sm text-gray-500">Pet Image</p>
                                            </div>
                                        </div>
                                    )}

                                    {/* Pet Info Overlay */}
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">Meet Buddy</h3>
                                        <p className="text-gray-200 text-sm sm:text-base mb-2">Golden Retriever • 2 years old</p>
                                        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs sm:text-sm font-semibold inline-block">
                                            Available for Adoption
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -top-2 sm:-top-4 -left-2 sm:-left-4 bg-yellow-400 text-gray-900 px-2 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transform -rotate-12 animate-bounce">
                                🏠 Forever Home
                            </div>
                            <div className="absolute -bottom-2 sm:-bottom-4 -right-2 sm:-right-4 bg-pink-400 text-white px-2 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transform rotate-12 animate-pulse">
                                ❤️ Loved
                            </div>
                        </div>

                        {/* Background Decoration */}
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-400 rounded-2xl transform rotate-3 scale-105 -z-10 opacity-20"></div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
                <div className="flex flex-col items-center">
                    <span className="text-sm mb-2">Scroll to explore</span>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>
        </section>
    );
};

export default Hero;