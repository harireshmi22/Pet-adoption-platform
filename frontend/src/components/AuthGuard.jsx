'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import apiService from '@/services/api';

export default function AuthGuard({ children }) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        let mounted = true;

        const checkAuth = async () => {
            try {
                // First check if we have a token
                const token = localStorage.getItem('token');
                if (!token) {
                    if (mounted) {
                        localStorage.clear(); // Clear all auth data
                        router.push('/login');
                    }
                    return;
                }

                // Try to get user data to verify token
                const response = await apiService.getCurrentUser();

                if (mounted) {
                    if (response && response.user) {
                        // Update local storage with fresh user data
                        localStorage.setItem('user', JSON.stringify(response.user));
                        localStorage.setItem('isLoggedIn', 'true');
                        setIsAuthenticated(true);
                    } else {
                        // No user data returned, clear auth and redirect
                        localStorage.clear();
                        router.push('/login');
                    }
                    setIsLoading(false);
                }
            } catch (error) {
                console.error('Auth check failed:', error);
                if (mounted) {
                    // Clear all auth data on error
                    localStorage.clear();
                    router.push('/login');
                }
            }
        };

        checkAuth();

        return () => {
            mounted = false;
        };
    }, [router]);

    // Show loading spinner while checking auth
    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    // Only render children if authenticated
    return isAuthenticated ? children : null;
}