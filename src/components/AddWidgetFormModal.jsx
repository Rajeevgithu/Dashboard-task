import React, { useState, useContext } from "react";
import { DashboardContext } from "../context/DashboardContext";

const AddWidgetFormModal = ({ isOpen, onClose, categoryId }) => {
  const { addWidget } = useContext(DashboardContext);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [widgetType, setWidgetType] = useState("text");
  const [isAnimating, setIsAnimating] = useState(false);

  // Handle animation when modal opens/closes
  React.useEffect(() => {
    if (isOpen) {
      // Small delay to ensure smooth animation
      const timer = setTimeout(() => setIsAnimating(true), 10);
      return () => clearTimeout(timer);
    } else {
      setIsAnimating(false);
    }
  }, [isOpen]);

  const generateSampleData = (type) => {
    switch (type) {
      case 'donut-chart':
        return {
          total: Math.floor(Math.random() * 1000) + 100,
          segments: [
            { label: "Active", value: Math.floor(Math.random() * 500) + 50, color: "#059669" },
            { label: "Inactive", value: Math.floor(Math.random() * 300) + 20, color: "#DC2626" },
            { label: "Pending", value: Math.floor(Math.random() * 200) + 10, color: "#D97706" }
          ]
        };
      case 'horizontal-bar':
        return {
          total: Math.floor(Math.random() * 1000) + 100,
          segments: [
            { label: "High", value: Math.floor(Math.random() * 200) + 20, color: "#DC2626" },
            { label: "Medium", value: Math.floor(Math.random() * 300) + 30, color: "#D97706" },
            { label: "Low", value: Math.floor(Math.random() * 500) + 50, color: "#CA8A04" }
          ]
        };
      case 'placeholder':
        return {
          message: "No Graph data available!",
          icon: "chart"
        };
      default:
        return {};
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newWidget = { 
      id: Date.now().toString(), 
      name, 
      text,
      type: widgetType,
      data: generateSampleData(widgetType)
    };
    addWidget(categoryId, newWidget);
    setName("");
    setText("");
    setWidgetType("text");
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen && !isAnimating) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <div className={`absolute right-0 top-0 h-full w-96 bg-white shadow-xl transform transition-transform duration-300 ease-in-out pointer-events-auto ${
        isAnimating ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Add Custom Widget</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Widget Name
              </label>
              <input
                type="text"
                placeholder="Enter widget name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Widget Text
              </label>
              <input
                type="text"
                placeholder="Enter widget description"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Widget Type
              </label>
              <select
                value={widgetType}
                onChange={(e) => setWidgetType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="text">Text Widget</option>
                <option value="donut-chart">Donut Chart</option>
                <option value="horizontal-bar">Horizontal Bar</option>
                <option value="placeholder">Placeholder</option>
              </select>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-4 border-t border-gray-200 bg-white">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
          >
            Add Widget
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetFormModal;
