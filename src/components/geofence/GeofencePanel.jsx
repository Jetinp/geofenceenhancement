import React, { useState } from 'react';
import { ZONES } from '../../data/mockData';
import ZoneCard from './ZoneCard';
import ZoneDetail from './ZoneDetail';
import AlertsView from './AlertsView';
import CreateGeofenceDrawer from './CreateGeofenceDrawer';

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-8">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
        style={{ backgroundColor: '#E8F2FB' }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="1.5">
          <circle cx="12" cy="12" r="3"/>
          <path d="M6.343 6.343a8 8 0 000 11.314M17.657 6.343a8 8 0 010 11.314M3.515 3.515a12 12 0 000 16.97M20.485 3.515a12 12 0 010 16.97"/>
        </svg>
      </div>
      <h3 className="text-sm font-semibold text-gray-600 mb-1">Select a zone to view details</h3>
      <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
        Choose a geofence zone from the list to view its configuration, linked beacons, and safety rules.
      </p>
    </div>
  );
}

export default function GeofencePanel() {
  const [zones, setZones]         = useState(ZONES);
  const [selectedZoneId, setSelectedZoneId] = useState(null);
  const [subView, setSubView]     = useState('zones'); // 'zones' | 'alerts'
  const [showCreate, setShowCreate] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedZone  = zones.find(z => z.id === selectedZoneId);
  const filteredZones = zones.filter(z =>
    z.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    z.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const unackCount = 5;

  const handleSaveZone = (zoneData) => {
    const newZone = {
      id: `z${zones.length + 1}`,
      name: zoneData.name,
      category: 'Operational',
      status: zoneData.status,
      beacons: [],
      range: zoneData.range,
      authMode: zoneData.allowedCrew.length > 0 ? 'Allowlist' : 'Open',
      allowedCrew: zoneData.allowedCrew,
      alertForAllowed: zoneData.alertForAllowed,
      dwell: {
        enabled: !!zoneData.dwellTime,
        maxTime: zoneData.dwellTime ? parseInt(zoneData.dwellTime) : null,
        severity: 'Medium',
        reminderInterval: 15,
      },
      inactivity: { enabled: false, threshold: null, escalation: null },
      buffer: { enabled: false, size: null, purpose: null },
      eloto: { linked: !!zoneData.elotoContext, kitName: zoneData.elotoContext || null },
      ptw: zoneData.ptw || null,
      activityDescription: zoneData.activityDescription,
      lastUpdatedBy: 'Jason Harris',
      lastUpdatedAt: new Date().toISOString(),
    };
    setZones(prev => [...prev, newZone]);
    setSelectedZoneId(newZone.id);
    setSubView('zones');
  };

  const handleDeactivate = () => {
    if (!selectedZoneId) return;
    setZones(prev => prev.map(z => z.id === selectedZoneId ? { ...z, status: 'Inactive' } : z));
  };

  const handlePublish = () => {
    if (!selectedZoneId) return;
    setZones(prev => prev.map(z => z.id === selectedZoneId ? { ...z, status: 'Active' } : z));
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* ── Top bar: sub-tabs + Create button ── */}
      <div
        className="flex items-center justify-between px-5 border-b shrink-0 bg-white"
        style={{ borderColor: '#E2ECF7', height: 46 }}
      >
        {/* Sub-tabs */}
        <div className="flex items-center h-full gap-1">
          {[
            { id: 'zones', label: 'Zones' },
            { id: 'alerts', label: 'Alerts', badge: unackCount },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSubView(tab.id)}
              className="relative flex items-center gap-1.5 px-4 h-full text-xs font-semibold uppercase tracking-wider transition-colors duration-150"
              style={
                subView === tab.id
                  ? { color: '#1565C0', borderBottom: '2px solid #1565C0' }
                  : { color: '#94a3b8', borderBottom: '2px solid transparent' }
              }
            >
              {tab.label}
              {tab.badge > 0 && (
                <span
                  className="flex items-center justify-center text-white font-bold rounded-full"
                  style={{ fontSize: 10, width: 18, height: 18, backgroundColor: '#ef4444' }}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Create button */}
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded text-xs font-semibold transition-colors"
          style={{ backgroundColor: '#1565C0', color: '#fff' }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1251A0'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = '#1565C0'}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Create Geofence
        </button>
      </div>

      {/* ── Main body ── */}
      {subView === 'alerts' ? (
        <AlertsView />
      ) : (
        <div className="flex flex-1 overflow-hidden">

          {/* Left zone list */}
          <div className="flex flex-col shrink-0 bg-white border-r overflow-hidden" style={{ width: 256, borderColor: '#E2ECF7' }}>

            {/* Search */}
            <div className="px-3 py-2.5 border-b" style={{ borderColor: '#E2ECF7' }}>
              <div className="relative">
                <svg
                  className="absolute left-2.5 top-1/2 -translate-y-1/2"
                  width="13" height="13" viewBox="0 0 24 24" fill="none"
                  stroke="#94a3b8" strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search zones..."
                  className="w-full rounded pl-7 pr-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-400"
                  style={{ backgroundColor: '#F1F7FD', border: '1px solid #E2ECF7', color: '#374151' }}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Count row */}
            <div className="flex items-center justify-between px-3 py-2" style={{ borderBottom: '1px solid #F1F5F9' }}>
              <span className="text-xs text-gray-400">
                {filteredZones.length} zone{filteredZones.length !== 1 ? 's' : ''}
              </span>
              <span className="flex items-center gap-1 text-xs" style={{ color: '#22c55e' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                {zones.filter(z => z.status === 'Active').length} active
              </span>
            </div>

            {/* Zone list */}
            <div className="flex-1 overflow-y-auto py-2 px-2.5 space-y-1.5">
              {filteredZones.length === 0 ? (
                <div className="text-center text-xs text-gray-400 py-6">No zones found</div>
              ) : (
                filteredZones.map(zone => (
                  <ZoneCard
                    key={zone.id}
                    zone={zone}
                    isSelected={zone.id === selectedZoneId}
                    onClick={() => setSelectedZoneId(zone.id === selectedZoneId ? null : zone.id)}
                  />
                ))
              )}
            </div>
          </div>

          {/* Right detail panel */}
          <div className="flex-1 overflow-hidden" style={{ backgroundColor: '#E8F2FB' }}>
            {selectedZone ? (
              <div className="h-full bg-white">
                <ZoneDetail
                  zone={selectedZone}
                  onEdit={() => setShowCreate(true)}
                  onPublish={handlePublish}
                  onDeactivate={handleDeactivate}
                />
              </div>
            ) : (
              <EmptyState />
            )}
          </div>
        </div>
      )}

      {/* Create drawer */}
      {showCreate && (
        <CreateGeofenceDrawer
          onClose={() => setShowCreate(false)}
          onSave={handleSaveZone}
        />
      )}
    </div>
  );
}
