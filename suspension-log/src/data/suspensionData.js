// ─────────────────────────────────────────────────────────────────────────────
// FORK DATA
// Sources: Fox official tuning guides via Ibis Cycles/Ripmo V2 PDF (Fox 38/36),
//          RockShox official Charger 3 guidance (middle of range for HSC/LSC)
// All clicks from FULLY CLOSED (turn clockwise to stop, then count back out)
// ─────────────────────────────────────────────────────────────────────────────
export const FORK_DB = {
  fox38: {
    name: 'Fox 38 (GRIP2 / GRIP X2)',
    sagLo: 18, sagHi: 25, sagTgt: 'Target 18–25%',
    travel: [140, 150, 160, 170, 180],
    wt: [
      { lbl: '120–130 lb', psiLo: 50,  psiHi: 54,  lsr: 13, hsr: 8,  lsc: 13, hsc: 8 },
      { lbl: '130–140 lb', psiLo: 54,  psiHi: 59,  lsr: 13, hsr: 8,  lsc: 12, hsc: 7 },
      { lbl: '140–150 lb', psiLo: 59,  psiHi: 62,  lsr: 13, hsr: 7,  lsc: 11, hsc: 7 },
      { lbl: '150–160 lb', psiLo: 62,  psiHi: 66,  lsr: 12, hsr: 7,  lsc: 10, hsc: 7 },
      { lbl: '160–170 lb', psiLo: 66,  psiHi: 70,  lsr: 12, hsr: 7,  lsc: 9,  hsc: 7 },
      { lbl: '170–180 lb', psiLo: 70,  psiHi: 75,  lsr: 12, hsr: 7,  lsc: 8,  hsc: 6 },
      { lbl: '180–190 lb', psiLo: 75,  psiHi: 80,  lsr: 12, hsr: 7,  lsc: 7,  hsc: 6 },
      { lbl: '190–200 lb', psiLo: 80,  psiHi: 84,  lsr: 11, hsr: 7,  lsc: 6,  hsc: 6 },
      { lbl: '200–210 lb', psiLo: 84,  psiHi: 88,  lsr: 11, hsr: 7,  lsc: 5,  hsc: 5 },
      { lbl: '210–220 lb', psiLo: 88,  psiHi: 92,  lsr: 11, hsr: 7,  lsc: 4,  hsc: 5 },
      { lbl: '220–230 lb', psiLo: 92,  psiHi: 97,  lsr: 11, hsr: 6,  lsc: 3,  hsc: 5 },
      { lbl: '230–250 lb', psiLo: 97,  psiHi: 105, lsr: 11, hsr: 6,  lsc: 2,  hsc: 4 },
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
    // HSC=3 (mid of 5), LSC=8 (mid of 15), Rebound=9 (mid of 18) — RockShox official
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
}

// ─────────────────────────────────────────────────────────────────────────────
// SHOCK SIZES
// Standard metric: eye-to-eye × stroke (mm)
// Trunnion: e2e is 25mm shorter than standard, same stroke
// Source: RockShox/Fox metric sizing standard
// ─────────────────────────────────────────────────────────────────────────────
export const STD_FULL = [
  { lbl: '185×45',  e2e: 185, stroke: 45   },
  { lbl: '185×50',  e2e: 185, stroke: 50   },
  { lbl: '185×52.5',e2e: 185, stroke: 52.5 },
  { lbl: '185×55',  e2e: 185, stroke: 55   },
  { lbl: '210×50',  e2e: 210, stroke: 50   },
  { lbl: '210×52.5',e2e: 210, stroke: 52.5 },
  { lbl: '210×55',  e2e: 210, stroke: 55   },
  { lbl: '230×57.5',e2e: 230, stroke: 57.5 },
  { lbl: '230×60',  e2e: 230, stroke: 60   },
  { lbl: '230×62.5',e2e: 230, stroke: 62.5 },
  { lbl: '230×65',  e2e: 230, stroke: 65   },
  { lbl: '250×70',  e2e: 250, stroke: 70   },
  { lbl: '250×75',  e2e: 250, stroke: 75   },
]

export const STD_TRAIL = [
  { lbl: '185×45',  e2e: 185, stroke: 45   },
  { lbl: '185×50',  e2e: 185, stroke: 50   },
  { lbl: '185×55',  e2e: 185, stroke: 55   },
  { lbl: '210×50',  e2e: 210, stroke: 50   },
  { lbl: '210×52.5',e2e: 210, stroke: 52.5 },
  { lbl: '210×55',  e2e: 210, stroke: 55   },
  { lbl: '230×57.5',e2e: 230, stroke: 57.5 },
  { lbl: '230×60',  e2e: 230, stroke: 60   },
  { lbl: '230×65',  e2e: 230, stroke: 65   },
]

export const STD_COIL = [
  { lbl: '185×50',  e2e: 185, stroke: 50   },
  { lbl: '185×55',  e2e: 185, stroke: 55   },
  { lbl: '210×50',  e2e: 210, stroke: 50   },
  { lbl: '210×55',  e2e: 210, stroke: 55   },
  { lbl: '230×57.5',e2e: 230, stroke: 57.5 },
  { lbl: '230×60',  e2e: 230, stroke: 60   },
  { lbl: '230×65',  e2e: 230, stroke: 65   },
  { lbl: '250×70',  e2e: 250, stroke: 70   },
  { lbl: '250×75',  e2e: 250, stroke: 75   },
]

// Returns trunnion sizes: e2e - 25mm, same stroke
export function makeTrunnionSizes(stdSizes) {
  return stdSizes.map(s => ({
    lbl: `${s.e2e - 25}×${s.stroke} T`,
    e2e: s.e2e - 25,
    stroke: s.stroke,
    trun: true,
  }))
}

// ─────────────────────────────────────────────────────────────────────────────
// SHOCK DATA
// All clicks from FULLY CLOSED.
// Sources: Fox X2/DHX2 from Ibis/Ripmo V2 official Fox PDF + Fox owner's manual
//          RockShox Super Deluxe/Vivid from RockShox official RC2T damper guidance
// ─────────────────────────────────────────────────────────────────────────────
export const SHOCK_DB = {
  sx2f: {
    name: 'Fox Float X2 Factory',
    type: 'air',
    sagLo: 25, sagHi: 30, sagTgt: 'Target 25–30%',
    brTitle: 'Rider weight',
    sizes: STD_FULL,
    br: [
      { lbl: '120–130 lb', psiMid: 135, hsc: 7, lsc: 15, hsr: 8, lsr: 17 },
      { lbl: '130–140 lb', psiMid: 150, hsc: 7, lsc: 14, hsr: 8, lsr: 17 },
      { lbl: '140–150 lb', psiMid: 166, hsc: 6, lsc: 13, hsr: 8, lsr: 16 },
      { lbl: '150–160 lb', psiMid: 181, hsc: 6, lsc: 12, hsr: 8, lsr: 15 },
      { lbl: '160–170 lb', psiMid: 197, hsc: 5, lsc: 11, hsr: 8, lsr: 15 },
      { lbl: '170–180 lb', psiMid: 213, hsc: 5, lsc: 10, hsr: 8, lsr: 14 },
      { lbl: '180–190 lb', psiMid: 228, hsc: 4, lsc: 9,  hsr: 8, lsr: 14 },
      { lbl: '190–200 lb', psiMid: 244, hsc: 4, lsc: 8,  hsr: 8, lsr: 13 },
      { lbl: '200–210 lb', psiMid: 260, hsc: 3, lsc: 7,  hsr: 7, lsr: 13 },
      { lbl: '210–220 lb', psiMid: 275, hsc: 3, lsc: 6,  hsr: 7, lsr: 12 },
      { lbl: '220–230 lb', psiMid: 291, hsc: 2, lsc: 5,  hsr: 7, lsr: 12 },
      { lbl: '230–250 lb', psiMid: 300, hsc: 2, lsc: 4,  hsr: 6, lsr: 11 },
    ],
  },
  sxf: {
    name: 'Fox Float X',
    type: 'air',
    sagLo: 25, sagHi: 30, sagTgt: 'Target 25–30%',
    brTitle: 'Rider weight',
    sizes: STD_TRAIL,
    br: [
      { lbl: '< 130 lb',   psiMid: 140, hsc: null, lsc: 3,  hsr: null, lsr: 5  },
      { lbl: '130–150 lb', psiMid: 155, hsc: null, lsc: 4,  hsr: null, lsr: 6  },
      { lbl: '150–170 lb', psiMid: 175, hsc: null, lsc: 4,  hsr: null, lsr: 7  },
      { lbl: '170–190 lb', psiMid: 195, hsc: null, lsc: 5,  hsr: null, lsr: 8  },
      { lbl: '190–210 lb', psiMid: 215, hsc: null, lsc: 6,  hsr: null, lsr: 9  },
      { lbl: '210–230 lb', psiMid: 235, hsc: null, lsc: 6,  hsr: null, lsr: 10 },
      { lbl: '> 230 lb',   psiMid: 255, hsc: null, lsc: 7,  hsr: null, lsr: 11 },
    ],
  },
  sdhx2: {
    name: 'Fox DHX2',
    type: 'coil',
    sagLo: 28, sagHi: 32, sagTgt: 'Target 30%',
    brTitle: 'Spring rate',
    sizes: STD_COIL,
    br: [
      { lbl: '300 lb/in',  springMid: 300, hsc: 7, lsc: 14, hsr: 7, lsr: 11 },
      { lbl: '325 lb/in',  springMid: 325, hsc: 6, lsc: 14, hsr: 6, lsr: 10 },
      { lbl: '350 lb/in',  springMid: 350, hsc: 6, lsc: 13, hsr: 6, lsr: 9  },
      { lbl: '375 lb/in',  springMid: 375, hsc: 6, lsc: 13, hsr: 5, lsr: 9  },
      { lbl: '400 lb/in',  springMid: 400, hsc: 6, lsc: 12, hsr: 5, lsr: 8  },
      { lbl: '425 lb/in',  springMid: 425, hsc: 6, lsc: 11, hsr: 5, lsr: 7  },
      { lbl: '450 lb/in',  springMid: 450, hsc: 6, lsc: 11, hsr: 4, lsr: 7  },
      { lbl: '475 lb/in',  springMid: 475, hsc: 7, lsc: 11, hsr: 4, lsr: 6  },
      { lbl: '500 lb/in',  springMid: 500, hsc: 5, lsc: 10, hsr: 4, lsr: 6  },
      { lbl: '525 lb/in',  springMid: 525, hsc: 5, lsc: 10, hsr: 4, lsr: 5  },
      { lbl: '550 lb/in',  springMid: 550, hsc: 4, lsc: 9,  hsr: 4, lsr: 5  },
      { lbl: '575 lb/in',  springMid: 575, hsc: 4, lsc: 9,  hsr: 4, lsr: 5  },
      { lbl: '600 lb/in',  springMid: 600, hsc: 3, lsc: 8,  hsr: 3, lsr: 4  },
      { lbl: '625+ lb/in', springMid: 625, hsc: 2, lsc: 7,  hsr: 2, lsr: 3  },
    ],
  },
  sdhx: {
    name: 'Fox DHX',
    type: 'coil',
    sagLo: 28, sagHi: 32, sagTgt: 'Target 30%',
    brTitle: 'Spring rate',
    sizes: STD_COIL,
    br: [
      { lbl: '300 lb/in',  springMid: 300, hsc: null, lsc: 14, hsr: null, lsr: 11 },
      { lbl: '350 lb/in',  springMid: 350, hsc: null, lsc: 13, hsr: null, lsr: 9  },
      { lbl: '400 lb/in',  springMid: 400, hsc: null, lsc: 12, hsr: null, lsr: 8  },
      { lbl: '450 lb/in',  springMid: 450, hsc: null, lsc: 11, hsr: null, lsr: 7  },
      { lbl: '500 lb/in',  springMid: 500, hsc: null, lsc: 10, hsr: null, lsr: 6  },
      { lbl: '550 lb/in',  springMid: 550, hsc: null, lsc: 9,  hsr: null, lsr: 5  },
      { lbl: '600 lb/in',  springMid: 600, hsc: null, lsc: 8,  hsr: null, lsr: 4  },
      { lbl: '625+ lb/in', springMid: 625, hsc: null, lsc: 7,  hsr: null, lsr: 3  },
    ],
  },
  ssdulrc2t: {
    name: 'RockShox Super Deluxe Ultimate RC2T',
    type: 'air',
    sagLo: 25, sagHi: 30, sagTgt: 'Target 25–30%',
    brTitle: 'Rider weight',
    sizes: STD_FULL,
    br: [
      { lbl: '< 130 lb',   psiMid: 130, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '130–150 lb', psiMid: 150, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '150–170 lb', psiMid: 165, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '170–190 lb', psiMid: 180, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '190–210 lb', psiMid: 200, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '210–230 lb', psiMid: 220, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '> 230 lb',   psiMid: 240, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
    ],
  },
  svivid: {
    name: 'RockShox Vivid Ultimate',
    type: 'air',
    sagLo: 25, sagHi: 30, sagTgt: 'Target 25–30%',
    brTitle: 'Rider weight',
    sizes: STD_TRAIL,
    br: [
      { lbl: '< 130 lb',   psiMid: 135, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '130–150 lb', psiMid: 155, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '150–170 lb', psiMid: 170, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '170–190 lb', psiMid: 190, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '190–210 lb', psiMid: 210, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '210–230 lb', psiMid: 230, hsc: 3, lsc: 4, hsr: null, lsr: 8 },
      { lbl: '> 230 lb',   psiMid: 250, hsc: 3, lsc: 4, hsr: null, lsr: 9 },
    ],
  },
  ssducoil: {
    name: 'RockShox Super Deluxe Coil Ultimate RC2T',
    type: 'coil',
    sagLo: 28, sagHi: 32, sagTgt: 'Target 30%',
    brTitle: 'Spring rate',
    sizes: STD_COIL,
    br: [
      { lbl: '300 lb/in',  springMid: 300, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '350 lb/in',  springMid: 350, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '400 lb/in',  springMid: 400, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '450 lb/in',  springMid: 450, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '500 lb/in',  springMid: 500, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '550 lb/in',  springMid: 550, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '600 lb/in',  springMid: 600, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
      { lbl: '625+ lb/in', springMid: 625, hsc: 3, lsc: 3, hsr: null, lsr: 8 },
    ],
  },
}
