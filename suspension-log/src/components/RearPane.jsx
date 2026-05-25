import { useState, useEffect } from 'react'
import { SHOCK_DB, makeTrunnionSizes } from '../data/suspensionData'
import SagBar from './SagBar'
import FieldRow from './FieldRow'
import PillGroup from './PillGroup'
import { IconCheck, IconChevronDown, IconAir, IconCoil } from './Icons'

const TOKEN_COUNTS = [0, 1, 2, 3]

function computeShockDefaults(d, b, sizeObj, tokens, isEbike) {
  const tokenAdj = tokens * 5
  const ebikeAdj = isEbike && d.type === 'air' ? 10 : 0
  const sagPct = (d.sagLo + d.sagHi) / 2
  const sagMm = Math.round(sizeObj.stroke * sagPct / 100)
  return {
    psi: d.type === 'air' ? Math.max(20, b.psiMid - tokenAdj + ebikeAdj) : null,
    spring: d.type === 'coil' ? b.springMid : null,
    e2e: sizeObj.e2e,
    sag: sagMm,
    stroke: sizeObj.stroke,
    hsc: b.hsc !== null ? (isEbike ? Math.max(1, b.hsc - 1) : b.hsc) : null,
    lsc: b.lsc !== null ? (isEbike ? Math.max(1, b.lsc - 1) : b.lsc) : null,
    hsr: b.hsr,
    lsr: b.lsr,
    psiNote: d.type === 'air'
      ? `Baseline ~${b.psiMid} psi${tokenAdj > 0 ? ` · −${tokenAdj} psi for ${tokens} token${tokens > 1 ? 's' : ''}` : ''}${ebikeAdj > 0 ? ` · +${ebikeAdj} psi eBike` : ''}`
      : 'Choose spring achieving 30% sag with minimal preload',
  }
}

export default function RearPane({ isEbike, fields, setFields }) {
  const [modelKey, setModelKey] = useState(fields._rModelKey || '')
  const [brIdx, setBrIdx]       = useState(fields._rBrIdx ?? -1)
  const [sizeIdx, setSizeIdx]   = useState(fields._rSizeIdx ?? -1)
  const [isTrun, setIsTrun]     = useState(fields._rIsTrun || false)
  const [tokens, setTokens]     = useState(fields._rTokens || 0)
  const [springType, setSpringType] = useState(fields._rSpringType || 'air')
  const [showBanner, setShowBanner] = useState(false)

  const d = SHOCK_DB[modelKey]
  const trunSizes = d ? makeTrunnionSizes(d.sizes) : []

  useEffect(() => {
    if (d && brIdx >= 0 && sizeIdx >= 0) {
      const sizeObj = isTrun ? trunSizes[sizeIdx] : d.sizes[sizeIdx]
      if (sizeObj) apply(d, d.br[brIdx], sizeObj, tokens)
    }
  }, [isEbike, tokens]) // eslint-disable-line

  function apply(shockData, bracket, sizeObj, toks) {
    const vals = computeShockDefaults(shockData, bracket, sizeObj, toks, isEbike)
    setFields(prev => ({
      ...prev,
      rPsi: vals.psi, rSpring: vals.spring,
      rTravel: vals.e2e, rSag: vals.sag,
      rHsc: vals.hsc, rLsc: vals.lsc, rHsr: vals.hsr, rLsr: vals.lsr,
      _rPsiNote: vals.psiNote, _rStroke: vals.stroke,
      _rModelKey: modelKey, _rBrIdx: brIdx,
      _rSizeIdx: sizeIdx, _rIsTrun: isTrun, _rTokens: toks,
      _rSpringType: shockData.type,
    }))
    setSpringType(shockData.type)
    setShowBanner(true)
  }

  function onModel(key) {
    setModelKey(key); setBrIdx(-1); setSizeIdx(-1); setIsTrun(false); setShowBanner(false)
    const shock = SHOCK_DB[key]
    if (shock) setSpringType(shock.type)
    setFields(prev => ({ ...prev, _rModelKey: key, _rBrIdx: -1, _rSizeIdx: -1 }))
  }

  function onBracket(idx) {
    setBrIdx(idx); setSizeIdx(-1); setIsTrun(false); setShowBanner(false)
    setFields(prev => ({ ...prev, _rBrIdx: idx, _rSizeIdx: -1 }))
  }

  function onSize(idx, trun) {
    setSizeIdx(idx); setIsTrun(trun)
    const sizeObj = trun ? trunSizes[idx] : d.sizes[idx]
    apply(d, d.br[brIdx], sizeObj, tokens)
  }

  function onTokens(n) {
    setTokens(n)
    setFields(prev => ({ ...prev, _rTokens: n }))
  }

  function f(key) { return fields[key] ?? '' }
  function set(key) { return val => setFields(prev => ({ ...prev, [key]: val === '' ? '' : Number(val) })) }

  const selectedSizeObj = d && sizeIdx >= 0 ? (isTrun ? trunSizes[sizeIdx] : d.sizes[sizeIdx]) : null
  const bannerText = d && brIdx >= 0 && selectedSizeObj
    ? `${d.name}${isTrun ? ' (Trunnion)' : ''} · ${d.br[brIdx].lbl} · ${selectedSizeObj.lbl}${tokens > 0 ? ` · ${tokens} token${tokens > 1 ? 's' : ''}` : ''}${isEbike ? ' · eBike' : ''} — customize below.`
    : ''

  return (
    <div>
      {/* Selector card */}
      <div className="sel-card">
        <div className="sel-row">
          <span className="sel-lbl">Shock model</span>
          <select className="sel-sel" value={modelKey} onChange={e => onModel(e.target.value)}>
            <option value="">— Select —</option>
            <optgroup label="FOX Air">
              <option value="sx2f">Fox Float X2 Factory (Air)</option>
              <option value="sxf">Fox Float X (Air)</option>
            </optgroup>
            <optgroup label="FOX Coil">
              <option value="sdhx2">Fox DHX2 (Coil)</option>
              <option value="sdhx">Fox DHX (Coil)</option>
            </optgroup>
            <optgroup label="RockShox Air">
              <option value="ssdulrc2t">RockShox Super Deluxe Ultimate RC2T (Air)</option>
              <option value="svivid">RockShox Vivid Ultimate (Air)</option>
            </optgroup>
            <optgroup label="RockShox Coil">
              <option value="ssducoil">RockShox Super Deluxe Coil Ultimate RC2T</option>
            </optgroup>
          </select>
          <IconChevronDown className="sel-arr" />
        </div>

        {d && (
          <PillGroup
            title={d.brTitle}
            items={d.br}
            selected={brIdx}
            onSelect={(i) => onBracket(i)}
            getLabel={b => b.lbl}
          />
        )}

        {d && brIdx >= 0 && (
          <div className="pills-sec" style={{ borderTop: '0.5px solid var(--b)' }}>
            <div className="pills-ttl">Standard sizes (eye-to-eye × stroke)</div>
            <div className="pills">
              {d.sizes.map((s, i) => (
                <div key={i} className={`pill${sizeIdx === i && !isTrun ? ' on' : ''}`} onClick={() => onSize(i, false)}>{s.lbl}</div>
              ))}
            </div>
            <div className="pills-ttl" style={{ marginTop: 10 }}>Trunnion sizes (e2e × stroke)</div>
            <div className="pills">
              {trunSizes.map((s, i) => (
                <div key={i} className={`pill${sizeIdx === i && isTrun ? ' on' : ''}`} onClick={() => onSize(i, true)}>{s.lbl}</div>
              ))}
            </div>
          </div>
        )}

        {d && brIdx >= 0 && sizeIdx >= 0 && d.type === 'air' && (
          <div className="token-sec">
            <div className="token-ttl">Volume spacers / tokens installed</div>
            <div className="token-sub">
              Each token removes ~5 psi from recommendation and makes the air spring
              more progressive at end stroke. Rear shocks typically accept 0–3 tokens.
            </div>
            <div className="token-pills">
              {TOKEN_COUNTS.map(n => (
                <div key={n} className={`token-pill${tokens === n ? ' on' : ''}`} onClick={() => onTokens(n)}>{n}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showBanner && (
        <div className="banner show">
          <IconCheck />
          <span>{bannerText}</span>
        </div>
      )}

      {/* Spring type */}
      <div className="sh">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v6m0 8v6"/></svg>
        Spring Type
      </div>
      <div className="spring-toggle">
        <button className={`spring-btn${springType === 'air' ? ' active' : ''}`} onClick={() => setSpringType('air')}>
          <IconAir /> Air
        </button>
        <button className={`spring-btn${springType === 'coil' ? ' active' : ''}`} onClick={() => setSpringType('coil')}>
          <IconCoil /> Coil
        </button>
      </div>

      {/* Pressure & Travel */}
      <div className="sh">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/></svg>
        Pressure &amp; Travel
      </div>
      {springType === 'air' && (
        <>
          <div className="stat-row">
            <div className="stat-card"><div className="stat-lbl">Air pressure</div><div className="stat-val">{f('rPsi') || '—'}</div><div className="stat-unit">PSI</div></div>
            <div className="stat-card"><div className="stat-lbl">Eye-to-eye</div><div className="stat-val">{f('rTravel') || '—'}</div><div className="stat-unit">mm</div></div>
          </div>
          <div className="fg">
            <FieldRow label="Air PSI" hint={fields._rPsiNote} value={f('rPsi')} onChange={set('rPsi')} unit="psi" step={1} inputMode="numeric" />
          </div>
        </>
      )}
      {springType === 'coil' && (
        <div className="fg">
          <FieldRow label="Spring rate" hint="Choose spring achieving 30% sag with minimal preload" value={f('rSpring')} onChange={set('rSpring')} unit="lb/in" step={25} />
        </div>
      )}
      <div className="fg">
        <FieldRow label="Eye-to-eye length" value={f('rTravel')} onChange={set('rTravel')} unit="mm" step={5} />
        <FieldRow label="Sag" value={f('rSag')} onChange={set('rSag')} unit="mm" step={1} />
      </div>
      <SagBar
        sag={Number(f('rSag'))}
        travel={Number(fields._rStroke || 0)}
        sagLo={d ? d.sagLo : 25}
        sagHi={d ? d.sagHi : 30}
        targetLabel={d ? d.sagTgt : 'Select shock above'}
      />

      {/* Compression */}
      <div className="sh">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
        Compression
      </div>
      <div className="fg">
        <FieldRow label="High-speed compression" hint={f('rHsc') !== null && f('rHsc') !== '' ? 'Mfr starting point · clicks from fully closed' : 'Not adjustable on this model'} value={f('rHsc')} onChange={set('rHsc')} unit="clk" />
        <FieldRow label="Low-speed compression"  hint="Mfr starting point · clicks from fully closed" value={f('rLsc')} onChange={set('rLsc')} unit="clk" />
      </div>

      {/* Rebound */}
      <div className="sh">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 14 4 19 9 24"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/></svg>
        Rebound
      </div>
      <div className="fg">
        <FieldRow label="High-speed rebound" hint={f('rHsr') !== null && f('rHsr') !== '' ? 'Mfr starting point · clicks from fully closed' : 'Not separately adjustable on this model'} value={f('rHsr')} onChange={set('rHsr')} unit="clk" />
        <FieldRow label="Low-speed rebound"  hint="Mfr starting point · clicks from fully closed" value={f('rLsr')} onChange={set('rLsr')} unit="clk" />
      </div>
    </div>
  )
}
