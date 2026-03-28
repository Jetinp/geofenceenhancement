import React from 'react';

const TABS = [
  {
    id: 'CREW FINDER',
    label: 'CREW FINDER',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    id: 'GEOFENCE',
    label: 'GEOFENCE',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M6.343 6.343a8 8 0 1 0 11.314 11.314A8 8 0 0 0 6.343 6.343z"/>
        <path d="M3.515 3.515a12 12 0 1 0 16.97 16.97A12 12 0 0 0 3.515 3.515z"/>
      </svg>
    ),
  },
  {
    id: 'BROADCAST',
    label: 'BROADCAST',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12"/>
        <path d="M6.343 6.343a8 8 0 0 1 11.314 0"/>
        <path d="M3.515 3.515a12 12 0 0 1 16.97 0"/>
        <circle cx="12" cy="18" r="1"/>
      </svg>
    ),
  },
];

export default function Header({ activeTab, onTabChange }) {
  return (
    <header
      className="flex items-center justify-between px-5 shrink-0"
      style={{ backgroundColor: '#1B3A72', height: '52px' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-0.5">
          <div
            className="flex items-center justify-center rounded"
            style={{ width: 28, height: 28, backgroundColor: '#E53935' }}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <text x="2" y="15" fill="white" fontSize="13" fontWeight="800" fontFamily="-apple-system, sans-serif">S</text>
            </svg>
          </div>
          <span className="text-white font-black text-base tracking-tight ml-1.5">SOL</span>
          {/* Hyphen styled as X */}
          <span className="text-white font-black text-base tracking-tight">-</span>
          <span className="text-white font-black text-base tracking-tight">X</span>
        </div>
      </div>

      {/* Nav tabs */}
      <nav className="flex items-center gap-1 h-full ml-6">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="flex items-center gap-2 px-4 h-8 rounded text-xs font-semibold tracking-widest uppercase transition-all duration-150"
              style={
                isActive
                  ? { backgroundColor: '#1565C0', color: '#fff' }
                  : { color: 'rgba(255,255,255,0.7)', backgroundColor: 'transparent' }
              }
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Right — settings gear */}
      <div className="ml-auto shrink-0">
        <button
          className="p-2 rounded transition-colors"
          style={{ color: 'rgba(255,255,255,0.6)' }}
          onMouseEnter={e => e.currentTarget.style.color = '#fff'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </button>
      </div>
    </header>
  );
}
