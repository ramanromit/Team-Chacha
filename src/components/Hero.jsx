import React from 'react';
import { Link } from 'react-router-dom'; // Import Link

// ... (UsersIcon and PostsIcon components remain the same)
const UsersIcon=()=><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;const PostsIcon=()=><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>;

const Hero = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text Content */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Your Campus <br />
            <span className="text-indigo-600">Community Hub</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Connect with fellow students, share knowledge, discover events, and build meaningful relationships throughout your college journey.
          </p>
          <div className="mt-8 flex justify-center md:justify-start space-x-4">
            {/* Use Link component for navigation */}
            <Link to="/signup" className="px-8 py-3 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-md">
              Join your community
            </Link>
            <Link to="/login" className="px-8 py-3 font-semibold text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-100 transition-all duration-300 shadow-sm">
              Sign in
            </Link>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="relative mt-12 md:mt-0">
            <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1470&auto=format&fit=crop" 
                alt="Students collaborating" 
                className="rounded-xl shadow-2xl w-full"
            />
            <div className="absolute -bottom-4 -left-4 flex items-center space-x-2 bg-white p-3 rounded-full shadow-lg border border-gray-200">
                <PostsIcon />
                <span className="text-sm font-medium text-gray-700">posts</span>
            </div>
            <div className="absolute -top-4 -right-4 flex items-center space-x-2 bg-white p-3 rounded-full shadow-lg border border-gray-200">
                 <UsersIcon />
                <span className="text-sm font-medium text-gray-700">+ communities</span>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;