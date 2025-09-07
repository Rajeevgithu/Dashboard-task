import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const LargeDoughnutChart = ({ data, title }) => {
  const chartData = data.segments.map(segment => ({
    name: segment.label,
    value: segment.value,
    color: segment.color
  }));

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      {title && <h3 className="font-medium mb-2">{title}</h3>}
      <div className="flex items-center space-x-6">
        <div className="relative">
          <ResponsiveContainer width={200} height={200}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-700">{data.total}</div>
              <div className="text-xs text-gray-500">Total</div>
            </div>
          </div>
        </div>
        <div className="space-y-2 flex-1">
          {data.segments.map((segment, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div 
                className="w-3 h-3 rounded-full flex-shrink-0" 
                style={{ backgroundColor: segment.color }}
              ></div>
              <span className="text-sm text-gray-600">{segment.label}</span>
              <span className="text-sm font-medium text-gray-700">({segment.value})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LargeDoughnutChart;
