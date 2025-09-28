import React from 'react';
import { Link } from 'react-router-dom'; // 1. Import Link

const Logo = () => (
  <div className="flex items-center space-x-2">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600">
        <path d="m12 3-1.41 1.41L16.17 10H4v4h12.17l-5.58 5.59L12 21l8-8-8-8z"/>
    </svg>
    <span className="font-bold text-lg text-gray-800">VIT BUZZ</span>
  </div>
);

const Header = () => {
  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md z-10 border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* 2. Use Link for navigation */}
          <Link to="/">
            <Logo />
          </Link>
          <nav className="flex items-center space-x-4">
            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
              Login
            </Link>
            <Link to="/signup" className="px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-md hover:bg-gray-700 transition-colors shadow-sm">
              Get Started
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;