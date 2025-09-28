import React from 'react';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import Sidebar from '../components/dashboard/Sidebar';
import Feed from '../components/dashboard/Feed';

const DashboardPage = () => {
  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <DashboardHeader />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="hidden lg:block lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Feed */}
          <div className="col-span-12 lg:col-span-9">
            <Feed />
          </div>

        </div>
      </div>
    </div>
  );
};

export default DashboardPage;