import React from 'react';

const DateFilter = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-slate-400">Show data for:</span>
      <select 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="form-input py-1.5 w-auto pr-8 bg-slate-800/80 backdrop-blur-md border-slate-600/50 shadow-inner text-sm text-blue-100 font-medium"
      >
        <option value="all">All Time</option>
        <option value="today">Today</option>
        <option value="7days">Last 7 Days</option>
        <option value="30days">Last 30 Days</option>
        <option value="90days">Last 90 Days</option>
      </select>
    </div>
  );
};

export default DateFilter;
