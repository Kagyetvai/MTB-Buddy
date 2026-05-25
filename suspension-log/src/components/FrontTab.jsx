import React, { useState, useEffect } from 'react';
import { FORKS, FORK_OPTIONS } from '../data/forks';
import { buildForkRecommendation } from '../utils/tuning';
import {
  GroupSelect, Pills, TokenPicker, Banner,
  SectionHeader, FieldRow, NumInput, StatCard, SagBar,
} from './ui';

export default function FrontTab({ isEbike }) {
  // Selection state
  const [modelKey, setModelKey] = useState('');
  const [wtIdx, setWtIdx]       = useState(-1);
  const [travel, setTravel]     = useState(null);
  const [tokens, setTokens]     = useState(0);

  // Form values (user-editable after population)
  const [psi, setPsi]     = useState('');
  const [sag, setSag]     = useState('');
  const [hsc, setHsc]     = useState('');
  const [lsc, setLsc]     = useState('');
  const [hsr, setHsr]     = useState('');
  const [lsr, setLsr]     = useState('');
  const [hints, setHints] = useState({});
  const [bannerText, setBannerText] = useState('');

  const forkData = modelKey ? FORKS[modelKey] : null;

  // Re-apply recommendations whenever ebike mode or tokens change
  useEffect(() => {
    if (forkData && wtIdx >= 0 && travel) apply();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEbike, tokens]);

  function handleModel(key) {
    setModelKey(key); setWtIdx(-1); setTravel(null); setTokens(0);
    setBannerText('');
  }

  function handleWeight(_, idx) {
    setWtIdx(idx); setTravel(null); setBannerText('');
  }

  function handleTravel(mm) {
    setTravel(mm);
    apply(mm);
  }

  function apply(travelMm = travel) {
    if (!forkData || wtIdx < 0 || !travelMm) return;
    const rec = buildForkRecommendation({ forkData, bracketIdx: wtIdx, travelMm, tokens, isEbike });
    setPsi(rec.psi); setSag(rec.sag);
    setHsc(rec.hsc ?? ''); setLsc(rec.lsc ?? '');
    setHsr(rec.hsr ?? ''); setLsr(rec.lsr ?? '');
    const b = forkData.wt[wtIdx];
    let psiNote = `Range ${b.psiLo}–${b.psiHi} psi`;
    if (rec.tokenAdj > 0) psiNote += ` · −${rec.tokenAdj} psi for ${tokens} token${tokens > 1 ? 's' : ''}`;
    if (rec.ebikeAdj > 0) psiNote += ` · +${rec.ebikeAdj} psi eBike`;
    setHints({
      psi: psiNote,
      hsc: (isEbike ? 'eBike adj · ' : '') + 'Mfr starting point · clicks from fully closed',
      lsc: (isEbike ? 'eBike adj · ' : '') + 'Mfr starting point · clicks from fully closed',
      lsr: 'Mfr starting point · clicks from fully closed',
      hsr: b.hsr !== null ? 'Mfr starting point · clicks from fully closed' : 'Not separately adjustable on this model',
    });
    const tokTxt = tokens > 0 ? ` · ${tokens} token${tokens > 1 ? 's' : ''}` : '';
    const ebTxt  = isEbike ? ' · eBike mode' : '';
    setBannerText(`${forkData.name} · ${b.lbl} · ${travelMm}mm${tokTxt}${ebTxt} — customize below.`);
  }

  return (
    <div>
      {/* ── Selector card ── */}
      <SectionHeader className="mt0" icon={() => (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
        </svg>
      )}>Fork Setup</SectionHeader>

      <div className="sel-card">
        <GroupSelect
          id="f-model" value={modelKey} onChange={handleModel}
          placeholder="Fork model" groups={FORK_OPTIONS}
        />
        {forkData && (
          <div className="pills-sec">
            <div className="pills-ttl">Rider weight (with gear)</div>
            <Pills
              items={forkData.wt} selected={wtIdx}
              onSelect={handleWeight} getLabel={(b) => b.lbl}
            />
          </div>
        )}
        {wtIdx >= 0 && forkData && (
          <div className="pills-sec" style={{ borderTop: '0.5px solid var(--b)' }}>
            <div className="pills-ttl">Fork travel</div>
            <Pills
              items={forkData.travel} selected={travel}
              onSelect={(mm) => handleTravel(mm)} getLabel={(mm) => `${mm} mm`}
            />
          </div>
        )}
        {travel && (
          <TokenPicker
            tokens={tokens} onChange={(n) => { setTokens(n); }}
            max={4}
            label="Bottomless tokens installed"
            subtext="Each token removes ~5 psi and increases end-stroke progressiveness without changing initial sag feel."
          />
        )}
      </div>

      <Banner show={!!bannerText}>{bannerText}</Banner>

      {/* ── Air & Travel ── */}
      <SectionHeader icon={() => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/></svg>}>Air &amp; Travel</SectionHeader>

      <div className="stat-row">
        <StatCard label="Air pressure" value={psi} unit="PSI" />
        <StatCard label="Travel" value={travel} unit="mm" />
      </div>
      <div className="fg">
        <FieldRow label="Air PSI" hint={hints.psi} unit="psi">
          <NumInput id="f-psi" value={psi} onChange={setPsi} step={1} inputMode="decimal" />
        </FieldRow>
        <FieldRow label="Travel" unit="mm">
          <NumInput id="f-travel" value={travel} onChange={(v) => { setTravel(v); }} step={5} />
        </FieldRow>
        <FieldRow label="Sag" unit="mm">
          <NumInput id="f-sag" value={sag} onChange={setSag} step={1} />
        </FieldRow>
      </div>

      <SagBar
        sagMm={sag} travel={travel}
        sagLo={forkData?.sagLo ?? 20} sagHi={forkData?.sagHi ?? 30}
        targetLabel={forkData?.sagTgt ?? 'Select fork above'}
      />

      {/* ── Compression ── */}
      <SectionHeader icon={() => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>}>Compression</SectionHeader>
      <div className="fg">
        <FieldRow label="High-speed compression" hint={hints.hsc} unit="clk">
          <NumInput id="f-hsc" value={hsc} onChange={setHsc} />
        </FieldRow>
        <FieldRow label="Low-speed compression" hint={hints.lsc} unit="clk">
          <NumInput id="f-lsc" value={lsc} onChange={setLsc} />
        </FieldRow>
      </div>

      {/* ── Rebound ── */}
      <SectionHeader icon={() => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 14 4 19 9 24"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/></svg>}>Rebound</SectionHeader>
      <div className="fg">
        <FieldRow label="High-speed rebound" hint={hints.hsr} unit="clk">
          <NumInput id="f-hsr" value={hsr} onChange={setHsr} />
        </FieldRow>
        <FieldRow label="Low-speed rebound" hint={hints.lsr} unit="clk">
          <NumInput id="f-lsr" value={lsr} onChange={setLsr} />
        </FieldRow>
      </div>
    </div>
  );
}

// Export field values so parent can collect them for saving
FrontTab.useFields = () => {
  // Intentionally empty — parent collects via ref or lifted state if needed
};
