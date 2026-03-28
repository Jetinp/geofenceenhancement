import React, { useState, useEffect } from 'react';

/* ── live clock ── */
function VesselClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const hh = String(time.getUTCHours()).padStart(2, '0');
  const mm = String(time.getUTCMinutes()).padStart(2, '0');
  const ss = String(time.getUTCSeconds()).padStart(2, '0');
  return (
    <span className="font-bold tabular-nums" style={{ color: '#1565C0', fontSize: 20 }}>
      {hh} : {mm} : {ss}
    </span>
  );
}

/* ── individual alert tile ── */
const ALERT_TILES = [
  { label: 'Fall detection', count: 15, icon: '🏃', color: '#E91E63', textColor: '#fff' },
  { label: 'Crew assist',    count: 15, icon: 'SOS', color: '#E91E63', textColor: '#fff', isText: true },
  { label: 'Cold',           count: 15, icon: '❄',   color: '#F57C00', textColor: '#fff' },
  { label: 'Geofence breach',count: 15, icon: '📍',  color: '#F57C00', textColor: '#fff' },
  { label: 'WRH',            count: 15, icon: '⏱',   color: '#F57C00', textColor: '#fff' },
  { label: 'Very high heat', count: 9,  icon: '🌡',   color: '#F57C00', textColor: '#fff' },
  { label: 'High heat',      count: 15, icon: '🔥',   color: '#F57C00', textColor: '#fff' },
  { label: 'Noise',          count: 9,  icon: '🔊',   color: '#F57C00', textColor: '#fff' },
];

function AlertTile({ tile }) {
  return (
    <div className="flex items-center gap-2.5 py-1.5">
      {/* icon square */}
      <div
        className="rounded-lg flex items-center justify-center shrink-0"
        style={{ width: 36, height: 36, backgroundColor: tile.color }}
      >
        {tile.isText ? (
          <span className="text-white font-black text-xs leading-none">SOS</span>
        ) : (
          <span style={{ fontSize: 16, lineHeight: 1 }}>{tile.icon}</span>
        )}
      </div>
      {/* count + label */}
      <div>
        <div className="font-bold text-gray-900 leading-tight" style={{ fontSize: 15 }}>
          {String(tile.count).padStart(2, '0')}
        </div>
        <div className="text-gray-500 leading-tight" style={{ fontSize: 11 }}>
          {tile.label}
        </div>
      </div>
    </div>
  );
}

/* ── crew readiness row ── */
function ReadinessRow({ icon, label, sublabel, count, dotColor }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-base"
        style={{ backgroundColor: dotColor + '22' }}
      >
        <span style={{ fontSize: 16 }}>{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-gray-900 leading-tight">{label}</div>
        {sublabel && <div className="text-xs text-gray-400 leading-tight">{sublabel}</div>}
      </div>
      <span className="text-xl font-bold text-gray-900">{count}</span>
    </div>
  );
}

/* ── sidebar ── */
export default function RightSidebar() {
  const today = new Date('2026-03-26T12:24:45Z');
  const dateStr = today.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <aside
      className="flex flex-col shrink-0 overflow-y-auto bg-white border-l"
      style={{ width: 300, borderColor: '#E2ECF7' }}
    >
      {/* ── Vessel time ── */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Vessel Time</span>
          </div>
          {/* wifi icon */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.55a11 11 0 0 1 14.08 0" stroke="#22c55e"/>
            <path d="M1.42 9a16 16 0 0 1 21.16 0" stroke="#22c55e"/>
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" stroke="#22c55e"/>
            <circle cx="12" cy="20" r="1" fill="#22c55e" stroke="none"/>
          </svg>
        </div>

        <VesselClock />

        <div className="mt-1">
          <div className="text-sm font-semibold text-gray-800">Today, 26 Mar 2026</div>
          <div className="text-xs text-gray-400">Last updated : 2mins ago</div>
        </div>
      </div>

      <div className="mx-5 border-t border-gray-100" />

      {/* ── Alerts summary ── */}
      <div className="px-5 pt-3 pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Alerts Summary</span>
          </div>
          <button className="text-xs font-semibold flex items-center gap-0.5" style={{ color: '#1565C0' }}>
            VIEW ALL
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>

        {/* 2-column grid */}
        <div className="grid grid-cols-2">
          {ALERT_TILES.map((tile, i) => (
            <AlertTile key={i} tile={tile} />
          ))}
        </div>
      </div>

      <div className="mx-5 border-t border-gray-100" />

      {/* ── Total crew ── */}
      <div className="px-5 pt-3 pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Crew Personnel</span>
          </div>
          <span className="text-2xl font-black text-gray-900">26</span>
        </div>

        <button
          className="w-full py-2 rounded text-xs font-semibold tracking-wider uppercase border flex items-center justify-center gap-1 transition-colors hover:bg-blue-50"
          style={{ color: '#1565C0', borderColor: '#BFDBFE', backgroundColor: '#EFF6FF' }}
        >
          VIEW CREW LIST
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>

      <div className="mx-5 border-t border-gray-100" />

      {/* ── Crew readiness ── */}
      <div className="px-5 pt-3 pb-4">
        <div className="flex items-center gap-1.5 mb-1">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
          </svg>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Crew Readiness</span>
        </div>

        <div className="divide-y divide-gray-50">
          <ReadinessRow icon="😊" label="Fully Ready"   sublabel="NORMAL VITALS"  count={21} dotColor="#22c55e" />
          <ReadinessRow icon="⚠️" label="Moderate"      sublabel="HEART/HEAT"     count={2}  dotColor="#f59e0b" />
          <ReadinessRow icon="🔺" label="High Risk"     sublabel="HEART/HEAT"     count={2}  dotColor="#f97316" />
          <ReadinessRow icon="❗" label="Very High Risk" sublabel="HEART/HEAT"     count={1}  dotColor="#ef4444" />
        </div>
      </div>
    </aside>
  );
}
