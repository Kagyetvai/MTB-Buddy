import React from 'react';

/* ─── Pill selector ─────────────────────────────────────────── */
export function Pills({ items, selected, onSelect, getLabel }) {
  return (
    <div className="pills">
      {items.map((item, i) => {
        const label = getLabel ? getLabel(item) : item;
        const isOn = selected === i || selected === item;
        return (
          <button
            key={i}
            className={`pill${isOn ? ' on' : ''}`}
            onClick={() => onSelect(item, i)}
            type="button"
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

/* ─── Section header ─────────────────────────────────────────── */
export function SectionHeader({ icon: Icon, children, className = '' }) {
  return (
    <div className={`sh ${className}`}>
      {Icon && <Icon size={13} strokeWidth={2.5} />}
      {children}
    </div>
  );
}

/* ─── Field row ──────────────────────────────────────────────── */
export function FieldRow({ label, hint, unit, children }) {
  return (
    <div className="fr">
      <div className="fr-lbl">
        {label}
        {hint && <div className="fr-hint">{hint}</div>}
      </div>
      <div className="fr-right">
        {children}
        {unit && <span className="fr-unit">{unit}</span>}
      </div>
    </div>
  );
}

/* ─── Number input ───────────────────────────────────────────── */
export function NumInput({ id, value, onChange, step = 1, inputMode = 'numeric', placeholder = '—' }) {
  return (
    <input
      className={`fr-inp${value ? ' pop' : ''}`}
      type="number"
      id={id}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
      step={step}
      inputMode={inputMode}
      placeholder={placeholder}
    />
  );
}

/* ─── Stat card ──────────────────────────────────────────────── */
export function StatCard({ label, value, unit }) {
  return (
    <div className="stat-card">
      <div className="stat-lbl">{label}</div>
      <div className="stat-val">{value ?? '—'}</div>
      <div className="stat-unit">{unit}</div>
    </div>
  );
}

/* ─── Sag bar ────────────────────────────────────────────────── */
export function SagBar({ sagMm, travel, sagLo, sagHi, targetLabel }) {
  const pct = travel ? Math.max(0, Math.min(100, Math.round((sagMm / travel) * 100))) : 0;
  const color =
    pct < sagLo ? '#E24B4A' : pct > sagHi ? '#E8621A' : '#1D9E75';
  return (
    <div className="sag-wrap">
      <span className="sag-lbl">Sag</span>
      <div className="sag-track">
        <div
          className="sag-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <div>
        <div className="sag-pct">{sagMm ? `${pct}%` : '—'}</div>
        <div className="sag-tgt">{targetLabel || 'Select component above'}</div>
      </div>
    </div>
  );
}

/* ─── Banner ─────────────────────────────────────────────────── */
export function Banner({ show, children }) {
  if (!show) return null;
  return (
    <div className="banner show">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
        <polyline points="20 6 9 17 4 12" />
      </svg>
      <span>{children}</span>
    </div>
  );
}

/* ─── Group select ───────────────────────────────────────────── */
export function GroupSelect({ id, value, onChange, placeholder, groups }) {
  return (
    <div className="sel-row">
      <span className="sel-lbl">{placeholder}</span>
      <select className="sel-sel" id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">— Select —</option>
        {groups.map((g) => (
          <optgroup key={g.group} label={g.group}>
            {g.items.map((item) => (
              <option key={item.value} value={item.value}>{item.label}</option>
            ))}
          </optgroup>
        ))}
      </select>
      <svg className="sel-arr" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}

/* ─── Token picker ───────────────────────────────────────────── */
export function TokenPicker({ tokens, onChange, max = 4, label, subtext }) {
  return (
    <div className="token-sec">
      <div className="token-ttl">{label}</div>
      {subtext && <div className="token-sub">{subtext}</div>}
      <div className="token-pills">
        {Array.from({ length: max + 1 }, (_, i) => (
          <button
            key={i}
            type="button"
            className={`token-pill${tokens === i ? ' on' : ''}`}
            onClick={() => onChange(i)}
          >
            {i}
          </button>
        ))}
      </div>
    </div>
  );
}
