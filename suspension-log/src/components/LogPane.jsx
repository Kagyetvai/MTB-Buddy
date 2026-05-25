import { FORK_DB, SHOCK_DB } from '../data/suspensionData'
import { IconTrash, IconPin } from './Icons'

export default function LogPane({ log, onLoad, onDelete }) {
  if (log.length === 0) {
    return (
      <div className="log-empty">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="1 4 1 10 7 10"/>
          <path d="M3.51 15a9 9 0 1 0 .49-3.51"/>
        </svg>
        No setups saved yet.<br/>Fill in your settings and tap Save.
      </div>
    )
  }

  return (
    <div>
      <div className="notice">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        Tap any saved setup to reload it into the form.
      </div>
      {log.map((entry, i) => {
        const fName = entry.forkKey && FORK_DB[entry.forkKey] ? FORK_DB[entry.forkKey].name : ''
        const sName = entry.shockKey && SHOCK_DB[entry.shockKey] ? SHOCK_DB[entry.shockKey].name : ''
        return (
          <div className="log-card" key={entry.id} onClick={() => onLoad(i)}>
            <div className="log-top">
              <span className="log-title">
                Setup #{log.length - i}{entry.bike ? ` · ${entry.bike}` : ''}
              </span>
              <div className="log-meta">
                <span className="log-date">{entry.date}</span>
                <button
                  className="log-del"
                  onClick={e => { e.stopPropagation(); onDelete(entry.id) }}
                >
                  <IconTrash />
                </button>
              </div>
            </div>
            <div className="log-loc"><IconPin /> {entry.location || 'No location'}</div>
            <div className="chips">
              {entry.isEbike && <span className="chip eb">⚡ eBike</span>}
              {fName && <span className="chip hi">{fName}</span>}
              {sName && <span className="chip hi">{sName}</span>}
              {entry.fTokens > 0 && <span className="chip">F {entry.fTokens} token{entry.fTokens > 1 ? 's' : ''}</span>}
              {entry.rTokens > 0 && <span className="chip">R {entry.rTokens} token{entry.rTokens > 1 ? 's' : ''}</span>}
              {entry.fPsi  && <span className="chip">Fork: {entry.fPsi} psi</span>}
              {entry.fTravel && <span className="chip">F {entry.fTravel}mm</span>}
              {entry.rSpring ? <span className="chip">Coil: {entry.rSpring} lb/in</span> : entry.rPsi ? <span className="chip">Shock: {entry.rPsi} psi</span> : null}
              {entry.rTravel && <span className="chip">R {entry.rTravel}mm</span>}
              {(entry.tFront || entry.tRear) && <span className="chip">Tire F:{entry.tFront || '?'} R:{entry.tRear || '?'}</span>}
              {(entry.rideTags || []).map(t => <span key={t} className="chip">{t}</span>)}
            </div>
            {entry.notes && (
              <div className="log-notes">
                {entry.notes.length > 100 ? `${entry.notes.slice(0, 100)}...` : entry.notes}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
