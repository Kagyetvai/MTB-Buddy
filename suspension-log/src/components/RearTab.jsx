import React, { useState, useEffect } from 'react';
import { SHOCKS, SHOCK_OPTIONS, makeTrunnionSizes } from '../data/shocks';
import { buildShockRecommendation } from '../utils/tuning';
import {
  GroupSelect, Pills, TokenPicker, Banner,
  SectionHeader, FieldRow, NumInput, StatCard, SagBar,
} from './ui';

export default function RearTab({ isEbike }) {
  const [modelKey, setModelKey]   = useState('');
  const [brIdx, setBrIdx]         = useState(-1);
  const [sizeObj, setSizeObj]     = useState(null);
  const [tokens, setTokens]       = useState(0);
  const [springType, setSpringType] = useState('air');

  // Form values
  const [psi, setPsi]           = useState('');
  const [springRate, setSpringRate] = useState('');
  const [e2e, setE2e]           = useState('');
  const [sag, setSag]           = useState('');
  const [hsc, setHsc]           = useState('');
  const [lsc, setLsc]           = useState('');
  const [hsr, setHsr]           = useState('');
  const [lsr, setLsr]           = useState('');
  const [hints, setHints]       = useState({});
  const [bannerText, setBannerText] = useState('');
  const [currentStroke, setCurrentStroke] = useState(null);

  const shockData = modelKey ? SHOCKS[modelKey] : null;

  useEffect(() => {
    if (shockData && brIdx >= 0 && sizeObj) apply();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEbike, tokens]);

  function handleModel(key) {
    setModelKey(key); setBrIdx(-1); setSizeObj(null); setTokens(0); setBannerText('');
    if (key && SHOCKS[key]) {
      setSpringType(SHOCKS[key].type === 'coil' ? 'coil' : 'air');
    }
  }

  function handleBracket(_, idx) {
    setBrIdx(idx); setSizeObj(null); setBannerText('');
  }

  function handleSize(obj) {
    setSizeObj(obj);
    apply(obj);
  }

  function apply(size = sizeObj) {
    if (!shockData || brIdx < 0 || !size) return;
    const rec = buildShockRecommendation({ shockData, bracketIdx: brIdx, sizeObj: size, tokens, isEbike });
    setCurrentStroke(size.stroke);
    setE2e(size.e2e);
    setSag(rec.sag);
    if (shockData.type === 'air') { setPsi(rec.psi); setSpringRate(''); }
    else { setSpringRate(rec.springRate); setPsi(''); }
    setHsc(rec.hsc ?? ''); setLsc(rec.lsc ?? '');
    setHsr(rec.hsr ?? ''); setLsr(rec.lsr ?? '');

    const b = shockData.br[brIdx];
    const psiNote = shockData.type === 'air'
      ? `Baseline ~${b.psiMid} psi${rec.tokenAdj > 0 ? ` · −${rec.tokenAdj} psi for ${tokens} token${tokens > 1 ? 's' : ''}` : ''}${rec.ebikeAdj > 0 ? ` · +${rec.ebikeAdj} psi eBike` : ''}`
      : 'Select spring achieving 30% sag with minimal preload';
    setHints({
      psi: psiNote,
      spring: 'Choose spring that achieves 30% sag with 0–8 clicks preload',
      hsc: b.hsc !== null ? (isEbike ? 'eBike adj · ' : '') + 'Mfr starting point · clicks from fully closed' : 'Not adjustable on this model',
      lsc: (isEbike ? 'eBike adj · ' : '') + 'Mfr starting point · clicks from fully closed',
      lsr: 'Mfr starting point · clicks from fully closed',
      hsr: b.hsr !== null ? 'Mfr starting point · clicks from fully closed' : 'Not separately adjustable on this model',
    });
    const tokTxt = tokens > 0 ? ` · ${tokens} token${tokens > 1 ? 's' : ''}` : '';
    const ebTxt  = isEbike ? ' · eBike mode' : '';
    setBannerText(`${shockData.name} · ${b.lbl} · ${size.lbl}${tokTxt}${ebTxt} — customize below.`);
  }

  const stdSizes  = shockData?.sizes ?? [];
  const trunSizes = makeTrunnionSizes(stdSizes);

  return (
    <div>
      <SectionHeader className="mt0" icon={() => (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
        </svg>
      )}>Shock Setup</SectionHeader>

      <div className="sel-card">
        <GroupSelect
          id="r-model" value={modelKey} onChange={handleModel}
          placeholder="Shock model" groups={SHOCK_OPTIONS}
        />
        {shockData && (
          <div className="pills-sec">
            <div className="pills-ttl">{shockData.brTitle}</div>
            <Pills
              items={shockData.br} selected={brIdx}
              onSelect={handleBracket} getLabel={(b) => b.lbl}
            />
          </div>
        )}
        {brIdx >= 0 && shockData && (
          <div className="pills-sec" style={{ borderTop: '0.5px solid var(--b)' }}>
            <div className="pills-ttl">Standard (eye-to-eye × stroke)</div>
            <Pills
              items={stdSizes} selected={sizeObj?.lbl}
              onSelect={(s) => handleSize(s)} getLabel={(s) => s.lbl}
            />
            <div className="pills-ttl" style={{ marginTop: 10 }}>Trunnion (e2e × stroke)</div>
            <Pills
              items={trunSizes} selected={sizeObj?.lbl}
              onSelect={(s) => handleSize(s)} getLabel={(s) => s.lbl}
            />
          </div>
        )}
        {sizeObj && shockData?.type === 'air' && (
          <TokenPicker
            tokens={tokens} onChange={setTokens} max={3}
            label="Volume spacers / tokens installed"
            subtext="Each token removes ~5 psi and makes the air spring more progressive at end stroke."
          />
        )}
      </div>

      <Banner show={!!bannerText}>{bannerText}</Banner>

      {/* Spring toggle */}
      <SectionHeader icon={() => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v6m0 8v6"/></svg>}>Spring Type</SectionHeader>
      <div className="spring-toggle">
        <button type="button" className={`spring-btn${springType === 'air' ? ' active' : ''}`} onClick={() => setSpringType('air')}>
          Air spring
        </button>
        <button type="button" className={`spring-btn${springType === 'coil' ? ' active' : ''}`} onClick={() => setSpringType('coil')}>
          Coil spring
        </button>
      </div>

      {/* Pressure & Travel */}
      <SectionHeader icon={() => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/></svg>}>Pressure &amp; Travel</SectionHeader>

      {springType === 'air' && (
        <>
          <div className="stat-row">
            <StatCard label="Air pressure" value={psi} unit="PSI" />
            <StatCard label="Eye-to-eye" value={e2e} unit="mm" />
          </div>
          <div className="fg">
            <FieldRow label="Air PSI" hint={hints.psi} unit="psi">
              <NumInput id="r-psi" value={psi} onChange={setPsi} step={1} />
            </FieldRow>
          </div>
        </>
      )}

      {springType === 'coil' && (
        <div className="fg">
          <FieldRow label="Spring rate" hint={hints.spring} unit="lb/in">
            <NumInput id="r-spring" value={springRate} onChange={setSpringRate} step={25} />
          </FieldRow>
        </div>
      )}

      <div className="fg">
        <FieldRow label="Eye-to-eye length" unit="mm">
          <NumInput id="r-e2e" value={e2e} onChange={setE2e} step={5} />
        </FieldRow>
        <FieldRow label="Sag" unit="mm">
          <NumInput id="r-sag" value={sag} onChange={setSag} step={1} />
        </FieldRow>
      </div>

      <SagBar
        sagMm={sag} travel={currentStroke}
        sagLo={shockData?.sagLo ?? 25} sagHi={shockData?.sagHi ?? 35}
        targetLabel={shockData?.sagTgt ?? 'Select shock above'}
      />

      {/* Compression */}
      <SectionHeader icon={() => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>}>Compression</SectionHeader>
      <div className="fg">
        <FieldRow label="High-speed compression" hint={hints.hsc} unit="clk">
          <NumInput id="r-hsc" value={hsc} onChange={setHsc} />
        </FieldRow>
        <FieldRow label="Low-speed compression" hint={hints.lsc} unit="clk">
          <NumInput id="r-lsc" value={lsc} onChange={setLsc} />
        </FieldRow>
      </div>

      {/* Rebound */}
      <SectionHeader icon={() => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 14 4 19 9 24"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/></svg>}>Rebound</SectionHeader>
      <div className="fg">
        <FieldRow label="High-speed rebound" hint={hints.hsr} unit="clk">
          <NumInput id="r-hsr" value={hsr} onChange={setHsr} />
        </FieldRow>
        <FieldRow label="Low-speed rebound" hint={hints.lsr} unit="clk">
          <NumInput id="r-lsr" value={lsr} onChange={setLsr} />
        </FieldRow>
      </div>
    </div>
  );
}
