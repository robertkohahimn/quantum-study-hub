/**
 * Quantitative Biotechnology & Synthetic Biology Physics/Simulation Engine
 * Exact Genetic Code translation, Michaelis-Menten enzyme kinetics,
 * Gardner Toggle Switch & Repressilator RK4 ODEs, PCR kinetics,
 * SpCas9 PAM / mismatch scoring, and Multi-Dose PK/PD pharmacokinetics.
 */

export const CODON_TABLE = {
  UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu',
  CUU: 'Leu', CUC: 'Leu', CUA: 'Leu', CUG: 'Leu',
  AUU: 'Ile', AUC: 'Ile', AUA: 'Ile', AUG: 'Met',
  GUU: 'Val', GUC: 'Val', GUA: 'Val', GUG: 'Val',
  UCU: 'Ser', UCC: 'Ser', UCA: 'Ser', UCG: 'Ser',
  CCU: 'Pro', CCC: 'Pro', CCA: 'Pro', CCG: 'Pro',
  ACU: 'Thr', ACC: 'Thr', ACA: 'Thr', ACG: 'Thr',
  GCU: 'Ala', GCC: 'Ala', GCA: 'Ala', GCG: 'Ala',
  UAU: 'Tyr', UAC: 'Tyr', UAA: 'STOP', UAG: 'STOP',
  CAU: 'His', CAC: 'His', CAA: 'Gln', CAG: 'Gln',
  AAU: 'Asn', AAC: 'Asn', AAA: 'Lys', AAG: 'Lys',
  GAU: 'Asp', GAC: 'Asp', GAA: 'Glu', GAG: 'Glu',
  UGU: 'Cys', UGC: 'Cys', UGA: 'STOP', UGG: 'Trp',
  CGU: 'Arg', CGC: 'Arg', CGA: 'Arg', CGG: 'Arg',
  AGU: 'Ser', AGC: 'Ser', AGA: 'Arg', AGG: 'Arg',
  GGU: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly',
};

export const GENE_PRESETS = [
  {
    id: 'hbb-sickle',
    name: 'Human β-Globin (HBB Exon 1)',
    shortLabel: 'HBB',
    desc: 'Classic medical genetics locus: mutating position 17 (A → T) turns codon 6 from GAG (Glu) into GTG (Val), causing sickle-cell disease.',
    dna: 'ATGGTGCATCTGACTCCTGAGGAGAAGTCT',
  },
  {
    id: 'gfp-chromophore',
    name: 'GFP Chromophore Motif (SYG)',
    shortLabel: 'GFP',
    desc: 'Green Fluorescent Protein core tripeptide (Ser-Tyr-Gly) that autocyclizes to emit bright 509 nm green fluorescence.',
    dna: 'ATGAGCTACGGGGTGCAGTGCTTCAGCCGC',
  },
  {
    id: 'insulin-b',
    name: 'Human Insulin B-Chain Start',
    shortLabel: 'INS',
    desc: 'First FDA-approved recombinant biotech drug (Humulin, 1982)—engineered into E. coli plasmids via synthetic DNA.',
    dna: 'ATGTTTGTGAACCAACACCTGTGCGGCTCA',
  },
  {
    id: 'tata-promoter',
    name: 'AT-Rich TATA Box Promoter',
    shortLabel: 'TATA',
    desc: 'Low GC content (~27%) makes the DNA duplex melt easily so RNA Polymerase II can pry open the transcription bubble.',
    dna: 'ATGTATAAAAGGCATATTAAACTGGATAAA',
  },
  {
    id: 'gc-clamp',
    name: 'GC-Rich CRISPR Target Locus',
    shortLabel: 'GC-PAM',
    desc: 'High GC content (~70%) with triple hydrogen bonds (G≡C) yields high melting temperature T_m and abundant NGG PAM sites.',
    dna: 'ATGGCGGGCCAGGGCCTGCCGGGCGGCCCG',
  },
];

export function cleanDNA(seq) {
  return String(seq || '')
    .toUpperCase()
    .replace(/[^ATCG]/g, '')
    .slice(0, 60);
}

export function complementBase(b) {
  if (b === 'A') return 'T';
  if (b === 'T') return 'A';
  if (b === 'C') return 'G';
  if (b === 'G') return 'C';
  return 'N';
}

/**
 * Transcribes coding DNA (5'->3') to mRNA, translates into amino acids,
 * computes GC%, melting temp Tm (°C), and locates SpCas9 NGG PAM sites.
 */
export function analyzeDNA(rawSeq) {
  const dna = cleanDNA(rawSeq) || 'ATGGTGCATCTGACTCCT';
  const mrna = dna.replace(/T/g, 'U');
  const complement = dna.split('').map(complementBase).join('');

  const codons = [];
  const protein = [];
  let hitStop = false;
  for (let i = 0; i + 2 < mrna.length; i += 3) {
    const tri = mrna.slice(i, i + 3);
    const aa = CODON_TABLE[tri] || '???';
    codons.push({ index: i / 3 + 1, dna: dna.slice(i, i + 3), mrna: tri, aa, truncated: hitStop });
    if (!hitStop) {
      if (aa === 'STOP') {
        hitStop = true;
      } else {
        protein.push(aa);
      }
    }
  }

  let gcCount = 0;
  for (const ch of dna) {
    if (ch === 'G' || ch === 'C') gcCount++;
  }
  const gcPct = dna.length > 0 ? (gcCount / dna.length) * 100 : 0;

  // Salt-adjusted / Wallace Tm approximation
  const atCount = dna.length - gcCount;
  const tm =
    dna.length <= 14
      ? 2 * atCount + 4 * gcCount
      : 64.9 + (41 * (gcCount - 16.4)) / Math.max(1, dna.length);

  // Find SpCas9 5'-NGG-3' PAM sites (need at least 12bp spacer upstream for display)
  const pamSites = [];
  for (let i = 2; i < dna.length; i++) {
    if (dna[i - 1] === 'G' && dna[i] === 'G') {
      const pamStart = i - 2;
      const cutPos = Math.max(0, pamStart - 3);
      const spacerStart = Math.max(0, pamStart - 20);
      pamSites.push({
        pamStart,
        pamSeq: dna.slice(pamStart, pamStart + 3),
        spacer: dna.slice(spacerStart, pamStart),
        cutPos,
      });
    }
  }

  return { dna, complement, mrna, codons, protein, gcPct, tm, pamSites };
}

/**
 * Classifies a point mutation comparing original DNA vs mutated DNA
 */
export function classifyMutation(origSeq, mutSeq) {
  const a = analyzeDNA(origSeq);
  const b = analyzeDNA(mutSeq);
  const len = Math.min(a.codons.length, b.codons.length);
  for (let i = 0; i < len; i++) {
    if (a.codons[i].dna !== b.codons[i].dna) {
      const aaOld = a.codons[i].aa;
      const aaNew = b.codons[i].aa;
      if (aaOld === aaNew) {
        return {
          type: 'Silent (Synonymous)',
          tone: 'malachite',
          detail: `Codon ${i + 1}: ${a.codons[i].mrna} → ${b.codons[i].mrna} both encode ${aaOld}. Protein unchanged!`,
        };
      }
      if (aaNew === 'STOP') {
        return {
          type: 'Nonsense (Premature Stop)',
          tone: 'vermilion',
          detail: `Codon ${i + 1}: ${aaOld} → STOP (${b.codons[i].mrna}). Translation truncates early!`,
        };
      }
      return {
        type: 'Missense (Amino Acid Swap)',
        tone: 'ochre',
        detail: `Codon ${i + 1}: ${aaOld} (${a.codons[i].mrna}) → ${aaNew} (${b.codons[i].mrna}). Alters protein chemistry/folding!`,
      };
    }
  }
  return {
    type: 'Wild-Type (No Mutation)',
    tone: 'cobalt',
    detail: 'Matches reference sequence cleanly.',
  };
}

/**
 * Scores SpCas9 cleavage activity given a 20-nt spacer and a 20-nt guide RNA
 * PAM-proximal seed mismatches (positions 13-20) penalize cleavage much harder than distal mismatches.
 */
export function scoreCrisprMatch(targetSpacer, guideSeq) {
  const t = cleanDNA(targetSpacer).padStart(20, 'A').slice(-20);
  const g = cleanDNA(guideSeq).padStart(20, 'A').slice(-20);
  const positions = [];
  let activity = 1.0;
  let seedMismatches = 0;
  let distalMismatches = 0;

  for (let i = 0; i < 20; i++) {
    const isSeed = i >= 12; // 8 bp closest to PAM
    const match = t[i] === g[i];
    if (!match) {
      if (isSeed) {
        seedMismatches++;
        activity *= 0.28; // Seed mismatch strongly blocks R-loop zippering
      } else {
        distalMismatches++;
        activity *= 0.78; // Distal mismatch often tolerated (off-target risk!)
      }
    }
    positions.push({ pos: i + 1, target: t[i], guide: g[i], match, isSeed });
  }

  return {
    positions,
    seedMismatches,
    distalMismatches,
    totalMismatches: seedMismatches + distalMismatches,
    cleavagePct: Math.round(activity * 1000) / 10,
  };
}

/**
 * Michaelis-Menten enzyme velocity with optional Competitive or Non-Competitive inhibitor
 */
export function simulateMichaelisMenten({
  vmax = 100,
  km = 20,
  inhConc = 0,
  ki = 15,
  mode = 'none', // 'none' | 'competitive' | 'noncompetitive'
  maxS = 140,
}) {
  const alpha = 1 + inhConc / Math.max(0.1, ki);
  const effVmax = mode === 'noncompetitive' ? vmax / alpha : vmax;
  const effKm = mode === 'competitive' ? km * alpha : km;

  const curve = [];
  const baseCurve = [];
  const steps = 70;
  for (let i = 0; i <= steps; i++) {
    const s = (i / steps) * maxS;
    const vBase = (vmax * s) / (km + s);
    const vEff = (effVmax * s) / (effKm + s);
    baseCurve.push({ s, v: vBase });
    curve.push({ s, v: vEff });
  }

  return { curve, baseCurve, effVmax, effKm };
}

/**
 * Hill Function transcriptional activation / repression curve
 */
export function simulateHillCurve({ kHalf = 30, n = 2.0, repressed = false, maxX = 100 }) {
  const pts = [];
  for (let i = 0; i <= 60; i++) {
    const x = (i / 60) * maxX;
    const xn = Math.pow(x, n);
    const kn = Math.pow(kHalf, n);
    const y = repressed ? kn / (kn + xn) : xn / (kn + xn);
    pts.push({ x, y });
  }
  return pts;
}

/**
 * RK4 ODE Simulator for:
 *  - Gardner-Cantor-Collins Synthetic Genetic Toggle Switch (2 mutually repressing genes)
 *  - Elowitz-Leibler Repressilator (3-gene ring oscillator)
 */
export function simulateGeneCircuit({
  type = 'toggle', // 'toggle' | 'repressilator'
  alpha = 6.0,
  hillN = 3.0,
  pulseAt = 6.0,   // Chemical inducer pulse time for Toggle Switch
  pulseStrength = 4.5,
  duration = 24.0,
  dt = 0.05,
}) {
  const steps = Math.floor(duration / dt);
  const series = [];

  if (type === 'toggle') {
    let u = 4.8; // Gene A starts HIGH
    let v = 0.2; // Gene B starts LOW

    const deriv = (cu, cv, t) => {
      // Transient inducer inhibits Repressor A around pulseAt -> flips switch to B HIGH!
      const inducer = t >= pulseAt && t <= pulseAt + 2.2 ? pulseStrength : 0;
      const effU = cu / (1 + inducer);
      const du = alpha / (1 + Math.pow(Math.max(0, cv), hillN)) - cu;
      const dv = alpha / (1 + Math.pow(Math.max(0, effU), hillN)) - cv;
      return [du, dv];
    };

    for (let i = 0; i <= steps; i++) {
      const t = i * dt;
      if (i % 2 === 0) series.push({ t, a: u, b: v, c: 0 });
      const [k1u, k1v] = deriv(u, v, t);
      const [k2u, k2v] = deriv(u + 0.5 * dt * k1u, v + 0.5 * dt * k1v, t + 0.5 * dt);
      const [k3u, k3v] = deriv(u + 0.5 * dt * k2u, v + 0.5 * dt * k2v, t + 0.5 * dt);
      const [k4u, k4v] = deriv(u + dt * k3u, v + dt * k3v, t + dt);
      u += (dt / 6) * (k1u + 2 * k2u + 2 * k3u + k4u);
      v += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
    }
    return { series, flipped: v > u };
  }

  // 3-Gene Repressilator ring: A represses B, B represses C, C represses A
  let a = 3.5;
  let b = 0.4;
  let c = 0.2;
  const deriv = (ca, cb, cc) => [
    alpha / (1 + Math.pow(Math.max(0, cc), hillN)) - ca,
    alpha / (1 + Math.pow(Math.max(0, ca), hillN)) - cb,
    alpha / (1 + Math.pow(Math.max(0, cb), hillN)) - cc,
  ];
  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    if (i % 2 === 0) series.push({ t, a, b, c });
    const [k1a, k1b, k1c] = deriv(a, b, c);
    const [k2a, k2b, k2c] = deriv(a + 0.5 * dt * k1a, b + 0.5 * dt * k1b, c + 0.5 * dt * k1c);
    const [k3a, k3b, k3c] = deriv(a + 0.5 * dt * k2a, b + 0.5 * dt * k2b, c + 0.5 * dt * k2c);
    const [k4a, k4b, k4c] = deriv(a + dt * k3a, b + dt * k3b, c + dt * k3c);
    a += (dt / 6) * (k1a + 2 * k2a + 2 * k3a + k4a);
    b += (dt / 6) * (k1b + 2 * k2b + 2 * k3b + k4b);
    c += (dt / 6) * (k1c + 2 * k2c + 2 * k3c + k4c);
  }
  return { series, oscillating: hillN >= 2.2 && alpha >= 3.0 };
}

/**
 * Simulates PCR amplification with exponential phase + reagent-depletion plateau
 */
export function simulatePCR({ copies0 = 10, efficiency = 0.95, cycles = 35, threshold = 1e7 }) {
  const cap = 2e10;
  const data = [];
  let n = copies0;
  let ct = null;

  for (let c = 0; c <= cycles; c++) {
    const log10 = Math.log10(Math.max(1, n));
    data.push({ cycle: c, copies: n, log10 });
    if (ct === null && n >= threshold) ct = c;
    const effSat = efficiency * (1 - n / cap);
    n = Math.min(cap, n * (1 + Math.max(0, effSat)));
  }

  return { data, ct, finalCopies: n };
}

/**
 * Multi-dose 1-compartment Pharmacokinetic / Pharmacodynamic (PK/PD) simulator
 * C(t) decays with elimination constant k_e = ln(2) / t_half
 */
export function simulatePKPD({
  doseMg = 200,
  intervalHr = 8,
  halfLifeHr = 6,
  vdL = 25,
  mec = 4.0,     // Minimum Effective Concentration (mg/L)
  mtc = 18.0,    // Maximum Toxic Concentration (mg/L)
  ec50 = 6.0,
  durationHr = 72,
}) {
  const ke = Math.LN2 / Math.max(0.5, halfLifeHr);
  const dt = 0.25;
  const steps = Math.floor(durationHr / dt);
  const series = [];
  let conc = 0;
  let maxC = 0;
  let inWindowTicks = 0;
  let toxicTicks = 0;
  let nextDoseAt = 0;

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    if (t >= nextDoseAt - 1e-6) {
      conc += doseMg / vdL;
      nextDoseAt += intervalHr;
    }
    const efficacyPct = (100 * conc) / (ec50 + conc);
    if (conc > maxC) maxC = conc;
    if (conc >= mec && conc <= mtc) inWindowTicks++;
    if (conc > mtc) toxicTicks++;
    series.push({ t, conc, efficacyPct });
    conc *= Math.exp(-ke * dt);
  }

  const timeInWindowPct = Math.round((inWindowTicks / (steps + 1)) * 100);
  const toxicPct = Math.round((toxicTicks / (steps + 1)) * 100);
  const ssPeak = (doseMg / vdL) / (1 - Math.exp(-ke * intervalHr));
  const ssTrough = ssPeak * Math.exp(-ke * intervalHr);

  return { series, maxC, ssPeak, ssTrough, timeInWindowPct, toxicPct, ke };
}
