import React, { useState } from 'react';
import RangePill from './RangePill';
import ToggleSwitch from './ToggleSwitch';
import { CrewMultiSelect, CrewChip } from './CrewChip';
import { CREW_MEMBERS, PTW_OPTIONS, ELOTO_OPTIONS, ZONE_OPTIONS } from '../../data/mockData';

const INITIAL_FORM = {
  name: '',
  zone: '',
  range: 'Medium',
  dwellTime: '',
  allowedCrew: [],
  alertForAllowed: false,
  ptw: '',
  activityDescription: '',
  elotoContext: '',
};

function StepIndicator({ current, total }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <React.Fragment key={i}>
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors
            ${i + 1 < current ? 'bg-blue-700 border-blue-700 text-white' : i + 1 === current ? 'bg-white border-blue-700 text-blue-700' : 'bg-white border-gray-300 text-gray-400'}`}>
            {i + 1 < current ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            ) : i + 1}
          </div>
          {i < total - 1 && (
            <div className={`flex-1 h-0.5 w-12 ${i + 1 < current ? 'bg-blue-700' : 'bg-gray-200'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function BeaconTypeCard({ type, title, description, icon, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        flex-1 rounded-xl border-2 p-6 text-left transition-all duration-150 hover:shadow-lg
        ${selected ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-gray-200 bg-white hover:border-blue-300'}
      `}
    >
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${selected ? 'bg-blue-600' : 'bg-gray-100'}`}>
        {icon}
      </div>
      <div className="font-bold text-gray-900 text-base mb-1.5">{title}</div>
      <div className="text-sm text-gray-500 leading-relaxed">{description}</div>
      {selected && (
        <div className="mt-3 inline-flex items-center gap-1 text-blue-700 text-xs font-semibold">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Selected
        </div>
      )}
    </button>
  );
}

function FormGroup({ label, required, hint, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  );
}

function SummaryRow({ label, children }) {
  return (
    <div className="flex gap-4 py-2.5 border-b border-gray-100 last:border-b-0">
      <span className="text-xs text-gray-500 w-44 shrink-0 pt-0.5">{label}</span>
      <div className="text-sm text-gray-900 flex-1">{children}</div>
    </div>
  );
}

export default function CreateGeofenceDrawer({ onClose, onSave }) {
  const [step, setStep] = useState(1);
  const [beaconType, setBeaconType] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);

  const update = (key, value) => setForm(f => ({ ...f, [key]: value }));

  const isStep2Valid = form.name.trim() && form.zone && form.dwellTime;

  const handleSave = (publish) => {
    onSave({ ...form, beaconType, status: publish ? 'Active' : 'Draft' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div className="flex-1 bg-black/40" onClick={onClose} />

      {/* Drawer */}
      <div className="w-full max-w-2xl bg-white flex flex-col h-full shadow-2xl overflow-hidden">
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white shrink-0" style={{ borderBottom: '1px solid #E2ECF7' }}>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Create Geofence Zone</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {step === 1 && 'Step 1 of 3 — Choose beacon type'}
              {step === 2 && `Step 2 of 3 — Configure ${beaconType === 'fixed' ? 'Fixed Beacon' : 'Portable / E-LOTO'} zone`}
              {step === 3 && 'Step 3 of 3 — Review and save'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <StepIndicator current={step} total={3} />
            <button onClick={onClose} className="text-gray-400 hover:text-gray-700 p-1 rounded transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">

          {/* STEP 1 */}
          {step === 1 && (
            <div>
              <p className="text-sm text-gray-600 mb-6">
                Choose the type of beacon that will define this geofence zone. Fixed beacons are permanently installed; portable beacons move with equipment or work sites.
              </p>
              <div className="flex gap-4">
                <BeaconTypeCard
                  type="fixed"
                  title="Fixed Beacon"
                  selected={beaconType === 'fixed'}
                  onClick={() => setBeaconType('fixed')}
                  description="For permanent physical locations — engine rooms, pump rooms, cargo holds. Beacons are mounted in place and define a static geofence area."
                  icon={
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={beaconType === 'fixed' ? 'white' : '#1976D2'} strokeWidth="1.8">
                      <circle cx="12" cy="12" r="3"/>
                      <path d="M6.343 6.343a8 8 0 000 11.314M17.657 6.343a8 8 0 010 11.314M3.515 3.515a12 12 0 000 16.97M20.485 3.515a12 12 0 010 16.97"/>
                    </svg>
                  }
                />
                <BeaconTypeCard
                  type="portable"
                  title="Portable Beacon / E-LOTO"
                  selected={beaconType === 'portable'}
                  onClick={() => setBeaconType('portable')}
                  description="For temporary work areas or equipment lockouts. The beacon travels with the work site — ideal for confined space entry, E-LOTO isolation, or deck operations."
                  icon={
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={beaconType === 'portable' ? 'white' : '#7c3aed'} strokeWidth="1.8">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0110 0v4"/>
                    </svg>
                  }
                />
              </div>
              {beaconType && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100 text-sm text-blue-800">
                  {beaconType === 'fixed'
                    ? 'Fixed zones use installed infrastructure and provide consistent, reliable coverage. Best for high-risk permanent areas like engine rooms and pump rooms.'
                    : 'Portable zones follow the work site. When linked with E-LOTO, the geofence activates alongside the isolation kit, adding an electronic safety layer to physical lockout.'}
                </div>
              )}
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-5">
              <FormGroup label="Geofence Name" required>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Engine Room — Lower Platform"
                  value={form.name}
                  onChange={e => update('name', e.target.value)}
                />
              </FormGroup>

              <FormGroup label="Select Zone" required hint="The physical vessel area this geofence protects.">
                <select className="form-select" value={form.zone} onChange={e => update('zone', e.target.value)}>
                  <option value="">— Select a zone —</option>
                  {ZONE_OPTIONS.map(z => <option key={z} value={z}>{z}</option>)}
                </select>
              </FormGroup>

              <FormGroup
                label={beaconType === 'portable' ? 'E-LOTO Range' : 'Zone Range'}
                hint={
                  form.range === 'Small' ? 'Small — tight trigger radius, ~3–5m. Best for precise door-level entry/exit.' :
                  form.range === 'Medium' ? 'Medium — balanced detection, ~8–12m. Recommended for most enclosed spaces.' :
                  'Large — broader range, ~15–20m. Use for open areas or when earlier warning is needed.'
                }
              >
                <RangePill value={form.range} onChange={v => update('range', v)} />
              </FormGroup>

              <FormGroup label="Max Dwell Time" required hint="Maximum allowed time inside this zone before an alert is raised.">
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    className="form-input w-28"
                    placeholder="e.g. 60"
                    value={form.dwellTime}
                    onChange={e => update('dwellTime', e.target.value)}
                  />
                  <span className="text-sm text-gray-500">minutes</span>
                </div>
              </FormGroup>

              <FormGroup label="Allowed Crew Members" hint="Only these crew members may enter without triggering an unauthorised alert.">
                <CrewMultiSelect selected={form.allowedCrew} onChange={v => update('allowedCrew', v)} />
              </FormGroup>

              <FormGroup label="Alert for Allowed Crew">
                <div className="flex items-center gap-3 mt-1">
                  <ToggleSwitch enabled={form.alertForAllowed} onChange={v => update('alertForAllowed', v)} />
                  <span className="text-sm text-gray-600">
                    {form.alertForAllowed ? 'Yes — authorised entries also generate a log alert' : 'No — only unauthorised entries trigger alerts'}
                  </span>
                </div>
              </FormGroup>

              <FormGroup label="Related PTW" hint="Link a Permit to Work if this zone requires formal work authorisation.">
                <select className="form-select" value={form.ptw} onChange={e => update('ptw', e.target.value)}>
                  <option value="">— None —</option>
                  {PTW_OPTIONS.map(p => <option key={p.id} value={p.label}>{p.label}</option>)}
                </select>
              </FormGroup>

              <FormGroup label="Activity Description" hint="Describe the purpose of this geofence for safety records.">
                <textarea
                  className="form-input resize-none"
                  rows={3}
                  placeholder="Describe the activity or hazard this geofence monitors..."
                  value={form.activityDescription}
                  onChange={e => update('activityDescription', e.target.value)}
                />
              </FormGroup>

              {beaconType === 'portable' && (
                <FormGroup label="Link E-LOTO Context" hint="Optional — associate this zone with an active E-LOTO isolation kit.">
                  <select className="form-select" value={form.elotoContext} onChange={e => update('elotoContext', e.target.value)}>
                    <option value="">— None —</option>
                    {ELOTO_OPTIONS.map(l => <option key={l.id} value={l.label}>{l.label}</option>)}
                  </select>
                </FormGroup>
              )}
            </div>
          )}

          {/* STEP 3 — Review */}
          {step === 3 && (
            <div>
              <div className="mb-4 p-4 rounded-lg border border-blue-100 bg-blue-50 text-sm text-blue-800 flex items-start gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                Review your geofence configuration before saving. You can go back to make changes.
              </div>

              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Zone Details</span>
                </div>
                <div className="px-4">
                  <SummaryRow label="Beacon Type">
                    <span className="capitalize">{beaconType === 'fixed' ? 'Fixed Beacon' : 'Portable Beacon / E-LOTO'}</span>
                  </SummaryRow>
                  <SummaryRow label="Geofence Name">
                    <span className="font-medium">{form.name || '—'}</span>
                  </SummaryRow>
                  <SummaryRow label="Zone">
                    {form.zone || '—'}
                  </SummaryRow>
                  <SummaryRow label="Range">
                    <span className="inline-flex items-center px-2.5 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">{form.range}</span>
                  </SummaryRow>
                  <SummaryRow label="Max Dwell Time">
                    {form.dwellTime ? `${form.dwellTime} minutes` : '—'}
                  </SummaryRow>
                  <SummaryRow label="Alert for Allowed Crew">
                    {form.alertForAllowed ? 'Yes' : 'No'}
                  </SummaryRow>
                  <SummaryRow label="Allowed Crew Members">
                    {form.allowedCrew.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {form.allowedCrew.map(id => <CrewChip key={id} crewId={id} />)}
                      </div>
                    ) : <span className="text-gray-400 text-xs">All crew (open access)</span>}
                  </SummaryRow>
                  <SummaryRow label="Related PTW">
                    {form.ptw ? <span className="text-blue-700 font-medium">{form.ptw}</span> : <span className="text-gray-400 text-xs">None</span>}
                  </SummaryRow>
                  {beaconType === 'portable' && (
                    <SummaryRow label="E-LOTO Context">
                      {form.elotoContext ? <span className="text-purple-700 font-medium">{form.elotoContext}</span> : <span className="text-gray-400 text-xs">None</span>}
                    </SummaryRow>
                  )}
                  <SummaryRow label="Activity Description">
                    {form.activityDescription || <span className="text-gray-400 text-xs">—</span>}
                  </SummaryRow>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 shrink-0 flex items-center justify-between">
          <div>
            {step > 1 && (
              <button onClick={() => setStep(s => s - 1)} className="btn-ghost">
                ← Back
              </button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            {step === 1 && (
              <button
                disabled={!beaconType}
                onClick={() => setStep(2)}
                className={`btn-primary ${!beaconType ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Next: Configure Zone →
              </button>
            )}
            {step === 2 && (
              <button
                disabled={!isStep2Valid}
                onClick={() => setStep(3)}
                className={`btn-primary ${!isStep2Valid ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Next: Review →
              </button>
            )}
            {step === 3 && (
              <>
                <button onClick={() => handleSave(false)} className="btn-secondary">
                  Save as Draft
                </button>
                <button onClick={() => handleSave(true)} className="btn-primary">
                  Publish Zone
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
