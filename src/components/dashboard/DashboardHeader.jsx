import React from 'react';
import { Link } from 'react-router-dom';

// SVG Icons
const LogoIcon = () => <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const SearchIcon = () => <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const BellIcon = () => <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;

const DashboardHeader = () => {
    return (
        <header className="bg-white shadow-sm sticky top-0 z-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Left Side: Logo and Title */}
                    <div className="flex items-center space-x-4">
                        <Link to="/dashboard" className="flex items-center justify-center bg-gray-800 w-10 h-10 rounded-lg">
                           <LogoIcon />
                        </Link>
                        <h1 className="text-xl font-bold text-gray-800 hidden sm:block">VIT BUZZ</h1>
                    </div>

                    {/* Center: Search Bar */}
                    <div className="flex-1 max-w-lg mx-4">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon />
                            </div>
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full bg-gray-100 rounded-full py-2 pl-10 pr-4 border border-transparent focus:bg-white focus:border-indigo-500 focus:ring-indigo-500 transition"
                            />
                        </div>
                    </div>

                    {/* Right Side: Notifications and Profile */}
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <button className="p-2 rounded-full hover:bg-gray-100 transition">
                                <BellIcon />
                            </button>
                            <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center border-2 border-white">45</span>
                        </div>
                        <button className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden">
                            <img src="https://i.pravatar.cc/40" alt="User profile" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;