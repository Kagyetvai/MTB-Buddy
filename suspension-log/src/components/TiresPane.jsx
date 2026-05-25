import FieldRow from './FieldRow'

const RIDE_TYPES = ['Enduro', 'DH', 'Trail', 'XC', 'Road', 'Gravel', 'Park', 'Bikepacking']

export default function TiresPane({ fields, setFields, onSave }) {
  function f(key) { return fields[key] ?? '' }
  function set(key) { return val => setFields(prev => ({ ...prev, [key]: val })) }
  function setNum(key) { return val => setFields(prev => ({ ...prev, [key]: val === '' ? '' : Number(val) })) }

  function toggleTag(tag) {
    const current = fields.rideTags || []
    const next = current.includes(tag) ? current.filter(t => t !== tag) : [...current, tag]
    setFields(prev => ({ ...prev, rideTags: next }))
  }

  return (
    <div>
      {/* Tire pressure */}
      <div className="sh mt0">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
        Tire Pressure
      </div>
      <div className="stat-row">
        <div className="stat-card"><div className="stat-lbl">Front</div><div className="stat-val">{f('tFront') || '—'}</div><div className="stat-unit">PSI</div></div>
        <div className="stat-card"><div className="stat-lbl">Rear</div><div className="stat-val">{f('tRear') || '—'}</div><div className="stat-unit">PSI</div></div>
      </div>
      <div className="fg">
        <FieldRow label="Front tire PSI" value={f('tFront')} onChange={setNum('tFront')} unit="psi" step={0.5} inputMode="decimal" />
        <FieldRow label="Rear tire PSI"  value={f('tRear')}  onChange={setNum('tRear')}  unit="psi" step={0.5} inputMode="decimal" />
      </div>

      {/* Location */}
      <div className="sh">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        Ride Location
      </div>
      <div className="fg">
        <div className="loc-row">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <input
            className="loc-inp"
            type="text"
            placeholder="Trail name or location…"
            autoComplete="off"
            value={f('location')}
            onChange={e => set('location')(e.target.value)}
          />
        </div>
      </div>

      {/* Ride type */}
      <div className="sh">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
        Ride Type
      </div>
      <div className="tag-row">
        {RIDE_TYPES.map(tag => (
          <div
            key={tag}
            className={`tag${(fields.rideTags || []).includes(tag) ? ' active' : ''}`}
            onClick={() => toggleTag(tag)}
          >
            {tag}
          </div>
        ))}
      </div>

      {/* Notes */}
      <div className="sh">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        Notes
      </div>
      <textarea
        className="notes-inp"
        rows={4}
        placeholder="Conditions, feedback, changes made…"
        value={f('notes')}
        onChange={e => set('notes')(e.target.value)}
      />

      <button className="save-btn" onClick={onSave}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4h10l4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="14 2 14 8 6 8"/><circle cx="12" cy="15" r="2"/></svg>
        Save this setup
      </button>
    </div>
  )
}
