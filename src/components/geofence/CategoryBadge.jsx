import React from 'react';

export default function CategoryBadge({ category, size = 'sm' }) {
  const classMap = {
    Restricted: 'bg-red-100 text-red-700',
    Warning: 'bg-orange-100 text-orange-700',
    Buffer: 'bg-blue-100 text-blue-700',
    Operational: 'bg-green-100 text-green-700',
  };
  const cls = classMap[category] || 'bg-gray-100 text-gray-600';
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${cls} ${size === 'xs' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-0.5 text-xs'}`}>
      {category}
    </span>
  );
}
