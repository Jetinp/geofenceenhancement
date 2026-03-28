import React, { useState } from 'react';

const RECENT_BROADCASTS = [
  {
    id: 1,
    title: 'Mooring Station Muster',
    message: 'All deck crew report to mooring stations immediately. Port arrival in 30 minutes.',
    sender: 'Fatima Al-Rashid',
    time: '06:00',
    recipients: 'Deck Crew (3)',
    priority: 'Urgent',
  },
  {
    id: 2,
    title: 'Safety Drill Reminder',
    message: 'Fire drill scheduled for 14:00 today. All crew to muster at assembly stations.',
    sender: 'Jason Harris',
    time: 'Yesterday',
    recipients: 'All Crew (8)',
    priority: 'Normal',
  },
  {
    id: 3,
    title: 'Engine Room Entry Notice',
    message: 'Hot work PTW-002 active in engine room until 18:00. Observe all fire precautions.',
    sender: 'John Smith',
    time: 'Yesterday',
    recipients: 'All Crew (8)',
    priority: 'Normal',
  },
];

const PRIORITIES = ['Normal', 'Urgent', 'Emergency'];

const PRIORITY_STYLES = {
  Normal:    { active: { border: '1.5px solid #1565C0', color: '#1565C0', backgroundColor: '#EFF6FF' },
               idle:   { border: '1.5px solid #E2ECF7', color: '#94a3b8', backgroundColor: '#fff' } },
  Urgent:    { active: { border: '1.5px solid #f97316', color: '#c2410c', backgroundColor: '#fff7ed' },
               idle:   { border: '1.5px solid #E2ECF7', color: '#94a3b8', backgroundColor: '#fff' } },
  Emergency: { active: { border: '1.5px solid #ef4444', color: '#b91c1c', backgroundColor: '#fef2f2' },
               idle:   { border: '1.5px solid #E2ECF7', color: '#94a3b8', backgroundColor: '#fff' } },
};

function SectionLabel({ children }) {
  return (
    <span
      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
      style={{ color: '#94a3b8' }}
    >
      {children}
    </span>
  );
}

export default function BroadcastPanel() {
  const [message,   setMessage]   = useState('');
  const [title,     setTitle]     = useState('');
  const [priority,  setPriority]  = useState('Normal');

  return (
    <div className="flex flex-1 overflow-hidden" style={{ backgroundColor: '#E8F2FB' }}>

      {/* ── Compose panel ── */}
      <div
        className="shrink-0 bg-white flex flex-col overflow-y-auto"
        style={{ width: 360, borderRight: '1px solid #E2ECF7' }}
      >
        {/* Header */}
        <div className="px-5 py-4 shrink-0" style={{ borderBottom: '1px solid #E2ECF7' }}>
          <h3 className="font-bold text-gray-900" style={{ fontSize: 14 }}>New Broadcast</h3>
          <p className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>Send a message to selected crew members</p>
        </div>

        <div className="flex flex-col gap-4 px-5 py-4 flex-1">
          {/* Priority */}
          <div>
            <SectionLabel>Priority</SectionLabel>
            <div className="flex gap-2">
              {PRIORITIES.map(p => {
                const isActive = priority === p;
                return (
                  <button
                    key={p}
                    onClick={() => setPriority(p)}
                    className="flex-1 py-2 text-xs font-semibold rounded transition-colors"
                    style={isActive ? PRIORITY_STYLES[p].active : PRIORITY_STYLES[p].idle}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recipients */}
          <div>
            <SectionLabel>Recipients</SectionLabel>
            <select
              className="w-full text-sm rounded px-3 py-2 focus:outline-none focus:ring-1"
              style={{ border: '1px solid #E2ECF7', backgroundColor: '#F8FAFD', color: '#374151' }}
            >
              <option>All Crew (8)</option>
              <option>Deck Crew</option>
              <option>Engineering Crew</option>
              <option>Watch Officers</option>
              <option>Select individuals...</option>
            </select>
          </div>

          {/* Subject */}
          <div>
            <SectionLabel>Subject</SectionLabel>
            <input
              className="w-full text-sm rounded px-3 py-2 focus:outline-none focus:ring-1"
              style={{ border: '1px solid #E2ECF7', backgroundColor: '#F8FAFD', color: '#374151' }}
              placeholder="Broadcast subject..."
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>

          {/* Message */}
          <div className="flex-1 flex flex-col">
            <SectionLabel>Message</SectionLabel>
            <textarea
              className="flex-1 text-sm rounded px-3 py-2 resize-none focus:outline-none focus:ring-1"
              style={{ border: '1px solid #E2ECF7', backgroundColor: '#F8FAFD', color: '#374151', minHeight: 120 }}
              placeholder="Type your message to crew..."
              value={message}
              onChange={e => setMessage(e.target.value)}
            />
          </div>

          {/* Send button */}
          <button
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded text-sm font-semibold text-white transition-colors"
            style={{ backgroundColor: '#1565C0' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1251A0'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#1565C0'}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
            Send Broadcast
          </button>
        </div>
      </div>

      {/* ── History panel ── */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <div className="mb-3 flex items-center justify-between">
          <span
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: '#94a3b8' }}
          >
            Recent Broadcasts
          </span>
          <span className="text-xs" style={{ color: '#94a3b8' }}>
            {RECENT_BROADCASTS.length} messages
          </span>
        </div>

        <div className="space-y-2.5">
          {RECENT_BROADCASTS.map(b => (
            <div
              key={b.id}
              className="rounded-lg p-4"
              style={{ backgroundColor: '#fff', border: '1px solid #E2ECF7' }}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-semibold text-gray-900" style={{ fontSize: 13 }}>{b.title}</span>
                    {b.priority === 'Urgent' && (
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: '#fff7ed', color: '#c2410c' }}
                      >
                        Urgent
                      </span>
                    )}
                    {b.priority === 'Emergency' && (
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: '#fef2f2', color: '#b91c1c' }}
                      >
                        Emergency
                      </span>
                    )}
                  </div>
                  <div className="text-xs" style={{ color: '#94a3b8' }}>
                    {b.sender} · {b.recipients} · {b.time}
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#4b5563' }}>{b.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
