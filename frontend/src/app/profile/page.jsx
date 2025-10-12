'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthGuard from '@/components/AuthGuard';
import apiService from '@/services/api';

const ProfilePage = () => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        preferences: {
            petType: 'any',
            ageRange: 'any',
            size: 'any',
            gender: 'any',
            goodWithKids: true,
            goodWithCats: true,
            goodWithDogs: true,
            energyLevel: 'any'
        }
    });
    const [adoptionHistory, setAdoptionHistory] = useState([]);
    const [favoritePets, setFavoritePets] = useState([]);

    // Check for user authentication
    useEffect(() => {
        if (!user && !isLoading) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    // Load user data
    useEffect(() => {
        const loadUserData = async () => {
            try {
                setIsLoading(true);
                // First check if we have a token
                const token = localStorage.getItem('token');
                if (!token) {
                    router.push('/login');
                    return;
                }

                // Try to get fresh data from API
                const response = await apiService.getCurrentUser();
                const userData = response?.user;

                if (!userData) {
                    throw new Error('No user data received');
                }

                // Update state with user data
                setUser(userData);

                // Update form data
                setFormData(prevData => ({
                    ...prevData,
                    firstName: userData.firstName || '',
                    lastName: userData.lastName || '',
                    email: userData.email || '',
                    phone: userData.phone || '',
                    address: userData.address?.street || '',
                    city: userData.address?.city || '',
                    state: userData.address?.state || '',
                    zipCode: userData.address?.zipCode || '',
                    preferences: {
                        ...prevData.preferences,
                        ...userData.preferences
                    }
                }));

                // Mock data setup
                setAdoptionHistory([
                    {
                        id: 1,
                        petName: 'Buddy',
                        petBreed: 'Golden Retriever',
                        adoptionDate: '2024-01-15',
                        status: 'Completed',
                        image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=100&h=100&fit=crop&crop=face'
                    },
                    {
                        id: 2,
                        petName: 'Luna',
                        petBreed: 'Siamese Cat',
                        adoptionDate: '2023-11-20',
                        status: 'Completed',
                        image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=100&h=100&fit=crop&crop=face'
                    }
                ]);

                setFavoritePets([
                    {
                        id: 3,
                        name: 'Max',
                        breed: 'German Shepherd',
                        age: '4 years',
                        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=100&h=100&fit=crop&crop=face',
                        location: 'Chicago, IL'
                    },
                    {
                        id: 4,
                        name: 'Whiskers',
                        breed: 'Persian',
                        age: '3 years',
                        image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=100&h=100&fit=crop&crop=face',
                        location: 'Miami, FL'
                    }
                ]);
            } catch (error) {
                console.error('Failed to load user data:', error);
                router.push('/login');
            } finally {
                setIsLoading(false);
            }
        };

        loadUserData();
    }, [router]);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (name.startsWith('preferences.')) {
            const prefKey = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                preferences: {
                    ...prev.preferences,
                    [prefKey]: type === 'checkbox' ? checked : value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            }));
        }
    };

    const handleSave = () => {
        // Update user data in localStorage
        const updatedUser = {
            ...user,
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
            address: {
                street: formData.address,
                city: formData.city,
                state: formData.state,
                zipCode: formData.zipCode
            },
            preferences: formData.preferences
        };

        localStorage.setItem('user', JSON.stringify(updatedUser));
        setUser(updatedUser);
        setIsEditing(false);
        alert('Profile updated successfully!');
    };

    const handleLogout = () => {
        localStorage.clear();
        router.push('/login');
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    // If still loading, show loading spinner
    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    // If no user, show nothing (useEffect will handle redirect)
    if (!user) {
        return null;
    }

    return (
        <AuthGuard>
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white shadow-sm">
                    <div className="container mx-auto px-4 py-6">
                        <div className="flex items-center justify-between">
                            <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
                            <div className="flex space-x-4">
                                <button
                                    onClick={() => setIsEditing(!isEditing)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                                >
                                    {isEditing ? 'Cancel' : 'Edit Profile'}
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200"
                                >
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-8 max-w-6xl">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Profile Information */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Personal Information */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6">Personal Information</h2>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                                        <input
                                            type="text"
                                            name="state"
                                            value={formData.state}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                                        <input
                                            type="text"
                                            name="zipCode"
                                            value={formData.zipCode}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        />
                                    </div>
                                </div>
                                {isEditing && (
                                    <div className="mt-6 flex justify-end">
                                        <button
                                            onClick={handleSave}
                                            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200"
                                        >
                                            Save Changes
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Pet Preferences */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6">Pet Preferences</h2>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Pet Type</label>
                                        <select
                                            name="preferences.petType"
                                            value={formData.preferences.petType}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        >
                                            <option value="any" className='text-black'>Any</option>
                                            <option value="dog" className='text-black'>Dogs Only</option>
                                            <option value="cat" className='text-black'>Cats Only</option>
                                            <option value="both" className='text-black'>Dogs & Cats</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Age Range</label>
                                        <select
                                            name="preferences.ageRange"
                                            value={formData.preferences.ageRange}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        >
                                            <option value="any" className='text-black'>Any Age</option>
                                            <option value="puppy" className='text-black'>Puppy/Kitten (0-1 year)</option>
                                            <option value="young" className='text-black'>Young (1-3 years)</option>
                                            <option value="adult" className='text-black'>Adult (3-7 years)</option>
                                            <option value="senior" className='text-black'>Senior (7+ years)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                                        <select
                                            name="preferences.size"
                                            value={formData.preferences.size}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        >
                                            <option value="any" className='text-black'>Any Size</option>
                                            <option value="small" className='text-black'>Small</option>
                                            <option value="medium" className='text-black'>Medium</option>
                                            <option value="large" className='text-black'>Large</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Energy Level</label>
                                        <select
                                            name="preferences.energyLevel"
                                            value={formData.preferences.energyLevel}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className={`w-full px-3 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'}`}
                                        >
                                            <option value="any" className='text-black'>Any Level</option>
                                            <option value="low" className='text-black'>Low</option>
                                            <option value="medium" className='text-black'>Medium</option>
                                            <option value="high" className='text-black'>High</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <h3 className="text-lg font-medium text-gray-800 mb-3">Compatibility</h3>
                                    <div className="grid md:grid-cols-3 gap-4">
                                        <label className="flex items-center text-black">
                                            <input
                                                type="checkbox"
                                                name="preferences.goodWithKids"
                                                checked={formData.preferences.goodWithKids}
                                                onChange={handleInputChange}
                                                disabled={!isEditing}
                                                className="mr-2"
                                            />
                                            Good with Kids
                                        </label>
                                        <label className="flex items-center text-black">
                                            <input
                                                type="checkbox"
                                                name="preferences.goodWithCats"
                                                checked={formData.preferences.goodWithCats}
                                                onChange={handleInputChange}
                                                disabled={!isEditing}
                                                className="mr-2"
                                            />
                                            Good with Cats
                                        </label>
                                        <label className="flex items-center text-black">
                                            <input
                                                type="checkbox"
                                                name="preferences.goodWithDogs"
                                                checked={formData.preferences.goodWithDogs}
                                                onChange={handleInputChange}
                                                disabled={!isEditing}
                                                className="mr-2"
                                            />
                                            Good with Dogs
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Adoption History */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-lg font-semibold text-gray-800 mb-4">Adoption History</h3>
                                <div className="space-y-3">
                                    {adoptionHistory.map((adoption) => (
                                        <div key={adoption.id} className="flex items-center space-x-3">
                                            <img
                                                src={adoption.image}
                                                alt={adoption.petName}
                                                className="w-12 h-12 rounded-full object-cover"
                                            />
                                            <div className="flex-1">
                                                <p className="font-medium text-gray-800">{adoption.petName}</p>
                                                <p className="text-sm text-gray-600">{adoption.petBreed}</p>
                                                <p className="text-xs text-gray-500">{adoption.adoptionDate}</p>
                                            </div>
                                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                                                {adoption.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Favorite Pets */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-lg font-semibold text-gray-800 mb-4">Favorite Pets</h3>
                                <div className="space-y-3">
                                    {favoritePets.map((pet) => (
                                        <div key={pet.id} className="flex items-center space-x-3">
                                            <img
                                                src={pet.image}
                                                alt={pet.name}
                                                className="w-12 h-12 rounded-full object-cover"
                                            />
                                            <div className="flex-1">
                                                <p className="font-medium text-gray-800">{pet.name}</p>
                                                <p className="text-sm text-gray-600">{pet.breed} • {pet.age}</p>
                                                <p className="text-xs text-gray-500">{pet.location}</p>
                                            </div>
                                            <Link
                                                href={`/pets/${pet.id}`}
                                                className="text-blue-600 hover:text-blue-800 text-sm"
                                            >
                                                View
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Stats</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Pets Adopted:</span>
                                        <span className="font-semibold text-black">{adoptionHistory.length}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Favorites:</span>
                                        <span className="font-semibold text-black">{favoritePets.length}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Member Since:</span>
                                        <span className="font-semibold text-black">Jan 2024</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthGuard>
    );
};

export default ProfilePage;