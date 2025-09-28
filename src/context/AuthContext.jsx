import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../firebase'; // Ensure this path is correct
import { onAuthStateChanged } from 'firebase/auth';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true); // Crucial: Start in a loading state

    useEffect(() => {
        console.log("AuthContext: Setting up onAuthStateChanged listener...");
        
        // This Firebase function runs whenever the user's login state changes.
        const unsubscribe = onAuthStateChanged(auth, user => {
            console.log("AuthContext: onAuthStateChanged event fired.");
            if (user) {
                console.log("AuthContext: User is LOGGED IN:", user.uid);
            } else {
                console.log("AuthContext: User is LOGGED OUT.");
            }
            setCurrentUser(user);
            // After we get the status from Firebase, we are no longer loading.
            setLoading(false);
        });

        // This cleans up the listener when the component is no longer on screen
        return unsubscribe;
    }, []);

    const value = {
        currentUser,
        loading // Pass the loading state to other components
    };

    // We only render the rest of the app AFTER the initial loading is complete.
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}