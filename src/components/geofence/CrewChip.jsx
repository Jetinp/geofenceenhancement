import React from 'react';
import { CREW_MEMBERS } from '../../data/mockData';

export function CrewChip({ crewId, onRemove }) {
  const crew = CREW_MEMBERS.find(c => c.id === crewId);
  if (!crew) return null;
  return (
    <span className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-800 rounded-full px-3 py-1 text-xs font-medium">
      <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
        {crew.avatar}
      </span>
      {crew.name}
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(crewId)}
          className="ml-0.5 text-blue-500 hover:text-blue-800 transition-colors"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <path d="M6 4.586L9.293 1.293a1 1 0 111.414 1.414L7.414 6l3.293 3.293a1 1 0 01-1.414 1.414L6 7.414l-3.293 3.293a1 1 0 01-1.414-1.414L4.586 6 1.293 2.707a1 1 0 011.414-1.414L6 4.586z"/>
          </svg>
        </button>
      )}
    </span>
  );
}

export function CrewMultiSelect({ selected, onChange }) {
  const available = CREW_MEMBERS.filter(c => !selected.includes(c.id));
  const [open, setOpen] = React.useState(false);

  return (
    <div className="relative">
      <div
        className="min-h-10 border border-gray-300 rounded px-3 py-2 flex flex-wrap gap-1.5 cursor-pointer bg-white focus-within:ring-2 focus-within:ring-blue-500"
        onClick={() => setOpen(v => !v)}
      >
        {selected.map(id => (
          <CrewChip
            key={id}
            crewId={id}
            onRemove={(id) => {
              onChange(selected.filter(s => s !== id));
            }}
          />
        ))}
        {selected.length === 0 && (
          <span className="text-gray-400 text-sm py-0.5">Select crew members...</span>
        )}
        <span className="ml-auto text-gray-400 self-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </span>
      </div>
      {open && available.length > 0 && (
        <div className="absolute z-30 top-full mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-52 overflow-y-auto">
          {available.map(crew => (
            <button
              key={crew.id}
              type="button"
              className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-blue-50 text-left transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                onChange([...selected, crew.id]);
              }}
            >
              <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                {crew.avatar}
              </span>
              <div>
                <div className="text-sm font-medium text-gray-800">{crew.name}</div>
                <div className="text-xs text-gray-500">{crew.rank}</div>
              </div>
            </button>
          ))}
          {available.length === 0 && (
            <div className="px-3 py-3 text-sm text-gray-400">All crew members selected</div>
          )}
        </div>
      )}
    </div>
  );
}
