import React from 'react';

const CATEGORY_COLORS = {
  Restricted:  { dot: '#ef4444', bg: '#fef2f2', text: '#b91c1c' },
  Warning:     { dot: '#f97316', bg: '#fff7ed', text: '#c2410c' },
  Buffer:      { dot: '#3b82f6', bg: '#eff6ff', text: '#1d4ed8' },
  Operational: { dot: '#22c55e', bg: '#f0fdf4', text: '#15803d' },
};

const STATUS_CONFIG = {
  Active:   { color: '#22c55e', label: 'Active' },
  Inactive: { color: '#94a3b8', label: 'Inactive' },
  Draft:    { color: '#f59e0b', label: 'Draft' },
};

export default function ZoneCard({ zone, isSelected, onClick }) {
  const cat    = CATEGORY_COLORS[zone.category] || CATEGORY_COLORS.Operational;
  const status = STATUS_CONFIG[zone.status]     || STATUS_CONFIG.Draft;

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left rounded-lg p-3 transition-all duration-150"
      style={
        isSelected
          ? { backgroundColor: '#EFF6FF', border: '1.5px solid #1565C0' }
          : { backgroundColor: '#fff', border: '1.5px solid #E2ECF7' }
      }
      onMouseEnter={e => { if (!isSelected) e.currentTarget.style.borderColor = '#BFDBFE'; }}
      onMouseLeave={e => { if (!isSelected) e.currentTarget.style.borderColor = '#E2ECF7'; }}
    >
      {/* Name row */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span
          className="font-semibold text-gray-900 leading-tight truncate"
          style={{ fontSize: 13 }}
        >
          {zone.name}
        </span>
        {/* Status dot + label */}
        <span
          className="flex items-center gap-1 shrink-0 font-medium"
          style={{ fontSize: 11, color: status.color }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: status.color }}
          />
          {status.label}
        </span>
      </div>

      {/* Category badge */}
      <div className="flex items-center justify-between">
        <span
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-medium"
          style={{ fontSize: 11, backgroundColor: cat.bg, color: cat.text }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: cat.dot }}
          />
          {zone.category}
        </span>

        {/* Beacon count */}
        <span
          className="flex items-center gap-1 text-gray-400"
          style={{ fontSize: 11 }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M6.343 6.343a8 8 0 000 11.314M17.657 6.343a8 8 0 010 11.314"/>
          </svg>
          {zone.beacons.length} beacon{zone.beacons.length !== 1 ? 's' : ''}
          {zone.beacons.length > 0 && (
            <span
              className="w-1.5 h-1.5 rounded-full ml-0.5"
              style={{ backgroundColor: zone.beacons.every(b => b.calibrated) ? '#22c55e' : '#f97316' }}
            />
          )}
        </span>
      </div>

      {/* Range pill */}
      <div className="mt-2 flex items-center gap-1.5">
        <span className="text-gray-400" style={{ fontSize: 11 }}>Range:</span>
        <span
          className="px-2 py-0.5 rounded font-medium"
          style={{ fontSize: 11, backgroundColor: '#E8F2FB', color: '#1565C0' }}
        >
          {zone.range}
        </span>
        {zone.eloto.linked && (
          <span
            className="px-2 py-0.5 rounded font-medium ml-auto"
            style={{ fontSize: 11, backgroundColor: '#f3e8ff', color: '#7c3aed' }}
          >
            E-LOTO
          </span>
        )}
      </div>
    </button>
  );
}
