'use client';

import Link from 'next/link';

const AboutPage = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl font-bold mb-6">About PetAdopt</h1>
                        <p className="text-xl mb-8">
                            Connecting loving families with their perfect furry companions since 2020.
                            We believe every pet deserves a loving home and every family deserves the joy of pet companionship.
                        </p>
                    </div>
                </div>
            </div>

            {/* Mission Section */}
            <div className="py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Mission</h2>
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div>
                                <p className="text-lg text-gray-600 mb-6">
                                    At PetAdopt, we're dedicated to creating meaningful connections between pets and families.
                                    Our platform makes it easy to find, learn about, and adopt pets that are perfect for your lifestyle and home.
                                </p>
                                <p className="text-lg text-gray-600 mb-6">
                                    We work closely with local shelters, rescue organizations, and responsible breeders to ensure
                                    that every pet on our platform is healthy, well-cared for, and ready for their forever home.
                                </p>
                            </div>
                            <div className="bg-white rounded-lg shadow-lg p-8">
                                <div className="text-center">
                                    <div className="text-6xl mb-4">🏠</div>
                                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">Forever Homes</h3>
                                    <p className="text-gray-600">Over 10,000 pets have found their forever families through our platform</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div className="bg-white py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Our Values</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-3xl">❤️</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">Compassion</h3>
                                <p className="text-gray-600">
                                    We treat every pet with love and respect, ensuring they receive the care and attention they deserve.
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-3xl">🤝</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">Transparency</h3>
                                <p className="text-gray-600">
                                    We provide complete and honest information about each pet's health, behavior, and needs.
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-3xl">🌟</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">Excellence</h3>
                                <p className="text-gray-600">
                                    We maintain the highest standards in pet care and adoption processes to ensure successful matches.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Process Section */}
            <div className="py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">How It Works</h2>
                        <div className="grid md:grid-cols-4 gap-8">
                            <div className="text-center">
                                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                                    1
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">Browse</h3>
                                <p className="text-gray-600">Search through our database of available pets using filters and preferences.</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                                    2
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">Connect</h3>
                                <p className="text-gray-600">Get in touch with the pet's current caregiver to learn more about them.</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                                    3
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">Meet</h3>
                                <p className="text-gray-600">Arrange a meeting to ensure the pet is a good fit for your family.</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                                    4
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">Adopt</h3>
                                <p className="text-gray-600">Complete the adoption process and welcome your new family member home!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold mb-12 text-center">Our Impact</h2>
                        <div className="grid md:grid-cols-4 gap-8 text-center">
                            <div>
                                <div className="text-4xl font-bold mb-2">10,000+</div>
                                <p className="text-lg">Pets Adopted</p>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">500+</div>
                                <p className="text-lg">Partner Shelters</p>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">50+</div>
                                <p className="text-lg">Cities Served</p>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">98%</div>
                                <p className="text-lg">Success Rate</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Meet Our Team</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="bg-gray-200 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <span className="text-4xl">👨‍💼</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">Sarah Johnson</h3>
                                <p className="text-blue-600 mb-2">Founder & CEO</p>
                                <p className="text-gray-600">Passionate about animal welfare and creating meaningful connections between pets and families.</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-gray-200 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <span className="text-4xl">👩‍⚕️</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">Dr. Michael Chen</h3>
                                <p className="text-blue-600 mb-2">Veterinary Advisor</p>
                                <p className="text-gray-600">Ensures all pets receive proper medical care and health assessments before adoption.</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-gray-200 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <span className="text-4xl">👩‍💻</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">Emily Rodriguez</h3>
                                <p className="text-blue-600 mb-2">Adoption Coordinator</p>
                                <p className="text-gray-600">Helps families find their perfect match and guides them through the adoption process.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gray-800 text-white py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold mb-6">Ready to Find Your Perfect Pet?</h2>
                        <p className="text-xl mb-8">
                            Join thousands of families who have found their perfect companions through PetAdopt.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/pets"
                                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-lg font-semibold"
                            >
                                Browse Available Pets
                            </Link>
                            <Link
                                href="/contact"
                                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-gray-800 transition-colors duration-200 text-lg font-semibold"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
