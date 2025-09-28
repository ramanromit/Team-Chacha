import React from 'react';

const Logo = () => (
    <div className="flex items-center space-x-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600">
          <path d="m12 3-1.41 1.41L16.17 10H4v4h12.17l-5.58 5.59L12 21l8-8-8-8z"/>
      </svg>
      <span className="font-bold text-lg text-gray-800">VIT BUZZ</span>
    </div>
);

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between py-6">
          <Logo />
          <p className="mt-4 sm:mt-0 text-sm text-gray-500">
            © 2025 VIT BUZZ. Built for students, by students.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;