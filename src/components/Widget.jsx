import React, { useContext } from "react";
import { DashboardContext } from "../context/DashboardContext";
import DoughnutChart from "./DoughnutChart";
import LargeDoughnutChart from "./LargeDoughnutChart";

const Widget = ({ categoryId, widget }) => {
  const { removeWidget } = useContext(DashboardContext);

  const renderDonutChart = (data) => {
    // Use large chart for all doughnut widgets
    return <LargeDoughnutChart data={data} title={widget.name} />;
  };

  const renderHorizontalBar = (data) => {
    const total = data.total;
    
    return (
      <div className="space-y-3 pl-1">
        <div className="text-md font-bold text-gray-800 mb-2">{widget.name}</div>
        <div className="text-sm font-medium text-gray-700">
          {widget.id === 'image-risk-assessment' ? (
            <span><span className="font-bold">1470</span> Total Vulnerabilities</span>
          ) : widget.id === 'image-security-issues' ? (
            <span><span className="font-bold">2</span> Total Images</span>
          ) : (
            <span><span className="font-bold">{total}</span> Total</span>
          )}
        </div>
        <div className="w-110 bg-gray-200 rounded-full h-4 overflow-hidden">
          {data.segments.map((segment, index) => {
            const width = (segment.value / total) * 100;
            return (
              <div
                key={index}
                className="h-full inline-block"
                style={{ 
                  width: `${width}%`, 
                  backgroundColor: segment.color 
                }}
              ></div>
            );
          })}
        </div>
        <div className="grid grid-cols-2 gap-4 py-3 pl-4">
          {data.segments.map((segment, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div 
                className="w-4 h-4 rounded-full flex-shrink-0" 
                style={{ backgroundColor: segment.color }}
              ></div>
              <span className="text-sm font-medium text-gray-700">{segment.label} ({segment.value})</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPlaceholder = (data) => {
    return (
      <div className="w-full h-full flex flex-col">
        <div className="text-md font-bold text-gray-900 mb-4 text-left">{widget.name}</div>
        <div className="flex-1 flex flex-col items-center justify-center text-gray-300">
          <div className="w-16 h-16 mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              {/* Bar chart bars */}
              <rect x="4" y="16" width="2" height="4" fill="currentColor" opacity="0.6"/>
              <rect x="7" y="12" width="2" height="8" fill="currentColor" opacity="0.6"/>
              <rect x="10" y="14" width="2" height="6" fill="currentColor" opacity="0.6"/>
              <rect x="13" y="10" width="2" height="10" fill="currentColor" opacity="0.6"/>
              <rect x="16" y="8" width="2" height="12" fill="currentColor" opacity="0.6"/>
              
              {/* Line graph overlay */}
              <path d="M5 15 L8 11 L11 13 L14 9 L17 7 L19 5" 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    fill="none" 
                    opacity="0.8"/>
              
              {/* Line graph points */}
              <circle cx="5" cy="15" r="1" fill="currentColor" opacity="0.8"/>
              <circle cx="8" cy="11" r="1" fill="currentColor" opacity="0.8"/>
              <circle cx="11" cy="13" r="1" fill="currentColor" opacity="0.8"/>
              <circle cx="14" cy="9" r="1" fill="currentColor" opacity="0.8"/>
              <circle cx="17" cy="7" r="1" fill="currentColor" opacity="0.8"/>
              <circle cx="19" cy="5" r="1" fill="currentColor" opacity="0.8"/>
            </svg>
          </div>
          <span className="text-sm  text-gray-700">{data.message}</span>
        </div>
      </div>
    );
  };

  const renderWidgetContent = () => {
    switch (widget.type) {
      case 'donut-chart':
        return renderDonutChart(widget.data);
      case 'horizontal-bar':
        return renderHorizontalBar(widget.data);
      case 'placeholder':
        return renderPlaceholder(widget.data);
      default:
        return (
          <div>
            <h3 className="font-medium text-lg mb-2">{widget.name}</h3>
            <p className="text-sm text-gray-600">{widget.text}</p>
          </div>
        );
    }
  };

  // For doughnut charts, render with large chart wrapper
  if (widget.type === 'donut-chart') {
    return (
      <div className="p-4 bg-white rounded-lg border border-gray-200 relative group hover:shadow-md transition-shadow min-h-[200px] flex flex-col">
        <button
          onClick={() => removeWidget(categoryId, widget.id)}
          className="absolute top-3 right-3 z-10 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          title="Remove widget"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="flex-1 flex items-center justify-center">
          {renderWidgetContent()}
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg border border-gray-200 relative group hover:shadow-md transition-shadow min-h-[200px] flex flex-col ${
      categoryId === 'registry-scan' ? 'p-1' : 'p-4'
    }`}>
      <button
        onClick={() => removeWidget(categoryId, widget.id)}
        className="absolute top-3 right-3 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        title="Remove widget"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <div className={`flex-1 ${
        categoryId === 'registry-scan' ? 'flex items-start justify-start' : 'flex items-center justify-center'
      }`}>
        {renderWidgetContent()}
      </div>
    </div>
  );
};

export default Widget;
