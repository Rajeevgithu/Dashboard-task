import React, { useContext, useState } from "react";
import { DashboardContext } from "../context/DashboardContext";
import Category from "./Category";
import AddWidgetModal from "./AddWidgetModal";

const Dashboard = () => {
  const { categories, searchQuery, setSearchQuery } = useContext(DashboardContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [timeFilter, setTimeFilter] = useState("Last 2 days");
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [showTimeFilter, setShowTimeFilter] = useState(false);

  // Refresh functionality
  const handleRefresh = () => {
    // Simulate refresh by reloading the page or refreshing data
    window.location.reload();
  };

  // Time filter options
  const timeFilterOptions = [
    "Last 2 days",
    "Last 7 days", 
    "Last 30 days",
    "Last 3 months",
    "Last year"
  ];

  // More options functionality
  const handleMoreOptions = () => {
    setShowMoreOptions(!showMoreOptions);
  };

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if ((showMoreOptions || showTimeFilter) && !event.target.closest('.relative')) {
        setShowMoreOptions(false);
        setShowTimeFilter(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMoreOptions, showTimeFilter]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-2">
          {/* Top Row - Breadcrumb and Right Icons */}
          <div className="flex items-center justify-between mb-2">
            {/* Breadcrumb */}
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <span>Home</span>
              <span>&gt;</span>
              <span className="text-gray-900 font-medium">Dashboard V2</span>
            </div>

            {/* Center Search Bar */}
            <div className="flex-1 flex justify-center">
              <div className="relative w-96">
                <input
                  type="text"
                  placeholder="Q Search anything..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              {/* Notification Bell */}
              <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                <img 
                  src="/src/assets/ringing.png" 
                  alt="Notifications" 
                  className="w-5 h-5"
                />
                {/* Notification Badge */}
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
              </button>

              {/* User Profile */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">JD</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-gray-900">John Doe</span>
                  <span className="text-xs text-gray-500">Administrator</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-6">
        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-3 mb-6">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 px-3 py-1.5 bg-white text-gray-600 text-sm border border-gray-300 rounded-md hover:bg-gray-500 transition-colors"
          >
            <span>Add Widget</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
          
          <button 
            onClick={handleRefresh}
            className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors"
            title="Refresh Dashboard"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>

          <div className="relative">
            <button 
              onClick={handleMoreOptions}
              className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors"
              title="More Options"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>

            {/* More Options Dropdown */}
            {showMoreOptions && (
              <div className="absolute right-0 top-8 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <div className="py-1">
                  <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Export Data
                  </button>
                  <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Settings
                  </button>
                  <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Help & Support
                  </button>
                  <hr className="my-1" />
                  <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button 
              onClick={() => {
                setShowTimeFilter(!showTimeFilter);
                setShowMoreOptions(false);
              }}
              className="flex items-center space-x-2 px-3 py-1.5 text-sm font-semibold border-2 border-blue-800 text-blue-800 rounded-md hover:bg-blue-50 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="w-px h-4 bg-blue-800"></div>
              <span>{timeFilter}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Time Filter Dropdown */}
            {showTimeFilter && (
              <div className="absolute right-0 top-8 w-32 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <div className="py-1">
                  {timeFilterOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setTimeFilter(option);
                        setShowTimeFilter(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                        timeFilter === option ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
      {categories.map(cat => (
        <Category key={cat.id} category={cat} />
      ))}
        </div>
      </div>

      {/* Add Widget Modal */}
      <AddWidgetModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Dashboard;
