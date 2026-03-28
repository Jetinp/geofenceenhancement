import React from 'react';

/* Vessel side-view SVG outline */
function ShipSideView() {
  return (
    <svg viewBox="0 0 900 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      <g stroke="#93C5E8" strokeWidth="1.5" fill="none">
        <path d="M30 165 Q50 205 120 215 L820 215 Q870 215 880 185 L880 148 L30 148 Z" strokeWidth="1.8"/>
        <rect x="650" y="72" width="160" height="76" rx="2"/>
        <rect x="670" y="44" width="120" height="30" rx="2"/>
        <rect x="690" y="24" width="80" height="22" rx="2"/>
        <line x1="740" y1="24" x2="740" y2="6"/>
        <line x1="710" y1="6" x2="780" y2="6"/>
        <rect x="100" y="120" width="90" height="30" rx="2"/>
        <rect x="210" y="120" width="90" height="30" rx="2"/>
        <rect x="320" y="120" width="90" height="30" rx="2"/>
        <rect x="430" y="120" width="90" height="30" rx="2"/>
        <rect x="540" y="120" width="90" height="30" rx="2"/>
        <path d="M30 148 Q20 180 45 210"/>
        <line x1="820" y1="202" x2="870" y2="202"/>
        <ellipse cx="875" cy="202" rx="7" ry="11"/>
        {[120,180,240,300,360,420,480,540,600].map(x => (
          <circle key={x} cx={x} cy="188" r="5"/>
        ))}
      </g>
    </svg>
  );
}

/* Vessel top-view SVG outline */
function ShipTopView() {
  return (
    <svg viewBox="0 0 900 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      <g stroke="#93C5E8" strokeWidth="1.5" fill="none">
        <path d="M50 75 Q80 22 200 14 L750 14 Q870 14 880 75 Q870 136 750 142 L200 142 Q80 136 50 75Z" strokeDasharray="3 2"/>
        <line x1="50" y1="75" x2="880" y2="75" strokeDasharray="3 2"/>
        {[200,320,440,560,660].map(x => (
          <rect key={x} x={x} y="29" width="100" height="88" rx="4" strokeDasharray="3 2"/>
        ))}
        <rect x="680" y="46" width="130" height="56" rx="4"/>
      </g>
    </svg>
  );
}

export default function CrewFinderPanel() {
  return (
    <div className="flex flex-col h-full gap-3 p-4 overflow-hidden" style={{ backgroundColor: '#E8F2FB' }}>
      {/* Side view card */}
      <div className="bg-white rounded-lg flex-1 overflow-hidden flex flex-col" style={{ border: '1px solid #E2ECF7' }}>
        <div className="px-4 py-2.5" style={{ borderBottom: '1px solid #E2ECF7' }}>
          <span
            className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded border"
            style={{ color: '#374151', borderColor: '#E2ECF7', backgroundColor: '#F8FAFD' }}
          >
            Side View — Full
          </span>
        </div>
        <div className="flex-1 flex items-center justify-center px-8 py-4">
          <ShipSideView />
        </div>
      </div>

      {/* Top view card */}
      <div className="bg-white rounded-lg flex-1 overflow-hidden flex flex-col" style={{ border: '1px solid #E2ECF7' }}>
        <div className="px-4 py-2.5" style={{ borderBottom: '1px solid #E2ECF7' }}>
          <span
            className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded border"
            style={{ color: '#374151', borderColor: '#E2ECF7', backgroundColor: '#F8FAFD' }}
          >
            Top View — Full
          </span>
        </div>
        <div className="flex-1 flex items-center justify-center px-8 py-4">
          <ShipTopView />
        </div>
      </div>
    </div>
  );
}
