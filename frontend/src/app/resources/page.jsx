'use client';

import Link from 'next/link';

const ResourcesPage = () => {
    const resources = [
        {
            category: "Training & Behavior",
            items: [
                {
                    title: "Basic Obedience Training for Dogs",
                    description: "Learn essential commands and training techniques for your new dog.",
                    type: "Guide",
                    readTime: "15 min read"
                },
                {
                    title: "Litter Box Training for Cats",
                    description: "Step-by-step guide to help your cat adapt to their new home.",
                    type: "Guide",
                    readTime: "10 min read"
                },
                {
                    title: "Dealing with Separation Anxiety",
                    description: "Help your pet adjust to being alone and reduce anxiety.",
                    type: "Article",
                    readTime: "12 min read"
                }
            ]
        },
        {
            category: "Health & Wellness",
            items: [
                {
                    title: "Vaccination Schedule for Puppies",
                    description: "Complete vaccination timeline and what to expect.",
                    type: "Guide",
                    readTime: "8 min read"
                },
                {
                    title: "Signs of Illness in Cats",
                    description: "Learn to recognize when your cat needs veterinary care.",
                    type: "Article",
                    readTime: "6 min read"
                },
                {
                    title: "Senior Pet Care Tips",
                    description: "Special considerations for caring for older pets.",
                    type: "Guide",
                    readTime: "20 min read"
                }
            ]
        },
        {
            category: "Adoption & Integration",
            items: [
                {
                    title: "First Week with Your New Pet",
                    description: "Essential tips for the crucial first week of adoption.",
                    type: "Guide",
                    readTime: "18 min read"
                },
                {
                    title: "Introducing Pets to Children",
                    description: "Safe and effective ways to introduce your new pet to kids.",
                    type: "Article",
                    readTime: "14 min read"
                },
                {
                    title: "Multi-Pet Household Management",
                    description: "Tips for successfully managing multiple pets in one home.",
                    type: "Guide",
                    readTime: "25 min read"
                }
            ]
        }
    ];

    const emergencyContacts = [
        {
            name: "Pet Poison Control",
            phone: "(888) 426-4435",
            description: "24/7 emergency hotline for pet poisoning"
        },
        {
            name: "Emergency Vet Services",
            phone: "(555) 911-PETS",
            description: "24/7 emergency veterinary care"
        },
        {
            name: "Pet Adoption Support",
            phone: "(555) 123-HELP",
            description: "Support for adoption-related questions"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Pet Care Resources</h1>
                    <p className="text-lg text-gray-600">Everything you need to know about caring for your adopted pet.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {/* Resources by Category */}
                <div className="space-y-12">
                    {resources.map((category, categoryIndex) => (
                        <div key={categoryIndex} className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">{category.category}</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {category.items.map((item, itemIndex) => (
                                    <div key={itemIndex} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                                        <div className="flex items-start justify-between mb-3">
                                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                                {item.type}
                                            </span>
                                            <span className="text-sm text-gray-500">{item.readTime}</span>
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
                                        <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                                        <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                                            Read More →
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Emergency Contacts */}
                <div className="mt-12 bg-red-50 border border-red-200 rounded-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                        <span className="text-red-500 mr-2">🚨</span>
                        Emergency Contacts
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {emergencyContacts.map((contact, index) => (
                            <div key={index} className="bg-white rounded-lg p-6 border border-red-200">
                                <h3 className="font-semibold text-gray-800 mb-2">{contact.name}</h3>
                                <p className="text-red-600 font-mono text-lg mb-2">{contact.phone}</p>
                                <p className="text-gray-600 text-sm">{contact.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Tips */}
                <div className="mt-12 bg-green-50 border border-green-200 rounded-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                        <span className="text-green-500 mr-2">💡</span>
                        Quick Tips
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="flex items-start">
                                <span className="text-green-500 mr-3 mt-1">✓</span>
                                <p className="text-gray-700">Always have fresh water available for your pet</p>
                            </div>
                            <div className="flex items-start">
                                <span className="text-green-500 mr-3 mt-1">✓</span>
                                <p className="text-gray-700">Schedule regular veterinary check-ups</p>
                            </div>
                            <div className="flex items-start">
                                <span className="text-green-500 mr-3 mt-1">✓</span>
                                <p className="text-gray-700">Keep your pet&apos;s ID tags updated</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-start">
                                <span className="text-green-500 mr-3 mt-1">✓</span>
                                <p className="text-gray-700">Provide mental stimulation through toys and activities</p>
                            </div>
                            <div className="flex items-start">
                                <span className="text-green-500 mr-3 mt-1">✓</span>
                                <p className="text-gray-700">Establish a consistent daily routine</p>
                            </div>
                            <div className="flex items-start">
                                <span className="text-green-500 mr-3 mt-1">✓</span>
                                <p className="text-gray-700">Never leave pets alone in cars</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="mt-12 text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Need More Help?</h2>
                    <p className="text-lg text-gray-600 mb-8">
                        Our support team is here to help you with any questions about pet care or adoption.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold"
                        >
                            Contact Support
                        </Link>
                        <Link
                            href="/pets"
                            className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200 font-semibold"
                        >
                            Browse Pets
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResourcesPage;
