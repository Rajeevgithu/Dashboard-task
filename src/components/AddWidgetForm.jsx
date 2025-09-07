import React, { useState, useContext } from "react";
import { DashboardContext } from "../context/DashboardContext";

const AddWidgetForm = ({ categoryId, setShowForm }) => {
  const { addWidget } = useContext(DashboardContext);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [widgetType, setWidgetType] = useState("text");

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
    setShowForm(false);
  };

  return (
    <div className="mt-4 p-4 bg-white rounded-lg shadow-sm border">
      <h3 className="text-lg font-medium mb-3">Add Custom Widget</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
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

        <div className="flex space-x-2">
          <button 
            type="submit" 
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Add Widget
          </button>
          <button 
            type="button"
            onClick={() => setShowForm(false)}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddWidgetForm;
