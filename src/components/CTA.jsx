import React from 'react';
import { Link } from 'react-router-dom'; // Import Link

const CTA = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900">
          Ready to join your campus community?
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Connect with thousands of students, share your experiences, and make the most of your college years.
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          {/* Use Link component for navigation */}
          <Link to="/signup" className="px-8 py-3 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-md">
            Create Account
          </Link>
          <Link to="/login" className="px-8 py-3 font-semibold text-gray-700 bg-white rounded-lg border border-gray-300 hover:bg-gray-100 transition-all duration-300 shadow-sm">
            Log in Instead
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;