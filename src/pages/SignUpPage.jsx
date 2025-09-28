import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase'; // Make sure you have this file from our initial setup
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';

const Logo = () => (
    <div className="flex items-center space-x-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600"><path d="m12 3-1.41 1.41L16.17 10H4v4h12.17l-5.58 5.59L12 21l8-8-8-8z"/></svg>
      <span className="font-bold text-lg text-gray-800">VIT BUZZ</span>
    </div>
);

const SignUpPage = () => {
    const navigate = useNavigate();
    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleEmailSignUp = async (e) => {
        e.preventDefault();
        setError('');
        if (password !== confirmPassword) {
            return setError("Passwords do not match!");
        }
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            // Now, store additional user info in Firestore
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                fullName,
                username,
                email,
            });
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        }
    };

    const handleGoogleSignUp = async () => {
        setError('');
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
             await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                fullName: user.displayName,
                email: user.email,
            }, { merge: true }); // Use merge to not overwrite existing data
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        }
    };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
       <header className="sticky top-0 bg-white/80 backdrop-blur-md z-10 border-b border-gray-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/"><Logo /></Link>
                </div>
            </div>
        </header>
        <div className="flex-grow flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200 w-full max-w-md">
                <h2 className="text-2xl font-bold text-center text-gray-800">Create an Account</h2>
                {error && <p className="bg-red-100 text-red-700 p-3 rounded-md my-4 text-sm">{error}</p>}
                <form onSubmit={handleEmailSignUp} className="space-y-4 mt-6">
                    <div>
                        <label htmlFor="fullName" className="text-sm font-medium text-gray-700">Full Name</label>
                        <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required className="mt-1 w-full p-2 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                        <label htmlFor="username" className="text-sm font-medium text-gray-700">Username</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required className="mt-1 w-full p-2 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                        <label htmlFor="email" className="text-sm font-medium text-gray-700">University Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 w-full p-2 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                        <label htmlFor="password"className="text-sm font-medium text-gray-700">Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 w-full p-2 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                        <label htmlFor="confirmPassword"className="text-sm font-medium text-gray-700">Confirm Password</label>
                        <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="mt-1 w-full p-2 border border-gray-300 rounded-md" />
                    </div>
                    <button type="submit" className="w-full bg-gray-800 text-white font-semibold p-3 rounded-md hover:bg-gray-700">Create Account</button>
                </form>
                <div className="flex items-center my-6"><div className="flex-grow border-t border-gray-300"></div><span className="mx-4 text-xs text-gray-500">OR</span><div className="flex-grow border-t border-gray-300"></div></div>
                <button onClick={handleGoogleSignUp} className="w-full flex items-center justify-center p-2 border border-gray-300 rounded-md hover:bg-gray-100">
                    <img src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png" alt="Google logo" className="h-5 w-auto mr-2"/>
                    <span className="text-sm font-medium text-gray-700">Sign up with Google</span>
                </button>
                <p className="text-center text-sm text-gray-600 mt-6">
                    Already have an account? <Link to="/login" className="font-medium text-indigo-600 hover:underline">Log In</Link>
                </p>
            </div>
        </div>
    </div>
  );
};

export default SignUpPage;