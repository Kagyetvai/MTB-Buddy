import { useState, useEffect } from 'react'
import { FORK_DB } from '../data/suspensionData'
import SagBar from './SagBar'
import FieldRow from './FieldRow'
import PillGroup from './PillGroup'
import { IconBook, IconCheck, IconChevronDown } from './Icons'

const TOKEN_COUNTS = [0, 1, 2, 3, 4]

// eBike: +12 psi fork, tighten sag by 3%, -1 click compression
// Tokens: -5 psi per token (RockShox/Fox official guidance)
function computeDefaults(d, b, travel, tokens, isEbike) {
  const psiMid = Math.round((b.psiLo + b.psiHi) / 2)
  const tokenAdj = tokens * 5
  const ebikeAdj = isEbike ? 12 : 0
  const finalPsi = Math.max(20, psiMid - tokenAdj + ebikeAdj)
  const sagPct = ((d.sagLo + d.sagHi) / 2) - (isEbike ? 3 : 0)
  const sagMm = Math.round(travel * sagPct / 100)
  return {
    psi: finalPsi,
    travel,
    sag: sagMm,
    hsc: b.hsc !== null ? (isEbike ? Math.max(1, b.hsc - 1) : b.hsc) : null,
    lsc: b.lsc !== null ? (isEbike ? Math.max(1, b.lsc - 1) : b.lsc) : null,
    hsr: b.hsr,
    lsr: b.lsr,
    psiNote: `Range ${b.psiLo}–${b.psiHi} psi${tokenAdj > 0 ? ` · −${tokenAdj} psi for ${tokens} token${tokens > 1 ? 's' : ''}` : ''}${isEbike ? ` · +${ebikeAdj} psi eBike` : ''}`,
  }
}

export default function FrontPane({ isEbike, fields, setFields }) {
  const [modelKey, setModelKey] = useState(fields._fModelKey || '')
  const [wtIdx, setWtIdx]       = useState(fields._fWtIdx ?? -1)
  const [tvMm, setTvMm]         = useState(fields._fTvMm || 0)
  const [tokens, setTokens]     = useState(fields._fTokens || 0)
  const [showBanner, setShowBanner] = useState(false)

  const d = FORK_DB[modelKey]

  // Re-apply when eBike or tokens change after a full selection
  useEffect(() => {
    if (d && wtIdx >= 0 && tvMm > 0) apply(d, d.wt[wtIdx], tvMm, tokens)
  }, [isEbike, tokens]) // eslint-disable-line

  function apply(forkData, bracket, travel, toks) {
    const vals = computeDefaults(forkData, bracket, travel, toks, isEbike)
    setFields(prev => ({
      ...prev,
      fPsi: vals.psi, fTravel: vals.travel, fSag: vals.sag,
      fHsc: vals.hsc, fLsc: vals.lsc, fHsr: vals.hsr, fLsr: vals.lsr,
      _fPsiNote: vals.psiNote,
      _fModelKey: modelKey, _fWtIdx: wtIdx, _fTvMm: travel, _fTokens: toks,
    }))
    setShowBanner(true)
  }

  function onModel(key) {
    setModelKey(key); setWtIdx(-1); setTvMm(0); setShowBanner(false)
    setFields(prev => ({ ...prev, _fModelKey: key, _fWtIdx: -1, _fTvMm: 0 }))
  }

  function onWt(idx) {
    setWtIdx(idx); setTvMm(0); setShowBanner(false)
    setFields(prev => ({ ...prev, _fWtIdx: idx, _fTvMm: 0 }))
  }

  function onTravel(mm) {
    setTvMm(mm)
    apply(d, d.wt[wtIdx], mm, tokens)
  }

  function onTokens(n) {
    setTokens(n)
    setFields(prev => ({ ...prev, _fTokens: n }))
  }

  function f(key) { return fields[key] ?? '' }
  function set(key) { return val => setFields(prev => ({ ...prev, [key]: val === '' ? '' : Number(val) })) }
  function sagLo() { return d ? d.sagLo : 20 }
  function sagHi() { return d ? d.sagHi : 30 }

  const bannerText = d && wtIdx >= 0 && tvMm > 0
    ? `${d.name} · ${d.wt[wtIdx].lbl} · ${tvMm}mm${tokens > 0 ? ` · ${tokens} token${tokens > 1 ? 's' : ''}` : ''}${isEbike ? ' · eBike' : ''} — customize below.`
    : ''

  return (
    <div>
      {/* Selector card */}
      <div className="sel-card">
        <div className="sel-row">
          <span className="sel-lbl">Fork model</span>
          <select className="sel-sel" value={modelKey} onChange={e => onModel(e.target.value)}>
            <option value="">— Select —</option>
            <optgroup label="FOX">
              <option value="fox38">Fox 38 (GRIP2 / GRIP X2)</option>
              <option value="fox36">Fox 36 (GRIP2 / GRIP X2)</option>
            </optgroup>
            <optgroup label="RockShox">
              <option value="rszeb">RockShox ZEB (Charger 3 RC2)</option>
              <option value="rslyrik">RockShox Lyrik (Charger 3 RC2)</option>
              <option value="rspike">RockShox Pike (Charger 3 RC2)</option>
            </optgroup>
          </select>
          <IconChevronDown className="sel-arr" />
        </div>

        {d && (
          <PillGroup
            title="Rider weight (with gear)"
            items={d.wt}
            selected={wtIdx}
            onSelect={(i) => onWt(i)}
            getLabel={b => b.lbl}
          />
        )}

        {d && wtIdx >= 0 && (
          <PillGroup
            title="Fork travel"
            items={d.travel}
            selected={d.travel.indexOf(tvMm)}
            onSelect={(_, mm) => onTravel(mm)}
            getLabel={mm => `${mm} mm`}
          />
        )}

        {d && wtIdx >= 0 && tvMm > 0 && (
          <div className="token-sec">
            <div className="token-ttl">Bottomless tokens installed</div>
            <div className="token-sub">
              Each token removes ~5 psi from starting recommendation and increases
              end-stroke progressiveness. Tokens don't change initial sag feel —
              they prevent bottom-out on big hits.
            </div>
            <div className="token-pills">
              {TOKEN_COUNTS.map(n => (
                <div
                  key={n}
                  className={`token-pill${tokens === n ? ' on' : ''}`}
                  onClick={() => onTokens(n)}
                >
                  {n}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Banner */}
      {showBanner && (
        <div className="banner show">
          <IconCheck />
          <span>{bannerText}</span>
        </div>
      )}

      {/* Air & Travel */}
      <div className="sh mt0">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/></svg>
        Air &amp; Travel
      </div>
      <div className="stat-row">
        <div className="stat-card"><div className="stat-lbl">Air pressure</div><div className="stat-val">{f('fPsi') || '—'}</div><div className="stat-unit">PSI</div></div>
        <div className="stat-card"><div className="stat-lbl">Travel</div><div className="stat-val">{f('fTravel') || '—'}</div><div className="stat-unit">mm</div></div>
      </div>
      <div className="fg">
        <FieldRow label="Air PSI" hint={fields._fPsiNote} value={f('fPsi')} onChange={set('fPsi')} unit="psi" inputMode="decimal" step={1} />
        <FieldRow label="Travel" value={f('fTravel')} onChange={set('fTravel')} unit="mm" step={5} />
        <FieldRow label="Sag" value={f('fSag')} onChange={set('fSag')} unit="mm" step={1} />
      </div>
      <SagBar sag={Number(f('fSag'))} travel={Number(f('fTravel'))} sagLo={sagLo()} sagHi={sagHi()} targetLabel={d ? d.sagTgt : 'Select fork above'} />

      {/* Compression */}
      <div className="sh">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
        Compression
      </div>
      <div className="fg">
        <FieldRow label="High-speed compression" hint="Mfr starting point · clicks out from fully closed" value={f('fHsc')} onChange={set('fHsc')} unit="clk" />
        <FieldRow label="Low-speed compression"  hint="Mfr starting point · clicks out from fully closed" value={f('fLsc')} onChange={set('fLsc')} unit="clk" />
      </div>

      {/* Rebound */}
      <div className="sh">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 14 4 19 9 24"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/></svg>
        Rebound
      </div>
      <div className="fg">
        <FieldRow label="High-speed rebound" hint={f('fHsr') !== null && f('fHsr') !== '' ? 'Mfr starting point · clicks out from fully closed' : 'Not separately adjustable on this model'} value={f('fHsr')} onChange={set('fHsr')} unit="clk" />
        <FieldRow label="Low-speed rebound"  hint="Mfr starting point · clicks out from fully closed" value={f('fLsr')} onChange={set('fLsr')} unit="clk" />
      </div>
    </div>
  )
}
