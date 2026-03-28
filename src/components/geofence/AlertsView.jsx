import React, { useState } from 'react';
import { ALERTS, CREW_MEMBERS, ZONES } from '../../data/mockData';

function formatTime(iso) {
  const d = new Date(iso);
  const now = new Date('2026-03-27T08:00:00Z');
  const diffMs = now - d;
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

const TYPE_STYLES = {
  'Entry':       { bg: '#fef2f2', text: '#b91c1c', dot: '#ef4444' },
  'Dwell Breach':{ bg: '#fff7ed', text: '#c2410c', dot: '#f97316' },
  'No Movement': { bg: '#fefce8', text: '#a16207', dot: '#eab308' },
};

function AlertRow({ alert, onAcknowledge }) {
  const crew  = CREW_MEMBERS.find(c => c.id === alert.crewId);
  const zone  = ZONES.find(z => z.id === alert.zoneId);
  const style = TYPE_STYLES[alert.type] || { bg: '#f8fafc', text: '#64748b', dot: '#94a3b8' };

  return (
    <div
      className="flex items-start gap-4 p-4 rounded-lg transition-opacity"
      style={{
        backgroundColor: '#fff',
        border: '1px solid #E2ECF7',
        opacity: alert.acknowledged ? 0.55 : 1,
      }}
    >
      {/* Alert type badge */}
      <div className="shrink-0">
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
          style={{ backgroundColor: style.bg, color: style.text }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: style.dot }} />
          {alert.type}
        </span>
      </div>

      {/* Crew info */}
      <div className="flex items-center gap-2 shrink-0" style={{ width: 176 }}>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 text-white"
          style={{ backgroundColor: '#1565C0' }}
        >
          {crew?.avatar}
        </div>
        <div>
          <div className="text-sm font-medium leading-tight" style={{ color: '#111827' }}>{crew?.name}</div>
          <div className="text-xs" style={{ color: '#94a3b8' }}>{crew?.rank}</div>
        </div>
      </div>

      {/* Zone + message */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
          <span className="text-sm font-medium" style={{ color: '#1f2937' }}>{zone?.name}</span>
          <span
            className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
            style={
              alert.authorised
                ? { backgroundColor: '#f0fdf4', color: '#15803d' }
                : { backgroundColor: '#fef2f2', color: '#b91c1c' }
            }
          >
            {alert.authorised ? 'Authorised' : 'Unauthorised'}
          </span>
          {alert.elotoActive && (
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
              style={{ backgroundColor: '#f3e8ff', color: '#7c3aed' }}
            >
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
              E-LOTO Active
            </span>
          )}
        </div>
        <p className="text-xs" style={{ color: '#94a3b8' }}>{alert.message}</p>
      </div>

      {/* Time */}
      <div className="text-xs shrink-0 text-right" style={{ color: '#94a3b8', width: 56 }}>
        {formatTime(alert.timestamp)}
      </div>

      {/* Acknowledge */}
      <div className="shrink-0">
        {alert.acknowledged ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: '#22c55e' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Acknowledged
          </span>
        ) : (
          <button
            onClick={() => onAcknowledge(alert.id)}
            className="text-xs font-medium px-3 py-1.5 rounded transition-colors"
            style={{ border: '1px solid #1565C0', color: '#1565C0', backgroundColor: 'transparent' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#EFF6FF'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            Acknowledge
          </button>
        )}
      </div>
    </div>
  );
}

const ALERT_TYPES = ['All Types', 'Entry', 'Dwell Breach', 'No Movement'];
const AUTH_FILTERS = ['All', 'Authorised', 'Unauthorised'];

function FilterButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1.5 text-xs font-medium transition-colors"
      style={
        active
          ? { backgroundColor: '#1565C0', color: '#fff' }
          : { backgroundColor: '#fff', color: '#64748b' }
      }
      onMouseEnter={e => { if (!active) e.currentTarget.style.backgroundColor = '#F1F7FD'; }}
      onMouseLeave={e => { if (!active) e.currentTarget.style.backgroundColor = '#fff'; }}
    >
      {children}
    </button>
  );
}

export default function AlertsView() {
  const [alerts, setAlerts]       = useState(ALERTS);
  const [filterType, setFilterType] = useState('All Types');
  const [filterZone, setFilterZone] = useState('All Zones');
  const [filterAuth, setFilterAuth] = useState('All');

  const acknowledge = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, acknowledged: true } : a));
  };

  const filtered = alerts.filter(a => {
    if (filterType !== 'All Types' && a.type !== filterType) return false;
    if (filterZone !== 'All Zones') {
      const zone = ZONES.find(z => z.id === a.zoneId);
      if (zone?.name !== filterZone) return false;
    }
    if (filterAuth === 'Authorised'   && !a.authorised) return false;
    if (filterAuth === 'Unauthorised' &&  a.authorised) return false;
    return true;
  });

  const unackCount = alerts.filter(a => !a.acknowledged).length;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Filter bar */}
      <div
        className="px-5 py-3 bg-white shrink-0 flex items-center gap-3 flex-wrap"
        style={{ borderBottom: '1px solid #E2ECF7' }}
      >
        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#94a3b8' }}>
          Filter
        </span>

        {/* Type filter */}
        <div className="flex rounded overflow-hidden" style={{ border: '1px solid #E2ECF7' }}>
          {ALERT_TYPES.map((t, i) => (
            <div
              key={t}
              style={i < ALERT_TYPES.length - 1 ? { borderRight: '1px solid #E2ECF7' } : {}}
            >
              <FilterButton active={filterType === t} onClick={() => setFilterType(t)}>{t}</FilterButton>
            </div>
          ))}
        </div>

        {/* Zone select */}
        <select
          className="text-xs rounded px-2 py-1.5 focus:outline-none focus:ring-1"
          style={{
            border: '1px solid #E2ECF7',
            backgroundColor: '#fff',
            color: '#374151',
          }}
          value={filterZone}
          onChange={e => setFilterZone(e.target.value)}
        >
          <option>All Zones</option>
          {ZONES.map(z => <option key={z.id}>{z.name}</option>)}
        </select>

        {/* Auth filter */}
        <div className="flex rounded overflow-hidden" style={{ border: '1px solid #E2ECF7' }}>
          {AUTH_FILTERS.map((f, i) => (
            <div
              key={f}
              style={i < AUTH_FILTERS.length - 1 ? { borderRight: '1px solid #E2ECF7' } : {}}
            >
              <FilterButton active={filterAuth === f} onClick={() => setFilterAuth(f)}>{f}</FilterButton>
            </div>
          ))}
        </div>

        {/* Right side: unack count + ack-all */}
        <div className="ml-auto flex items-center gap-3">
          {unackCount > 0 && (
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: '#fef2f2', color: '#b91c1c' }}
            >
              {unackCount} unacknowledged
            </span>
          )}
          <button
            className="text-xs font-semibold transition-colors"
            style={{ color: '#1565C0' }}
            onClick={() => setAlerts(prev => prev.map(a => ({ ...a, acknowledged: true })))}
            onMouseEnter={e => e.currentTarget.style.color = '#1251A0'}
            onMouseLeave={e => e.currentTarget.style.color = '#1565C0'}
          >
            Acknowledge all
          </button>
        </div>
      </div>

      {/* Alert list */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2" style={{ backgroundColor: '#E8F2FB' }}>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48" style={{ color: '#94a3b8' }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-3">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <p className="text-sm font-medium">No alerts match current filters</p>
          </div>
        ) : (
          filtered.map(alert => (
            <AlertRow key={alert.id} alert={alert} onAcknowledge={acknowledge} />
          ))
        )}
      </div>
    </div>
  );
}
