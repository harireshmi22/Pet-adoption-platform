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
        shelter: "Boston Cat Society",
        contactInfo: "adopt@bostoncats.org",
        phone: "(555) 789-0123"
    }
];

const AdoptPage = () => {
    const params = useParams();
    const router = useRouter();
    const [pet, setPet] = useState(null);
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        // Personal Information
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',

        // Home Information
        homeType: '',
        yardSize: '',
        hasYard: false,
        hasOtherPets: false,
        otherPetsDetails: '',
        hasChildren: false,
        childrenAges: '',

        // Experience
        petExperience: '',
        currentPets: '',
        vetReference: '',

        // Adoption Details
        adoptionReason: '',
        timeCommitment: '',
        emergencyContact: '',
        emergencyPhone: '',

        // Additional Information
        additionalInfo: '',
        agreeToTerms: false,
        agreeToHomeVisit: false
    });

    useEffect(() => {
        const petId = parseInt(params.id);
        const foundPet = mockPets.find(p => p.id === petId);
        if (foundPet) {
            setPet(foundPet);
        }
    }, [params.id]);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleNext = () => {
        if (currentStep < 4) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically send the data to your backend
        alert('Adoption application submitted successfully! We will contact you within 24 hours.');
        router.push('/pets');
    };

    if (!pet) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">🐾</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Pet Not Found</h2>
                    <p className="text-gray-600 mb-4">The pet you're trying to adopt doesn't exist.</p>
                    <Link href="/pets" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                        Browse All Pets
                    </Link>
                </div>
            </div>
        );
    }

    const steps = [
        { number: 1, title: "Personal Information" },
        { number: 2, title: "Home & Environment" },
        { number: 3, title: "Experience & References" },
        { number: 4, title: "Review & Submit" }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <Link href={`/pets/${pet.id}`} className="text-blue-600 hover:text-blue-800 flex items-center">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Back to {pet.name}&apos;s Profile
                            </Link>
                        </div>
                        <div className="text-right">
                            <h1 className="text-2xl font-bold text-gray-800">Adopt {pet.name}</h1>
                            <p className="text-gray-600">{pet.breed} • {pet.age}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 max-w-4xl">
                {/* Progress Steps */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        {steps.map((step, index) => (
                            <div key={step.number} className="flex items-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${currentStep >= step.number
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-200 text-gray-600'
                                    }`}>
                                    {step.number}
                                </div>
                                <div className="ml-3">
                                    <p className={`text-sm font-medium ${currentStep >= step.number ? 'text-blue-600' : 'text-gray-500'
                                        }`}>
                                        {step.title}
                                    </p>
                                </div>
                                {index < steps.length - 1 && (
                                    <div className={`w-16 h-1 mx-4 ${currentStep > step.number ? 'bg-blue-600' : 'bg-gray-200'
                                        }`} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Pet Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Adopting {pet.name}</h3>
                            <img
                                src={pet.image}
                                alt={`${pet.name} - ${pet.breed}`}
                                className="w-full h-48 object-cover rounded-lg mb-4"
                            />
                            <div className="space-y-2 text-sm border  p-2">
                                <p className='font-semibold text-black'><span className="font-semibold text-gray-700">Breed:</span> {pet.breed}</p>
                                <p className="font-semibold text-black"><span className="font-semibold text-gray-700">Age:</span> {pet.age}</p>
                                <p className="font-semibold text-black"><span className="font-semibold text-gray-700">Gender:</span> {pet.gender}</p>
                                <p className="font-semibold text-black"><span className="font-semibold text-gray-700">Size:</span> {pet.size}</p>
                                <p className="font-semibold text-black"><span className="font-semibold text-gray-700">Color:</span> {pet.color}</p>
                                <p className="font-semibold text-black"><span className="font-semibold text-gray-700">Location:</span> {pet.location}</p>
                                <p className="text-lg font-bold text-blue-600">Adoption Fee: ${pet.adoptionFee}</p>
                            </div>
                            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                                <p className="text-sm text-blue-800">
                                    <strong>Contact:</strong> {pet.shelter}<br />
                                    <strong>Email:</strong> {pet.contactInfo}<br />
                                    <strong>Phone:</strong> {pet.phone}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Application Form */}
                    <div className="lg:col-span-2">
                        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
                            {/* Step 1: Personal Information */}
                            {currentStep === 1 && (
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Personal Information</h2>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-3 py-2 text-gray-800 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-3 py-2 text-gray-800 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-3 py-2 text-gray-800 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-3 py-2 text-gray-800 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
                                            <input
                                                type="text"
                                                name="address"
                                                value={formData.address}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-3 py-2 text-gray-800 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                                            <input
                                                type="text"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-3 py-2 text-gray-800 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                                            <input
                                                type="text"
                                                name="state"
                                                value={formData.state}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-3 py-2 text-gray-800 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code *</label>
                                            <input
                                                type="text"
                                                name="zipCode"
                                                value={formData.zipCode}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-3 py-2 text-gray-800 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Home & Environment */}
                            {currentStep === 2 && (
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Home & Environment</h2>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Type of Home *</label>
                                            <select
                                                name="homeType"
                                                value={formData.homeType}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="">Select home type</option>
                                                <option value="house">House</option>
                                                <option value="apartment">Apartment</option>
                                                <option value="condo">Condo</option>
                                                <option value="townhouse">Townhouse</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Do you have a yard?</label>
                                            <div className="flex space-x-4">
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="hasYard"
                                                        value="true"
                                                        checked={formData.hasYard === true}
                                                        onChange={() => setFormData(prev => ({ ...prev, hasYard: true }))}
                                                        className="mr-2"
                                                    />
                                                    Yes
                                                </label>
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="hasYard"
                                                        value="false"
                                                        checked={formData.hasYard === false}
                                                        onChange={() => setFormData(prev => ({ ...prev, hasYard: false }))}
                                                        className="mr-2"
                                                    />
                                                    No
                                                </label>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Do you have other pets?</label>
                                            <div className="flex space-x-4">
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="hasOtherPets"
                                                        value="true"
                                                        checked={formData.hasOtherPets === true}
                                                        onChange={() => setFormData(prev => ({ ...prev, hasOtherPets: true }))}
                                                        className="mr-2"
                                                    />
                                                    Yes
                                                </label>
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="hasOtherPets"
                                                        value="false"
                                                        checked={formData.hasOtherPets === false}
                                                        onChange={() => setFormData(prev => ({ ...prev, hasOtherPets: false }))}
                                                        className="mr-2"
                                                    />
                                                    No
                                                </label>
                                            </div>
                                        </div>
                                        {formData.hasOtherPets && (
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Please describe your other pets</label>
                                                <textarea
                                                    name="otherPetsDetails"
                                                    value={formData.otherPetsDetails}
                                                    onChange={handleInputChange}
                                                    rows={3}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            </div>
                                        )}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Do you have children?</label>
                                            <div className="flex space-x-4">
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="hasChildren"
                                                        value="true"
                                                        checked={formData.hasChildren === true}
                                                        onChange={() => setFormData(prev => ({ ...prev, hasChildren: true }))}
                                                        className="mr-2"
                                                    />
                                                    Yes
                                                </label>
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="hasChildren"
                                                        value="false"
                                                        checked={formData.hasChildren === false}
                                                        onChange={() => setFormData(prev => ({ ...prev, hasChildren: false }))}
                                                        className="mr-2"
                                                    />
                                                    No
                                                </label>
                                            </div>
                                        </div>
                                        {formData.hasChildren && (
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Children&apos;s ages</label>
                                                <input
                                                    type="text"
                                                    name="childrenAges"
                                                    value={formData.childrenAges}
                                                    onChange={handleInputChange}
                                                    placeholder="e.g., 5, 8, 12"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Experience & References */}
                            {currentStep === 3 && (
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Experience & References</h2>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Pet ownership experience *</label>
                                            <select
                                                name="petExperience"
                                                value={formData.petExperience}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="">Select experience level</option>
                                                <option value="none">No experience</option>
                                                <option value="some">Some experience</option>
                                                <option value="experienced">Experienced</option>
                                                <option value="very-experienced">Very experienced</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Current pets (if any)</label>
                                            <textarea
                                                name="currentPets"
                                                value={formData.currentPets}
                                                onChange={handleInputChange}
                                                rows={3}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder="Describe any current pets you have"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Veterinarian reference</label>
                                            <input
                                                type="text"
                                                name="vetReference"
                                                value={formData.vetReference}
                                                onChange={handleInputChange}
                                                placeholder="Veterinarian name and contact information"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Why do you want to adopt this pet? *</label>
                                            <textarea
                                                name="adoptionReason"
                                                value={formData.adoptionReason}
                                                onChange={handleInputChange}
                                                required
                                                rows={4}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder="Tell us why you want to adopt this specific pet"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">How much time can you commit to this pet? *</label>
                                            <select
                                                name="timeCommitment"
                                                value={formData.timeCommitment}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="">Select time commitment</option>
                                                <option value="1-2 hours">1-2 hours per day</option>
                                                <option value="2-4 hours">2-4 hours per day</option>
                                                <option value="4-6 hours">4-6 hours per day</option>
                                                <option value="6+ hours">6+ hours per day</option>
                                            </select>
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Emergency contact name *</label>
                                                <input
                                                    type="text"
                                                    name="emergencyContact"
                                                    value={formData.emergencyContact}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Emergency contact phone *</label>
                                                <input
                                                    type="tel"
                                                    name="emergencyPhone"
                                                    value={formData.emergencyPhone}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Additional information</label>
                                            <textarea
                                                name="additionalInfo"
                                                value={formData.additionalInfo}
                                                onChange={handleInputChange}
                                                rows={3}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder="Any additional information you&apos;d like to share"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 4: Review & Submit */}
                            {currentStep === 4 && (
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Review & Submit</h2>
                                    <div className="space-y-6">
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <h3 className="font-semibold text-gray-800 mb-2">Personal Information</h3>
                                            <p>{formData.firstName} {formData.lastName}</p>
                                            <p>{formData.email} • {formData.phone}</p>
                                            <p>{formData.address}, {formData.city}, {formData.state} {formData.zipCode}</p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <h3 className="font-semibold text-gray-800 mb-2">Home & Environment</h3>
                                            <p>Home type: {formData.homeType}</p>
                                            <p>Has yard: {formData.hasYard ? 'Yes' : 'No'}</p>
                                            <p>Has other pets: {formData.hasOtherPets ? 'Yes' : 'No'}</p>
                                            <p>Has children: {formData.hasChildren ? 'Yes' : 'No'}</p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <h3 className="font-semibold text-gray-800 mb-2">Experience</h3>
                                            <p>Pet experience: {formData.petExperience}</p>
                                            <p>Time commitment: {formData.timeCommitment}</p>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex items-start">
                                                <input
                                                    type="checkbox"
                                                    name="agreeToTerms"
                                                    checked={formData.agreeToTerms}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="mt-1 mr-3"
                                                />
                                                <label className="text-sm text-gray-700">
                                                    I agree to the <a href="#" className="text-blue-600 hover:underline">Terms and Conditions</a> and understand that this is a legal commitment to care for this pet.
                                                </label>
                                            </div>
                                            <div className="flex items-start">
                                                <input
                                                    type="checkbox"
                                                    name="agreeToHomeVisit"
                                                    checked={formData.agreeToHomeVisit}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="mt-1 mr-3"
                                                />
                                                <label className="text-sm text-gray-700">
                                                    I agree to allow a home visit by the shelter staff to ensure the pet will be in a suitable environment.
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Navigation Buttons */}
                            <div className="flex justify-between mt-8">
                                <button
                                    type="button"
                                    onClick={handlePrevious}
                                    disabled={currentStep === 1}
                                    className={`px-6 py-2 rounded-lg font-semibold ${currentStep === 1
                                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                        : 'bg-gray-600 text-white hover:bg-gray-700'
                                        }`}
                                >
                                    Previous
                                </button>
                                {currentStep < 4 ? (
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold"
                                    >
                                        Next
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        disabled={!formData.agreeToTerms || !formData.agreeToHomeVisit}
                                        className={`px-6 py-2 rounded-lg font-semibold ${!formData.agreeToTerms || !formData.agreeToHomeVisit
                                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                            : 'bg-green-600 text-white hover:bg-green-700'
                                            }`}
                                    >
                                        Submit Application
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdoptPage;

