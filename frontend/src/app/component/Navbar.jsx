'use client';

import { useState } from 'react';
import Link from 'next/link';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                            <svg
                                className="w-6 h-6 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                />
                            </svg>
                        </div>
                        <span className="text-xl font-bold text-gray-800">PetAdopt</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                            Home
                        </Link>
                        <Link href="/pets" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                            Browse Pets
                        </Link>
                        <Link href="/success-stories" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                            Success Stories
                        </Link>
                        <Link href="/resources" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                            Resources
                        </Link>
                        <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                            About
                        </Link>
                        <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                            Contact
                        </Link>
                    </nav>

                    {/* Desktop CTA Button */}
                    <div className="hidden md:flex items-center space-x-4">
                        <Link
                            href="/profile"
                            className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
                        >
                            Profile
                        </Link>
                        <Link
                            href="/adopt"
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                        >
                            Adopt Now
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="text-gray-600 hover:text-blue-600 focus:outline-none focus:text-blue-600"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
                            <Link
                                href="/"
                                className="block px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Home
                            </Link>
                            <Link
                                href="/pets"
                                className="block px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Browse Pets
                            </Link>
                            <Link
                                href="/success-stories"
                                className="block px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Success Stories
                            </Link>
                            <Link
                                href="/resources"
                                className="block px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Resources
                            </Link>
                            <Link
                                href="/about"
                                className="block px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                About
                            </Link>
                            <Link
                                href="/contact"
                                className="block px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Contact
                            </Link>
                            <Link
                                href="/profile"
                                className="block px-3 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Profile
                            </Link>
                            <Link
                                href="/adopt"
                                className="block px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Adopt Now
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Navbar;
