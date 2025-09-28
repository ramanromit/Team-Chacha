import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

const Logo = () => (
    <div className="flex items-center space-x-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600"><path d="m12 3-1.41 1.41L16.17 10H4v4h12.17l-5.58 5.59L12 21l8-8-8-8z"/></svg><span className="font-bold text-lg text-gray-800">VIT BUZZ</span></div>
);

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleEmailLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        }
    };
    
    const handleGoogleLogin = async () => {
        setError('');
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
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
                    <h2 className="text-2xl font-bold text-center text-gray-800">Welcome Back!</h2>
                    {error && <p className="bg-red-100 text-red-700 p-3 rounded-md my-4 text-sm">{error}</p>}
                    <form onSubmit={handleEmailLogin} className="space-y-5 mt-6">
                        <div>
                            <label htmlFor="email" className="text-sm font-medium text-gray-700">University Email</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 w-full p-2 border border-gray-300 rounded-md" />
                        </div>
                        <div>
                            <div className="flex justify-between items-center">
                                <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
                                <a href="#" className="text-sm text-indigo-600 hover:underline">Forgot password?</a>
                            </div>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 w-full p-2 border border-gray-300 rounded-md" />
                        </div>
                        <button type="submit" className="w-full bg-gray-800 text-white font-semibold p-3 rounded-md hover:bg-gray-700">Log In</button>
                    </form>
                    <div className="flex items-center my-6"><div className="flex-grow border-t border-gray-300"></div><span className="mx-4 text-xs text-gray-500">OR</span><div className="flex-grow border-t border-gray-300"></div></div>
                    <button onClick={handleGoogleLogin} className="w-full flex items-center justify-center p-2 border border-gray-300 rounded-md hover:bg-gray-100">
                        <img src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png" alt="Google logo" className="h-5 w-auto mr-2"/>
                        <span className="text-sm font-medium text-gray-700">Sign in with Google</span>
                    </button>
                    <p className="text-center text-sm text-gray-600 mt-6">
                        Don't have an account? <Link to="/signup" className="font-medium text-indigo-600 hover:underline">Create one</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;