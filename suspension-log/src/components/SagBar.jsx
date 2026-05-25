export default function SagBar({ sag, travel, sagLo = 20, sagHi = 30, targetLabel = 'Select component above' }) {
  const pct = travel > 0 && sag > 0
    ? Math.max(0, Math.min(100, Math.round((sag / travel) * 100)))
    : null

  const color = pct === null
    ? 'transparent'
    : pct < sagLo
    ? 'var(--rd)'
    : pct > sagHi
    ? 'var(--or)'
    : 'var(--gn)'

  return (
    <div className="sag-wrap">
      <span className="sag-lbl">Sag</span>
      <div className="sag-track">
        <div
          className="sag-fill"
          style={{ width: pct !== null ? `${pct}%` : '0%', background: color }}
        />
      </div>
      <div>
        <div className="sag-pct">{pct !== null ? `${pct}%` : '—'}</div>
        <div className="sag-tgt">{targetLabel}</div>
      </div>
    </div>
  )
}
