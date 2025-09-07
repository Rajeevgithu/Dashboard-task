import React, { useState, useContext } from "react";
import Widget from "./Widget";
import AddWidgetFormModal from "./AddWidgetFormModal";
import { DashboardContext } from "../context/DashboardContext";

const Category = ({ category }) => {
  const { searchQuery } = useContext(DashboardContext);
  const [showForm, setShowForm] = useState(false);

  const filteredWidgets = category.widgets.filter(widget =>
    widget.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    widget.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-3">{category.id === 'csmp-executive' ? 'CNAAP Dashboard' : category.name}</h2>
        {category.id === 'csmp-executive' && (
          <p className="text-sm font-bold text-gray-900 pl-2.5">CSPM Executive Dashboard</p>
        )}
      </div>
      
      <div className={`grid gap-4 ${
        category.id === 'registry-scan' 
          ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
          : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      }`}>
        {filteredWidgets.map(widget => (
          <Widget key={widget.id} categoryId={category.id} widget={widget} />
        ))}
        
        {/* Add Widget Card */}
        <div 
          className="p-6 bg-white rounded-md border-2 border-dashed border-gray-200 flex items-center justify-center min-h-[100px] hover:border-blue-300 transition-colors cursor-pointer"
          onClick={() => setShowForm(true)}
        >
          <div className="flex items-center space-x-2 border border-gray-300 rounded-lg px-4 py-2 bg-gray-50">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span className="text-sm font-medium text-gray-600">Add Widget</span>
          </div>
        </div>
      </div>

      <AddWidgetFormModal 
        isOpen={showForm} 
        onClose={() => setShowForm(false)} 
        categoryId={category.id} 
      />
    </div>
  );
};

export default Category;
