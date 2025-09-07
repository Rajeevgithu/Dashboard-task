import React, { useState, useContext } from "react";
import { DashboardContext } from "../context/DashboardContext";

const AddWidgetModal = ({ isOpen, onClose }) => {
  const { categories, addWidget } = useContext(DashboardContext);
  const [activeTab, setActiveTab] = useState("csmp-executive");
  const [selectedWidgets, setSelectedWidgets] = useState({});
  const [widgetName, setWidgetName] = useState("");
  const [widgetText, setWidgetText] = useState("");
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

  const availableWidgets = {
    "csmp-executive": [
      { id: "cloud-accounts", name: "Cloud Accounts", type: "donut-chart" },
      { id: "cloud-account-risk", name: "Cloud Account Risk Assessment", type: "donut-chart" }
    ],
    "cwpp-dashboard": [
      { id: "cloud-accounts", name: "Cloud Accounts", type: "donut-chart" },
      { id: "cloud-account-risk", name: "Cloud Account Risk Assessment", type: "donut-chart" }
    ],
    "registry-scan": [
      { id: "cloud-accounts", name: "Cloud Accounts", type: "donut-chart" },
      { id: "cloud-account-risk", name: "Cloud Account Risk Assessment", type: "donut-chart" }
    ],
    "ticket": [
      { id: "cloud-accounts", name: "Cloud Accounts", type: "donut-chart" },
      { id: "cloud-account-risk", name: "Cloud Account Risk Assessment", type: "donut-chart" }
    ]
  };

  const handleWidgetToggle = (widgetId) => {
    setSelectedWidgets(prev => ({
      ...prev,
      [widgetId]: !prev[widgetId]
    }));
  };

  const handleConfirm = () => {
    const selectedWidgetIds = Object.keys(selectedWidgets).filter(id => selectedWidgets[id]);
    
    if (selectedWidgetIds.length === 0) {
      alert("Please select at least one widget to add.");
      return;
    }

    selectedWidgetIds.forEach(widgetId => {
      const widgetTemplate = availableWidgets[activeTab].find(w => w.id === widgetId);
      if (widgetTemplate) {
        const newWidget = {
          id: `${widgetId}-${Date.now()}`,
          name: widgetName || widgetTemplate.name,
          text: widgetText || `Custom ${widgetTemplate.name} widget`,
          type: widgetTemplate.type,
          data: generateSampleData(widgetTemplate.type)
        };
        addWidget(activeTab, newWidget);
      }
    });

    // Reset form
    setSelectedWidgets({});
    setWidgetName("");
    setWidgetText("");
    onClose();
  };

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

  if (!isOpen && !isAnimating) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <div className={`absolute right-0 top-0 h-full w-[700px] bg-white shadow-xl transform transition-transform duration-300 ease-in-out pointer-events-auto ${
        isAnimating ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-2 bg-blue-900">
          <h2 className="text-lg font-semibold text-white">Add Widget</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-sm text-gray-600 mb-4">
            Personalise your dashboard by adding the following widget
          </p>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-4">
            {Object.keys(availableWidgets).map(tabId => (
              <button
                key={tabId}
                onClick={() => setActiveTab(tabId)}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tabId
                    ? 'border-blue-900 text-blue-900 font-semibold'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tabId === 'csmp-executive' ? 'CSPM' : 
                 tabId === 'cwpp-dashboard' ? 'CWPP' :
                 tabId === 'registry-scan' ? 'Image' : 'Ticket'}
              </button>
            ))}
          </div>

          {/* Widget List */}
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {availableWidgets[activeTab].map(widget => (
              <label
                key={widget.id}
                className="flex items-center space-x-2 p-2 hover:bg-gray-100 cursor-pointer border border-gray-400 rounded-md"
              >
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={selectedWidgets[widget.id] || false}
                    onChange={() => handleWidgetToggle(widget.id)}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 border-2 rounded transition-all duration-200 ${
                    selectedWidgets[widget.id] 
                      ? 'bg-blue-900 border-blue-900' 
                      : 'bg-white border-gray-900 hover:border-blue-700'
                  }`}>
                    {selectedWidgets[widget.id] && (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-800">{widget.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 right-0 flex space-x-3 p-4 border-t border-gray-200 bg-white">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-900 border border-transparent rounded-md hover:bg-blue-700"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;
