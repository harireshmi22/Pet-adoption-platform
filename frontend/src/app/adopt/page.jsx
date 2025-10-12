'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const AdoptPage = () => {
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const loggedIn = localStorage.getItem('isLoggedIn');
        const userData = localStorage.getItem('user');

        setIsLoggedIn(loggedIn === 'true');
        setUser(userData ? JSON.parse(userData) : null);
    }, []);

    const handleGetStarted = () => {
        if (!isLoggedIn) {
            router.push('/login?redirect=/pets');
        } else {
            router.push('/pets');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
                <div className="container mx-auto px-4 py-16 sm:py-24">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                            Ready to Adopt?
                        </h1>
                        <p className="text-lg sm:text-xl lg:text-2xl mb-8 text-gray-100 leading-relaxed">
                            Find your perfect companion and give a loving pet their forever home.
                            Our adoption process is simple, safe, and designed to create lasting bonds.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={handleGetStarted}
                                className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-lg"
                            >
                                {isLoggedIn ? 'Browse Available Pets' : 'Get Started'}
                            </button>
                            <Link
                                href="/about"
                                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300"
                            >
                                Learn More
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Adoption Process Steps */}
            <div className="py-16 sm:py-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                            How Our Adoption Process Works
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            We've made the adoption process simple and transparent. Follow these steps to find your new best friend.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Step 1 */}
                        <div className="text-center">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-2xl font-bold text-blue-600">1</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">Browse & Search</h3>
                            <p className="text-gray-600 mb-6">
                                Explore our database of available pets. Use filters to find pets that match your lifestyle and preferences.
                            </p>
                            <Link
                                href="/pets"
                                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                            >
                                Browse Pets
                            </Link>
                        </div>

                        {/* Step 2 */}
                        <div className="text-center">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-2xl font-bold text-green-600">2</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">Apply to Adopt</h3>
                            <p className="text-gray-600 mb-6">
                                Fill out our comprehensive adoption application. We'll review your information to ensure the best match.
                            </p>
                            <div className="text-sm text-gray-500">
                                {isLoggedIn ? 'Ready to apply!' : 'Login required'}
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="text-center">
                            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-2xl font-bold text-purple-600">3</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">Meet & Adopt</h3>
                            <p className="text-gray-600 mb-6">
                                Meet your potential new family member and complete the adoption process. Welcome your new pet home!
                            </p>
                            <div className="text-sm text-gray-500">
                                Final step
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Why Adopt Section */}
            <div className="bg-white py-16 sm:py-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                            Why Choose Pet Adoption?
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Adopting a pet is one of the most rewarding experiences you can have. Here's why it's the right choice.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="text-4xl mb-4">❤️</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-3">Save a Life</h3>
                            <p className="text-gray-600">
                                Give a homeless pet a second chance at life and love.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="text-4xl mb-4">💰</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-3">Cost Effective</h3>
                            <p className="text-gray-600">
                                Adoption fees are typically much lower than buying from breeders.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="text-4xl mb-4">🏥</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-3">Health Benefits</h3>
                            <p className="text-gray-600">
                                Most adopted pets are already vaccinated and spayed/neutered.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="text-4xl mb-4">🎯</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-3">Perfect Match</h3>
                            <p className="text-gray-600">
                                Our matching process helps you find the perfect companion.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="text-4xl mb-4">🤝</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-3">Support</h3>
                            <p className="text-gray-600">
                                We provide ongoing support and resources for new pet parents.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="text-4xl mb-4">🌟</div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-3">Gratitude</h3>
                            <p className="text-gray-600">
                                Adopted pets often show incredible gratitude and loyalty.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Success Stories Preview */}
            <div className="bg-gray-100 py-16 sm:py-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                            Success Stories
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Read about the amazing transformations and happy endings from our adoption community.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <div className="flex items-center mb-4">
                                <img
                                    src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=60&h=60&fit=crop&crop=face"
                                    alt="Buddy"
                                    className="w-12 h-12 rounded-full mr-4"
                                />
                                <div>
                                    <h4 className="font-semibold text-gray-800">Buddy's Story</h4>
                                    <p className="text-sm text-gray-600">Adopted 6 months ago</p>
                                </div>
                            </div>
                            <p className="text-gray-600 mb-4">
                                "Buddy has brought so much joy to our family. He's the perfect addition to our home and gets along great with our kids."
                            </p>
                            <p className="text-sm text-gray-500">- Sarah & Family</p>
                        </div>

                        <div className="bg-white rounded-lg shadow-md p-6">
                            <div className="flex items-center mb-4">
                                <img
                                    src="https://images.unsplash.com/photo-1574158622682-e40e69881006?w=60&h=60&fit=crop&crop=face"
                                    alt="Luna"
                                    className="w-12 h-12 rounded-full mr-4"
                                />
                                <div>
                                    <h4 className="font-semibold text-gray-800">Luna's Journey</h4>
                                    <p className="text-sm text-gray-600">Adopted 3 months ago</p>
                                </div>
                            </div>
                            <p className="text-gray-600 mb-4">
                                "Luna was shy at first, but now she's the most loving cat. The adoption process was smooth and the staff was incredibly helpful."
                            </p>
                            <p className="text-sm text-gray-500">- Mike & Partner</p>
                        </div>
                    </div>

                    <div className="text-center">
                        <Link
                            href="/success-stories"
                            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                        >
                            Read More Success Stories
                        </Link>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-blue-600 py-16 sm:py-20">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                        Ready to Find Your Perfect Match?
                    </h2>
                    <p className="text-lg sm:text-xl text-blue-100 mb-8">
                        Join thousands of happy families who found their perfect pet through our platform.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={handleGetStarted}
                            className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
                        >
                            {isLoggedIn ? 'Start Browsing Pets' : 'Get Started Today'}
                        </button>
                        <Link
                            href="/contact"
                            className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
                        >
                            Have Questions?
                        </Link>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-gray-800 py-12">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-3xl sm:text-4xl font-bold text-white mb-2">10,000+</div>
                            <div className="text-gray-300">Pets Adopted</div>
                        </div>
                        <div>
                            <div className="text-3xl sm:text-4xl font-bold text-white mb-2">500+</div>
                            <div className="text-gray-300">Partner Shelters</div>
                        </div>
                        <div>
                            <div className="text-3xl sm:text-4xl font-bold text-white mb-2">98%</div>
                            <div className="text-gray-300">Success Rate</div>
                        </div>
                        <div>
                            <div className="text-3xl sm:text-4xl font-bold text-white mb-2">24/7</div>
                            <div className="text-gray-300">Support Available</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdoptPage;
