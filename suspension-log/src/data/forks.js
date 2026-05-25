/**
 * Fork suspension data
 * Sources:
 *  - Fox 38/36: Ibis Cycles / Ripmo V2 official Fox setup PDF
 *  - RockShox ZEB/Lyrik/Pike: RockShox official Charger 3 guidance (middle of range)
 * All clicks from FULLY CLOSED (turn clockwise to stop, then count back out).
 * eBike PSI adj: +12 psi fork (Fox e-MTB recommendation)
 * Token PSI adj: -5 psi per token (RockShox/Fox official ~5 psi per token)
 */

export const FORKS = {
  fox38: {
    name: 'Fox 38 (GRIP2 / GRIP X2)',
    sagLo: 18, sagHi: 25, sagTgt: 'Target 18–25%',
    travel: [140, 150, 160, 170, 180],
    // {lbl, psiLo, psiHi, lsr, hsr, lsc, hsc}
    wt: [
      { lbl: '120–130 lb', psiLo: 50,  psiHi: 54,  lsr: 13, hsr: 8, lsc: 13, hsc: 8 },
      { lbl: '130–140 lb', psiLo: 54,  psiHi: 59,  lsr: 13, hsr: 8, lsc: 12, hsc: 7 },
      { lbl: '140–150 lb', psiLo: 59,  psiHi: 62,  lsr: 13, hsr: 7, lsc: 11, hsc: 7 },
      { lbl: '150–160 lb', psiLo: 62,  psiHi: 66,  lsr: 12, hsr: 7, lsc: 10, hsc: 7 },
      { lbl: '160–170 lb', psiLo: 66,  psiHi: 70,  lsr: 12, hsr: 7, lsc: 9,  hsc: 7 },
      { lbl: '170–180 lb', psiLo: 70,  psiHi: 75,  lsr: 12, hsr: 7, lsc: 8,  hsc: 6 },
      { lbl: '180–190 lb', psiLo: 75,  psiHi: 80,  lsr: 12, hsr: 7, lsc: 7,  hsc: 6 },
      { lbl: '190–200 lb', psiLo: 80,  psiHi: 84,  lsr: 11, hsr: 7, lsc: 6,  hsc: 6 },
      { lbl: '200–210 lb', psiLo: 84,  psiHi: 88,  lsr: 11, hsr: 7, lsc: 5,  hsc: 5 },
      { lbl: '210–220 lb', psiLo: 88,  psiHi: 92,  lsr: 11, hsr: 7, lsc: 4,  hsc: 5 },
      { lbl: '220–230 lb', psiLo: 92,  psiHi: 97,  lsr: 11, hsr: 6, lsc: 3,  hsc: 5 },
      { lbl: '230–250 lb', psiLo: 97,  psiHi: 105, lsr: 11, hsr: 6, lsc: 2,  hsc: 4 },
    ],
  },
  fox36: {
    name: 'Fox 36 (GRIP2 / GRIP X2)',
    sagLo: 15, sagHi: 20, sagTgt: 'Target 15–20%',
    travel: [120, 130, 140, 150, 160, 170],
    wt: [
      { lbl: '< 120 lb',   psiLo: 48,  psiHi: 58,  lsr: 11, hsr: 6, lsc: 10, hsc: 6 },
      { lbl: '120–140 lb', psiLo: 58,  psiHi: 68,  lsr: 12, hsr: 7, lsc: 11, hsc: 7 },
      { lbl: '140–160 lb', psiLo: 68,  psiHi: 78,  lsr: 12, hsr: 7, lsc: 10, hsc: 7 },
      { lbl: '160–180 lb', psiLo: 78,  psiHi: 88,  lsr: 12, hsr: 7, lsc: 9,  hsc: 6 },
      { lbl: '180–200 lb', psiLo: 88,  psiHi: 98,  lsr: 11, hsr: 6, lsc: 8,  hsc: 6 },
      { lbl: '200–220 lb', psiLo: 98,  psiHi: 108, lsr: 11, hsr: 6, lsc: 7,  hsc: 5 },
      { lbl: '> 220 lb',   psiLo: 108, psiHi: 118, lsr: 10, hsr: 6, lsc: 6,  hsc: 5 },
    ],
  },
  rszeb: {
    name: 'RockShox ZEB (Charger 3 RC2)',
    sagLo: 25, sagHi: 30, sagTgt: 'Target 25–30%',
    travel: [150, 160, 170, 180],
    wt: [
      { lbl: '< 130 lb',   psiLo: 50, psiHi: 58,  lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '130–155 lb', psiLo: 58, psiHi: 68,  lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '155–175 lb', psiLo: 65, psiHi: 75,  lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '175–200 lb', psiLo: 72, psiHi: 82,  lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '200–220 lb', psiLo: 80, psiHi: 92,  lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '220–240 lb', psiLo: 88, psiHi: 100, lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '> 240 lb',   psiLo: 95, psiHi: 107, lsr: 9, hsr: null, lsc: 8, hsc: 3 },
    ],
  },
  rslyrik: {
    name: 'RockShox Lyrik (Charger 3 RC2)',
    sagLo: 25, sagHi: 30, sagTgt: 'Target 25–30%',
    travel: [140, 150, 160, 170],
    wt: [
      { lbl: '< 130 lb',   psiLo: 46, psiHi: 56,  lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '130–155 lb', psiLo: 54, psiHi: 64,  lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '155–175 lb', psiLo: 61, psiHi: 71,  lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '175–200 lb', psiLo: 68, psiHi: 78,  lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '200–220 lb', psiLo: 76, psiHi: 86,  lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '220–240 lb', psiLo: 83, psiHi: 93,  lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '> 240 lb',   psiLo: 90, psiHi: 102, lsr: 9, hsr: null, lsc: 8, hsc: 3 },
    ],
  },
  rspike: {
    name: 'RockShox Pike (Charger 3 RC2)',
    sagLo: 20, sagHi: 25, sagTgt: 'Target 20–25%',
    travel: [100, 110, 120, 130, 140, 150],
    wt: [
      { lbl: '< 130 lb',   psiLo: 46, psiHi: 56, lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '130–155 lb', psiLo: 53, psiHi: 63, lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '155–175 lb', psiLo: 60, psiHi: 70, lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '175–200 lb', psiLo: 66, psiHi: 76, lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '200–220 lb', psiLo: 73, psiHi: 83, lsr: 9, hsr: null, lsc: 8, hsc: 3 },
      { lbl: '> 220 lb',   psiLo: 80, psiHi: 90, lsr: 9, hsr: null, lsc: 8, hsc: 3 },
    ],
  },
};

export const FORK_OPTIONS = [
  { group: 'FOX', items: [
    { value: 'fox38', label: 'Fox 38 (GRIP2 / GRIP X2)' },
    { value: 'fox36', label: 'Fox 36 (GRIP2 / GRIP X2)' },
  ]},
  { group: 'RockShox', items: [
    { value: 'rszeb',   label: 'RockShox ZEB (Charger 3 RC2)' },
    { value: 'rslyrik', label: 'RockShox Lyrik (Charger 3 RC2)' },
    { value: 'rspike',  label: 'RockShox Pike (Charger 3 RC2)' },
  ]},
];
