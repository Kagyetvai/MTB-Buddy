export default function FieldRow({ label, hint, value, onChange, unit, inputMode = 'numeric', step = 1, placeholder = '—' }) {
  return (
    <div className="fr">
      <div className="fr-lbl">
        {label}
        {hint && <div className="fr-hint">{hint}</div>}
      </div>
      <div className="fr-right">
        <input
          className={`fr-inp${value !== '' && value !== null && value !== undefined ? ' pop' : ''}`}
          type="number"
          value={value ?? ''}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          step={step}
          inputMode={inputMode}
        />
        <span className="fr-unit">{unit}</span>
      </div>
    </div>
  )
}
