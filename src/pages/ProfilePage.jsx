import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { db, auth } from '../firebase.js';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';

// This is a local header component just for this page
const DashboardHeader = () => {
    const navigate = useNavigate();
    const handleSignOut = () => {
        auth.signOut();
        navigate('/login');
    };
    return (
        <header className="bg-white shadow-sm sticky top-0 z-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/dashboard" className="text-xl font-bold text-gray-800">VIT BUZZ</Link>
                    <button onClick={handleSignOut} className="px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-md hover:bg-gray-700">Sign Out</button>
                </div>
            </div>
        </header>
    );
};

// This is the main component for the page
const ProfilePage = () => {
    const { currentUser } = useAuth();
    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState('');
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (currentUser) {
            const fetchUserData = async () => {
                const userDocRef = doc(db, 'users', currentUser.uid);
                const userDocSnap = await getDoc(userDocRef);
                if (userDocSnap.exists()) {
                    const data = userDocSnap.data();
                    setFullName(data.fullName || '');
                    setUsername(data.username || '');
                }
                setLoading(false);
            };
            fetchUserData();
        }
    }, [currentUser]);

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setMessage('');
        if (!fullName || !username) {
            return setMessage("Full name and username cannot be empty.");
        }
        try {
            const userDocRef = doc(db, 'users', currentUser.uid);
            await updateDoc(userDocRef, {
                fullName: fullName,
                username: username,
            });
            await updateProfile(auth.currentUser, {
                displayName: fullName,
            });
            setMessage("Profile updated successfully!");
        } catch (error) {
            setMessage("Failed to update profile.");
        }
    };
    
    if (loading) {
        return <div className="min-h-screen flex items-center justify-center"><p>Loading profile...</p></div>;
    }

    return (
        <div className="bg-gray-100 min-h-screen">
            <DashboardHeader />
            <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow">
                    <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Profile</h1>
                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700">Email Address</label>
                            <input type="email" value={currentUser.email} disabled className="mt-1 w-full p-2 bg-gray-100 border border-gray-300 rounded-md cursor-not-allowed" />
                        </div>
                        <div>
                            <label htmlFor="fullName" className="text-sm font-medium text-gray-700">Full Name</label>
                            <input id="fullName" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1 w-full p-2 border border-gray-300 rounded-md" />
                        </div>
                        <div>
                            <label htmlFor="username" className="text-sm font-medium text-gray-700">Username</label>
                            <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1 w-full p-2 border border-gray-300 rounded-md" />
                        </div>
                        <button type="submit" className="w-full bg-indigo-600 text-white font-semibold p-3 rounded-md hover:bg-indigo-700">
                            Update Profile
                        </button>
                        {message && <p className="text-center text-sm text-green-600 mt-4">{message}</p>}
                    </form>
                </div>
            </div>
        </div>
    );
};

// This is the crucial line that makes the component importable.
// The error means this line was likely missing or incorrect.
export default ProfilePage;