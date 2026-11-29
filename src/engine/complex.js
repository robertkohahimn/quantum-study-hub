/**
 * Exact Complex Number Arithmetic for Statevector Quantum Simulation
 */

export const C = (re, im = 0) => ({ re, im });

export const ZERO = C(0, 0);
export const ONE = C(1, 0);
export const I_UNIT = C(0, 1);
export const NEG_ONE = C(-1, 0);
export const NEG_I = C(0, -1);

export function add(a, b) {
  return { re: a.re + b.re, im: a.im + b.im };
}

export function sub(a, b) {
  return { re: a.re - b.re, im: a.im - b.im };
}

export function mul(a, b) {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}

export function scale(a, s) {
  return { re: a.re * s, im: a.im * s };
}

export function conj(a) {
  return { re: a.re, im: -a.im };
}

export function abs2(a) {
  return a.re * a.re + a.im * a.im;
}

export function abs(a) {
  return Math.hypot(a.re, a.im);
}

export function arg(a) {
  if (abs2(a) < 1e-12) return 0;
  return Math.atan2(a.im, a.re);
}

export function expI(theta) {
  return { re: Math.cos(theta), im: Math.sin(theta) };
}

export function cleanZero(x, eps = 1e-9) {
  return Math.abs(x) < eps ? 0 : x;
}

export function formatComplex(a, decimals = 3) {
  const re = cleanZero(a.re, 1e-6);
  const im = cleanZero(a.im, 1e-6);
  if (re === 0 && im === 0) return '0';
  if (im === 0) return re.toFixed(decimals).replace(/\.?0+$/, '') || '0';
  const imAbs = Math.abs(im).toFixed(decimals).replace(/\.?0+$/, '') || '0';
  const imStr = imAbs === '1' ? 'i' : `${imAbs}i`;
  if (re === 0) return im < 0 ? `-${imStr}` : imStr;
  const reStr = re.toFixed(decimals).replace(/\.?0+$/, '') || '0';
  const sign = im < 0 ? ' - ' : ' + ';
  return `${reStr}${sign}${imStr}`;
}

export function formatAnglePi(rad) {
  const normalized = cleanZero(rad, 1e-6);
  if (normalized === 0) return '0';
  const ratio = normalized / Math.PI;
  const candidates = [
    [1, 1, 'π'],
    [-1, 1, '-π'],
    [1, 2, 'π/2'],
    [-1, 2, '-π/2'],
    [1, 4, 'π/4'],
    [-1, 4, '-π/4'],
    [3, 4, '3π/4'],
    [-3, 4, '-3π/4'],
    [1, 3, 'π/3'],
    [-1, 3, '-π/3'],
    [2, 3, '2π/3'],
    [-2, 3, '-2π/3'],
    [1, 6, 'π/6'],
    [-1, 6, '-π/6'],
  ];
  for (const [num, den, label] of candidates) {
    if (Math.abs(ratio - num / den) < 1e-3) return label;
  }
  return `${normalized.toFixed(2)} rad`;
}
