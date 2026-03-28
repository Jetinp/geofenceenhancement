import React from 'react';

const OPTIONS = ['Small', 'Medium', 'Large'];

export default function RangePill({ value, onChange, readOnly = false }) {
  return (
    <div className="inline-flex rounded-md border border-gray-200 overflow-hidden bg-gray-50">
      {OPTIONS.map((opt) => {
        const isActive = value === opt;
        return (
          <button
            key={opt}
            type="button"
            disabled={readOnly}
            onClick={() => !readOnly && onChange && onChange(opt)}
            className={`
              px-4 py-1.5 text-sm font-medium transition-colors duration-150 border-r border-gray-200 last:border-r-0
              ${isActive
                ? 'bg-blue-700 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'}
              ${readOnly ? 'cursor-default' : 'cursor-pointer'}
            `}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
