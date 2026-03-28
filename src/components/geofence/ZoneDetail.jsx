import React from 'react';
import RangePill from './RangePill';
import ToggleSwitch from './ToggleSwitch';
import { CrewChip } from './CrewChip';
import { CREW_MEMBERS } from '../../data/mockData';

const CATEGORY_COLORS = {
  Restricted:  { bg: '#fef2f2', text: '#b91c1c', dot: '#ef4444' },
  Warning:     { bg: '#fff7ed', text: '#c2410c', dot: '#f97316' },
  Buffer:      { bg: '#eff6ff', text: '#1d4ed8', dot: '#3b82f6' },
  Operational: { bg: '#f0fdf4', text: '#15803d', dot: '#22c55e' },
};

const STATUS_COLORS = {
  Active:   { color: '#22c55e' },
  Inactive: { color: '#94a3b8' },
  Draft:    { color: '#f59e0b' },
};

function SectionHeader({ children }) {
  return (
    <div className="px-5 py-2" style={{ backgroundColor: '#F8FAFD', borderBottom: '1px solid #EEF4FB' }}>
      <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#94a3b8' }}>
        {children}
      </span>
    </div>
  );
}

function InfoRow({ label, children, noBorder = false }) {
  return (
    <div
      className="flex items-start gap-4 px-5 py-2.5"
      style={!noBorder ? { borderBottom: '1px solid #F1F7FD' } : {}}
    >
      <span className="text-xs text-gray-400 shrink-0 pt-0.5" style={{ width: 148 }}>{label}</span>
      <div className="flex-1 text-sm text-gray-800">{children}</div>
    </div>
  );
}

function BeaconRow({ beacon }) {
  return (
    <div
      className="flex items-center justify-between px-3 py-2 rounded-lg mb-1.5"
      style={{ backgroundColor: '#F8FAFD', border: '1px solid #E2ECF7' }}
    >
      <div className="flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: '#EFF6FF' }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M6.343 6.343a8 8 0 000 11.314M17.657 6.343a8 8 0 010 11.314"/>
          </svg>
        </div>
        <div>
          <div className="text-xs font-semibold text-gray-800">{beacon.name}</div>
          <div className="text-xs text-gray-400">{beacon.type} beacon</div>
        </div>
      </div>
      <span
        className="text-xs px-2 py-0.5 rounded-full font-medium"
        style={
          beacon.calibrated
            ? { backgroundColor: '#f0fdf4', color: '#15803d' }
            : { backgroundColor: '#fff7ed', color: '#c2410c' }
        }
      >
        {beacon.calibrated ? 'Calibrated' : 'Needs Calibration'}
      </span>
    </div>
  );
}

export default function ZoneDetail({ zone, onEdit, onPublish, onDeactivate }) {
  const cat          = CATEGORY_COLORS[zone.category] || CATEGORY_COLORS.Operational;
  const statusColor  = STATUS_COLORS[zone.status]?.color || '#94a3b8';
  const allowedCrew  = zone.allowedCrew.map(id => CREW_MEMBERS.find(c => c.id === id)).filter(Boolean);

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* ── Zone header ── */}
      <div className="px-5 py-3.5 bg-white shrink-0" style={{ borderBottom: '1px solid #E2ECF7' }}>
        <div className="flex items-start justify-between gap-3">
          <div>
            {/* Name + category */}
            <div className="flex items-center gap-2 mb-1.5">
              <h2 className="font-bold text-gray-900" style={{ fontSize: 15 }}>{zone.name}</h2>
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-medium"
                style={{ fontSize: 11, backgroundColor: cat.bg, color: cat.text }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cat.dot }} />
                {zone.category}
              </span>
            </div>
            {/* Status + E-LOTO */}
            <div className="flex items-center gap-2.5">
              <span
                className="flex items-center gap-1 text-xs font-medium"
                style={{ color: statusColor }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: statusColor }} />
                {zone.status}
              </span>
              {zone.eloto.linked && (
                <span
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                  style={{ backgroundColor: '#f3e8ff', color: '#7c3aed' }}
                >
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0110 0v4"/>
                  </svg>
                  E-LOTO Linked
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onEdit}
              className="px-3 py-1.5 rounded text-xs font-semibold border transition-colors hover:bg-gray-50"
              style={{ borderColor: '#E2ECF7', color: '#374151' }}
            >
              Edit
            </button>
            {zone.status === 'Draft' && (
              <button
                onClick={onPublish}
                className="px-3 py-1.5 rounded text-xs font-semibold text-white transition-colors"
                style={{ backgroundColor: '#1565C0' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1251A0'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#1565C0'}
              >
                Publish
              </button>
            )}
            {zone.status === 'Active' && (
              <button
                onClick={onDeactivate}
                className="px-3 py-1.5 rounded text-xs font-semibold text-white transition-colors"
                style={{ backgroundColor: '#ef4444' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#dc2626'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ef4444'}
              >
                Deactivate
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Scrollable content ── */}
      <div className="flex-1 overflow-y-auto">

        {/* Beacons */}
        <SectionHeader>Linked Beacons</SectionHeader>
        <div className="px-5 py-3" style={{ borderBottom: '1px solid #EEF4FB' }}>
          {zone.beacons.length > 0 ? (
            zone.beacons.map(b => <BeaconRow key={b.id} beacon={b} />)
          ) : (
            <div className="flex items-center gap-2 text-xs text-gray-400 py-1">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              No beacons linked. Publishing requires at least one beacon.
            </div>
          )}
        </div>

        {/* Zone Configuration */}
        <SectionHeader>Zone Configuration</SectionHeader>
        <InfoRow label="Logical Range">
          <RangePill value={zone.range} readOnly />
          <div className="mt-1 text-xs text-gray-400">
            {zone.range === 'Small'  && 'Tight trigger radius — ideal for precise room-level detection.'}
            {zone.range === 'Medium' && 'Balanced detection — recommended for most enclosed spaces.'}
            {zone.range === 'Large'  && 'Broader range — use for open areas or earlier warning.'}
          </div>
        </InfoRow>
        <InfoRow label="Authorisation Mode">
          {zone.authMode === 'Allowlist' ? 'Allowlist — specific crew only' : 'Open — any authorised crew'}
        </InfoRow>

        {/* Authorisation */}
        <SectionHeader>Authorisation</SectionHeader>
        <InfoRow label="Allowed Crew">
          <div className="flex flex-wrap gap-1.5">
            {allowedCrew.map(c => <CrewChip key={c.id} crewId={c.id} />)}
            {allowedCrew.length === 0 && <span className="text-xs text-gray-400">No restrictions</span>}
          </div>
        </InfoRow>
        <InfoRow label="Alert for Allowed Crew" noBorder>
          <div className="flex items-center gap-2">
            <ToggleSwitch enabled={zone.alertForAllowed} disabled />
            <span className="text-xs text-gray-500">
              {zone.alertForAllowed ? 'Yes — authorised entries also generate an alert' : 'No — only unauthorised entries trigger alerts'}
            </span>
          </div>
        </InfoRow>

        {/* Dwell */}
        <SectionHeader>Dwell Settings</SectionHeader>
        <InfoRow label="Dwell Monitoring">
          <div className="flex items-center gap-2">
            <ToggleSwitch enabled={zone.dwell.enabled} disabled />
            <span className="text-xs text-gray-500">{zone.dwell.enabled ? 'Enabled' : 'Disabled'}</span>
          </div>
        </InfoRow>
        {zone.dwell.enabled && (
          <>
            <InfoRow label="Max Dwell Time">{zone.dwell.maxTime} minutes</InfoRow>
            <InfoRow label="Severity">
              <span
                className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
                style={
                  zone.dwell.severity === 'Critical' ? { backgroundColor: '#fef2f2', color: '#b91c1c' }
                  : zone.dwell.severity === 'High'   ? { backgroundColor: '#fff7ed', color: '#c2410c' }
                  : { backgroundColor: '#fefce8', color: '#a16207' }
                }
              >
                {zone.dwell.severity}
              </span>
            </InfoRow>
            <InfoRow label="Reminder Interval" noBorder>Every {zone.dwell.reminderInterval} minutes</InfoRow>
          </>
        )}
        {!zone.dwell.enabled && (
          <InfoRow label="" noBorder>
            <span className="text-xs text-gray-400">Dwell monitoring not configured.</span>
          </InfoRow>
        )}

        {/* Inactivity */}
        <SectionHeader>Inactivity Settings</SectionHeader>
        <InfoRow label="Inactivity Monitoring">
          <div className="flex items-center gap-2">
            <ToggleSwitch enabled={zone.inactivity.enabled} disabled />
            <span className="text-xs text-gray-500">{zone.inactivity.enabled ? 'Enabled' : 'Disabled'}</span>
          </div>
        </InfoRow>
        {zone.inactivity.enabled && (
          <>
            <InfoRow label="No-movement Threshold">{zone.inactivity.threshold} minutes</InfoRow>
            <InfoRow label="Escalation Rule" noBorder>{zone.inactivity.escalation}</InfoRow>
          </>
        )}
        {!zone.inactivity.enabled && (
          <InfoRow label="" noBorder>
            <span className="text-xs text-gray-400">Inactivity monitoring not configured.</span>
          </InfoRow>
        )}

        {/* Buffer */}
        <SectionHeader>Buffer Zone</SectionHeader>
        <InfoRow label="Buffer Enabled">
          <div className="flex items-center gap-2">
            <ToggleSwitch enabled={zone.buffer.enabled} disabled />
            <span className="text-xs text-gray-500">{zone.buffer.enabled ? 'Enabled' : 'Disabled'}</span>
          </div>
        </InfoRow>
        {zone.buffer.enabled && (
          <>
            <InfoRow label="Buffer Size"><RangePill value={zone.buffer.size} readOnly /></InfoRow>
            <InfoRow label="Purpose" noBorder>{zone.buffer.purpose}</InfoRow>
          </>
        )}
        {!zone.buffer.enabled && (
          <InfoRow label="" noBorder>
            <span className="text-xs text-gray-400">No buffer zone configured.</span>
          </InfoRow>
        )}

        {/* E-LOTO */}
        <SectionHeader>E-LOTO Linkage</SectionHeader>
        <InfoRow label="E-LOTO Kit" noBorder>
          {zone.eloto.linked ? (
            <div className="flex items-center gap-2">
              <span
                className="w-5 h-5 rounded flex items-center justify-center"
                style={{ backgroundColor: '#f3e8ff' }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0110 0v4"/>
                </svg>
              </span>
              <span className="font-semibold text-purple-700">{zone.eloto.kitName}</span>
            </div>
          ) : (
            <span className="text-xs text-gray-400">No E-LOTO kit linked</span>
          )}
        </InfoRow>

        {/* PTW / Activity */}
        <SectionHeader>Permit to Work / Activity</SectionHeader>
        <InfoRow label="Related PTW">
          {zone.ptw
            ? <span className="font-semibold" style={{ color: '#1565C0' }}>{zone.ptw}</span>
            : <span className="text-xs text-gray-400">None assigned</span>}
        </InfoRow>
        <InfoRow label="Activity Description" noBorder>
          <p className="text-sm text-gray-700 leading-relaxed">{zone.activityDescription}</p>
        </InfoRow>

        {/* Audit */}
        <SectionHeader>Audit</SectionHeader>
        <InfoRow label="Last Updated By" noBorder>
          <div>
            <div className="font-medium text-gray-800">{zone.lastUpdatedBy}</div>
            <div className="text-xs text-gray-400 mt-0.5">
              {new Date(zone.lastUpdatedAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}
            </div>
          </div>
        </InfoRow>

        <div className="h-6" />
      </div>
    </div>
  );
}
