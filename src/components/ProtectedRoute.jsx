import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { currentUser, loading } = useAuth();

    console.log("ProtectedRoute: Checking auth status...");
    console.log("ProtectedRoute: Loading is", loading);
    console.log("ProtectedRoute: CurrentUser is", currentUser);

    // 1. If we are still waiting for Firebase to respond, show a loading indicator.
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-xl font-semibold">Loading...</p>
            </div>
        );
    }

    // 2. Once loading is false, IF there is no user, redirect to the login page.
    if (!currentUser) {
        console.log("ProtectedRoute: No user found, redirecting to /login.");
        return <Navigate to="/login" />;
    }

    // 3. If loading is false AND there is a user, show the requested page.
    console.log("ProtectedRoute: User found, showing protected content.");
    return children;
};

export default ProtectedRoute;