import React from 'react';

export default function StatusBadge({ status }) {
  const map = {
    Active: 'bg-green-100 text-green-700',
    Inactive: 'bg-gray-100 text-gray-500',
    Draft: 'bg-yellow-100 text-yellow-700',
  };
  const cls = map[status] || 'bg-gray-100 text-gray-500';
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'Active' ? 'bg-green-500' : status === 'Draft' ? 'bg-yellow-500' : 'bg-gray-400'}`} />
      {status}
    </span>
  );
}
