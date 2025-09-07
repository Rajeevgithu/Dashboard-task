import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const DoughnutChart = ({ data }) => {
  const chartData = data.segments.map(segment => ({
    name: segment.label,
    value: segment.value,
    color: segment.color
  }));

  return (
    <div className="flex items-start space-x-4">
      <div className="relative w-16 h-16 flex-shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={12}
              outerRadius={24}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-gray-700">{data.total}</span>
        </div>
      </div>
      <div className="space-y-1 flex-1">
        <div className="text-sm font-medium text-gray-700 mb-2">{data.total} Total</div>
        {data.segments.map((segment, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-2.5 h-2.5 rounded-full flex-shrink-0" 
              style={{ backgroundColor: segment.color }}
            ></div>
            <span className="text-xs text-gray-600">{segment.label} ({segment.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoughnutChart;
