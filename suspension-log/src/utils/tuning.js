/**
 * Tuning calculation utilities
 * Applies eBike and bottomless token adjustments to manufacturer baseline settings.
 *
 * eBike PSI adjustments (Fox e-MTB official recommendation):
 *   Fork:  +12 psi
 *   Shock: +10 psi (air only)
 *
 * Bottomless token PSI adjustment (RockShox/Fox official ~5 psi per token):
 *   Each token: −5 psi from the recommendation
 *   Tokens make the air spring more progressive at end stroke without changing
 *   initial sag feel — so sag target is unchanged.
 *
 * eBike compression damping:
 *   +1 click compression (1 click fewer out = more compression support)
 *   for the extra weight of the motor/battery system.
 */

/** Calculate the adjusted PSI for a fork bracket */
export function calcForkPsi(bracket, tokens = 0, isEbike = false) {
  const baseMid = Math.round((bracket.psiLo + bracket.psiHi) / 2);
  const tokenAdj = tokens * 5;       // −5 psi per token
  const ebikeAdj = isEbike ? 12 : 0; // +12 psi for eBike fork
  return Math.max(20, baseMid - tokenAdj + ebikeAdj);
}

/** Calculate the adjusted PSI for an air shock bracket */
export function calcShockPsi(bracket, tokens = 0, isEbike = false) {
  const tokenAdj = tokens * 5;
  const ebikeAdj = isEbike ? 10 : 0;
  return Math.max(20, bracket.psiMid - tokenAdj + ebikeAdj);
}

/** Adjust compression clicks for eBike (1 fewer click out = stiffer) */
export function ebikeCompAdj(clicks, isEbike) {
  if (!isEbike || clicks === null || clicks === undefined) return clicks;
  return Math.max(1, clicks - 1);
}

/** Calculate sag mm from travel and a mid-range sag percentage */
export function calcSagMm(travel, sagLo, sagHi, isEbike = false) {
  // eBike: run slightly less sag (3% tighter) for added weight support
  const pct = isEbike
    ? ((sagLo + sagHi) / 2) - 3
    : (sagLo + sagHi) / 2;
  return Math.round(travel * pct / 100);
}

/** Calculate sag percentage for the sag bar */
export function calcSagPercent(sagMm, travel) {
  if (!sagMm || !travel) return 0;
  return Math.max(0, Math.min(100, Math.round((sagMm / travel) * 100)));
}

/** Determine sag bar color based on target range */
export function sagBarColor(pct, sagLo, sagHi) {
  if (pct < sagLo) return '#E24B4A';   // red: under-sagged
  if (pct > sagHi) return '#E8621A';   // orange: over-sagged
  return '#1D9E75';                     // green: in range
}

/**
 * Build the complete set of recommended values for a fork selection.
 * Returns an object ready to populate all form fields.
 */
export function buildForkRecommendation({ forkData, bracketIdx, travelMm, tokens, isEbike }) {
  const b = forkData.wt[bracketIdx];
  const psi = calcForkPsi(b, tokens, isEbike);
  const sagMm = calcSagMm(travelMm, forkData.sagLo, forkData.sagHi, isEbike);
  return {
    psi,
    travel: travelMm,
    sag: sagMm,
    hsc: ebikeCompAdj(b.hsc, isEbike),
    lsc: ebikeCompAdj(b.lsc, isEbike),
    hsr: b.hsr,
    lsr: b.lsr,
    psiRange: `${b.psiLo}–${b.psiHi} psi`,
    tokenAdj: tokens * 5,
    ebikeAdj: isEbike ? 12 : 0,
  };
}

/**
 * Build the complete set of recommended values for a shock selection.
 */
export function buildShockRecommendation({ shockData, bracketIdx, sizeObj, tokens, isEbike }) {
  const b = shockData.br[bracketIdx];
  const stroke = sizeObj.stroke;
  const sagMm = calcSagMm(stroke, shockData.sagLo, shockData.sagHi);
  const isAir = shockData.type === 'air';
  return {
    psi: isAir ? calcShockPsi(b, tokens, isEbike) : null,
    springRate: !isAir ? b.springMid : null,
    e2e: sizeObj.e2e,
    stroke,
    sag: sagMm,
    hsc: ebikeCompAdj(b.hsc, isEbike),
    lsc: ebikeCompAdj(b.lsc, isEbike),
    hsr: b.hsr,
    lsr: b.lsr,
    tokenAdj: isAir ? tokens * 5 : 0,
    ebikeAdj: isAir && isEbike ? 10 : 0,
  };
}
