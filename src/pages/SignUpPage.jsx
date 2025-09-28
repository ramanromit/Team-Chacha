import React from 'react';
import { Link } from 'react-router-dom'; // Import Link

// ... (Logo component remains the same)
const Logo=()=><div className="flex items-center space-x-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600"><path d="m12 3-1.41 1.41L16.17 10H4v4h12.17l-5.58 5.59L12 21l8-8-8-8z"/></svg><span className="font-bold text-lg text-gray-800">VIT BUZZ</span></div>;

const SignUpPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
       <header className="sticky top-0 bg-white/80 backdrop-blur-md z-10 border-b border-gray-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/">
                        <Logo />
                    </Link>
                </div>
            </div>
        </header>

      <div className="flex-grow flex items-center justify-center">
        <div className="container mx-auto p-4 flex justify-center">
            <div className="grid md:grid-cols-2 items-center gap-16 max-w-6xl w-full">
                {/* Left side: University Logo */}
                <div className="hidden md:flex justify-center">
                    <img 
                        src="https://vit.ac.in/sites/default/files/VIT-Vellore-logo-name-in-black.png" 
                        alt="VIT University Logo" 
                        className="max-w-xs w-full h-auto"
                    />
                </div>

                {/* Right side: Sign-up Form */}
                <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200 w-full">
                    <h2 className="text-2xl font-bold text-center text-gray-800">Welcome to VIT BUZZ</h2>
                    <p className="text-center text-gray-500 mb-6">create a new account to get started.</p>
                    
                    <form className="space-y-4">
                        {/* ... form inputs remain the same */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label htmlFor="fullName" className="text-sm font-medium text-gray-700">full name</label><input type="text" id="fullName" className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" /></div><div><label htmlFor="username" className="text-sm font-medium text-gray-700">username</label><input type="text" id="username" className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" /></div></div><div><label htmlFor="email" className="text-sm font-medium text-gray-700">university e mail</label><input type="email" id="email" className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" /></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label htmlFor="password"className="text-sm font-medium text-gray-700">password</label><input type="password" id="password" className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" /></div><div><label htmlFor="confirmPassword"className="text-sm font-medium text-gray-700">confirm password</label><input type="password" id="confirmPassword" className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" /></div></div>
                        
                        <button type="submit" className="w-full bg-gray-800 text-white font-semibold p-3 rounded-md hover:bg-gray-700 transition-colors">
                            create your account
                        </button>
                    </form>

                    <div className="flex items-center my-6">
                        <div className="flex-grow border-t border-gray-300"></div>
                        <span className="mx-4 text-xs text-gray-500">or continue with</span>
                        <div className="flex-grow border-t border-gray-300"></div>
                    </div>
                    
                    <button className="w-full flex items-center justify-center p-2 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors">
                        <img src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png" alt="Google logo" className="h-5 w-auto mr-2"/>
                        <span className="text-sm font-medium text-gray-700">Sign up with Google</span>
                    </button>

                    <p className="text-center text-sm text-gray-600 mt-6">
                        already have an account? <Link to="/login" className="font-medium text-indigo-600 hover:underline">log in</Link>
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;