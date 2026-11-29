/**
 * Exact N-Qubit Quantum Statevector Simulator (1 to 5 qubits)
 * Uses big-endian ket ordering: |q0 q1 ... q_{n-1}> where q0 is the top wire (MSB).
 */

import { C, ZERO, ONE, NEG_ONE, I_UNIT, NEG_I, add, mul, conj, abs2, arg, expI, cleanZero } from './complex.js';

const INV_SQRT2 = Math.SQRT1_2;

export const GATE_DEFINITIONS = {
  H: {
    id: 'H',
    label: 'H',
    name: 'Hadamard',
    category: 'core',
    arity: 1,
    color: 'cobalt',
    description: 'Creates equal superposition; rotates π around (X+Z)/√2.',
  },
  X: {
    id: 'X',
    label: 'X',
    name: 'Pauli-X',
    category: 'core',
    arity: 1,
    color: 'vermilion',
    description: 'Quantum bit-flip (NOT); π rotation around the X-axis.',
  },
  Y: {
    id: 'Y',
    label: 'Y',
    name: 'Pauli-Y',
    category: 'core',
    arity: 1,
    color: 'vermilion',
    description: 'Combined bit and phase flip; π rotation around the Y-axis.',
  },
  Z: {
    id: 'Z',
    label: 'Z',
    name: 'Pauli-Z',
    category: 'core',
    arity: 1,
    color: 'cobalt',
    description: 'Phase-flip; maps |1⟩ → -|1⟩ (π rotation around Z-axis).',
  },
  S: {
    id: 'S',
    label: 'S',
    name: 'Phase (S)',
    category: 'phase',
    arity: 1,
    color: 'ochre',
    description: 'Quarter-turn Z phase gate (√Z); maps |1⟩ → i|1⟩.',
  },
  Sdg: {
    id: 'Sdg',
    label: 'S†',
    name: 'S-Dagger',
    category: 'phase',
    arity: 1,
    color: 'ochre',
    description: 'Inverse phase gate; -π/2 rotation around Z-axis.',
  },
  T: {
    id: 'T',
    label: 'T',
    name: 'T Gate (π/8)',
    category: 'phase',
    arity: 1,
    color: 'ochre',
    description: 'Non-Clifford π/4 Z-rotation; enables universal computation.',
  },
  Tdg: {
    id: 'Tdg',
    label: 'T†',
    name: 'T-Dagger',
    category: 'phase',
    arity: 1,
    color: 'ochre',
    description: 'Inverse T gate; -π/4 rotation around Z-axis.',
  },
  SX: {
    id: 'SX',
    label: '√X',
    name: 'Sqrt-X',
    category: 'phase',
    arity: 1,
    color: 'ochre',
    description: 'Square root of NOT; native pulse gate on superconducting hardware.',
  },
  Rx: {
    id: 'Rx',
    label: 'Rx',
    name: 'Rotate-X',
    category: 'rotation',
    arity: 1,
    parametric: true,
    color: 'malachite',
    description: 'Continuous rotation by angle θ around the Bloch X-axis.',
  },
  Ry: {
    id: 'Ry',
    label: 'Ry',
    name: 'Rotate-Y',
    category: 'rotation',
    arity: 1,
    parametric: true,
    color: 'malachite',
    description: 'Continuous rotation by angle θ around the Bloch Y-axis.',
  },
  Rz: {
    id: 'Rz',
    label: 'Rz',
    name: 'Rotate-Z',
    category: 'rotation',
    arity: 1,
    parametric: true,
    color: 'malachite',
    description: 'Continuous rotation by angle θ around the Bloch Z-axis.',
  },
  CX: {
    id: 'CX',
    label: 'CNOT',
    name: 'Controlled-NOT',
    category: 'multi',
    arity: 2,
    color: 'ink',
    description: 'Flips target qubit if control qubit is |1⟩; primary entangler.',
  },
  CZ: {
    id: 'CZ',
    label: 'CZ',
    name: 'Controlled-Z',
    category: 'multi',
    arity: 2,
    color: 'ink',
    description: 'Symmetric phase flip on |11⟩; native to neutral-atom & transmon gates.',
  },
  SWAP: {
    id: 'SWAP',
    label: 'SWAP',
    name: 'Swap',
    category: 'multi',
    arity: 2,
    color: 'ink',
    description: 'Exchanges the quantum states of two qubits.',
  },
  CCX: {
    id: 'CCX',
    label: 'CCX',
    name: 'Toffoli',
    category: 'multi',
    arity: 3,
    color: 'ink',
    description: 'Doubly-controlled NOT; universal reversible classical gate.',
  },
};

export function getSingleQubitMatrix(type, angle = Math.PI / 2) {
  const half = angle / 2;
  const c = Math.cos(half);
  const s = Math.sin(half);

  switch (type) {
    case 'I':
      return [
        [ONE, ZERO],
        [ZERO, ONE],
      ];
    case 'X':
      return [
        [ZERO, ONE],
        [ONE, ZERO],
      ];
    case 'Y':
      return [
        [ZERO, NEG_I],
        [I_UNIT, ZERO],
      ];
    case 'Z':
      return [
        [ONE, ZERO],
        [ZERO, NEG_ONE],
      ];
    case 'H':
      return [
        [C(INV_SQRT2), C(INV_SQRT2)],
        [C(INV_SQRT2), C(-INV_SQRT2)],
      ];
    case 'S':
      return [
        [ONE, ZERO],
        [ZERO, I_UNIT],
      ];
    case 'Sdg':
      return [
        [ONE, ZERO],
        [ZERO, NEG_I],
      ];
    case 'T':
      return [
        [ONE, ZERO],
        [ZERO, expI(Math.PI / 4)],
      ];
    case 'Tdg':
      return [
        [ONE, ZERO],
        [ZERO, expI(-Math.PI / 4)],
      ];
    case 'SX':
      return [
        [C(0.5, 0.5), C(0.5, -0.5)],
        [C(0.5, -0.5), C(0.5, 0.5)],
      ];
    case 'Rx':
      return [
        [C(c, 0), C(0, -s)],
        [C(0, -s), C(c, 0)],
      ];
    case 'Ry':
      return [
        [C(c, 0), C(-s, 0)],
        [C(s, 0), C(c, 0)],
      ];
    case 'Rz':
      return [
        [expI(-half), ZERO],
        [ZERO, expI(half)],
      ];
    default:
      return [
        [ONE, ZERO],
        [ZERO, ONE],
      ];
  }
}

export function createZeroState(numQubits) {
  const dim = 1 << numQubits;
  const state = new Array(dim);
  for (let i = 0; i < dim; i++) {
    state[i] = i === 0 ? ONE : ZERO;
  }
  return state;
}

export function applySingleQubitGate(state, numQubits, target, matrix) {
  const dim = state.length;
  const bit = 1 << (numQubits - 1 - target);
  const next = new Array(dim);
  const [[u00, u01], [u10, u11]] = matrix;

  for (let i = 0; i < dim; i++) {
    if ((i & bit) === 0) {
      const i0 = i;
      const i1 = i | bit;
      const a0 = state[i0];
      const a1 = state[i1];
      next[i0] = add(mul(u00, a0), mul(u01, a1));
      next[i1] = add(mul(u10, a0), mul(u11, a1));
    }
  }
  return next;
}

export function applyCNOT(state, numQubits, control, target) {
  const dim = state.length;
  const cBit = 1 << (numQubits - 1 - control);
  const tBit = 1 << (numQubits - 1 - target);
  const next = state.slice();

  for (let i = 0; i < dim; i++) {
    if ((i & cBit) !== 0 && (i & tBit) === 0) {
      const i0 = i;
      const i1 = i | tBit;
      const tmp = next[i0];
      next[i0] = next[i1];
      next[i1] = tmp;
    }
  }
  return next;
}

export function applyCZ(state, numQubits, control, target) {
  const dim = state.length;
  const cBit = 1 << (numQubits - 1 - control);
  const tBit = 1 << (numQubits - 1 - target);
  const next = state.slice();

  for (let i = 0; i < dim; i++) {
    if ((i & cBit) !== 0 && (i & tBit) !== 0) {
      next[i] = C(-next[i].re, -next[i].im);
    }
  }
  return next;
}

export function applySWAP(state, numQubits, qA, qB) {
  const dim = state.length;
  const bitA = 1 << (numQubits - 1 - qA);
  const bitB = 1 << (numQubits - 1 - qB);
  const next = state.slice();

  for (let i = 0; i < dim; i++) {
    const aSet = (i & bitA) !== 0;
    const bSet = (i & bitB) !== 0;
    if (aSet && !bSet) {
      const j = (i ^ bitA) | bitB;
      const tmp = next[i];
      next[i] = next[j];
      next[j] = tmp;
    }
  }
  return next;
}

export function applyCCX(state, numQubits, c1, c2, target) {
  const dim = state.length;
  const bit1 = 1 << (numQubits - 1 - c1);
  const bit2 = 1 << (numQubits - 1 - c2);
  const tBit = 1 << (numQubits - 1 - target);
  const next = state.slice();

  for (let i = 0; i < dim; i++) {
    if ((i & bit1) !== 0 && (i & bit2) !== 0 && (i & tBit) === 0) {
      const i0 = i;
      const i1 = i | tBit;
      const tmp = next[i0];
      next[i0] = next[i1];
      next[i1] = tmp;
    }
  }
  return next;
}

export function applyControlledPhase(state, numQubits, control, target, angle) {
  const dim = state.length;
  const cBit = 1 << (numQubits - 1 - control);
  const tBit = 1 << (numQubits - 1 - target);
  const phase = expI(angle);
  const next = state.slice();

  for (let i = 0; i < dim; i++) {
    if ((i & cBit) !== 0 && (i & tBit) !== 0) {
      next[i] = mul(next[i], phase);
    }
  }
  return next;
}

export function applyOperation(state, numQubits, op) {
  if (!op) return state;
  if (op.type === 'CX') {
    return applyCNOT(state, numQubits, op.control, op.target);
  }
  if (op.type === 'CZ') {
    return applyCZ(state, numQubits, op.control, op.target);
  }
  if (op.type === 'SWAP') {
    return applySWAP(state, numQubits, op.control, op.target);
  }
  if (op.type === 'CCX') {
    return applyCCX(state, numQubits, op.control, op.control2, op.target);
  }
  if (op.type === 'CP') {
    return applyControlledPhase(state, numQubits, op.control, op.target, op.angle ?? Math.PI / 2);
  }
  const matrix = getSingleQubitMatrix(op.type, op.angle ?? Math.PI / 2);
  return applySingleQubitGate(state, numQubits, op.target, matrix);
}

/**
 * Simulates an entire circuit column by column.
 * Returns { timeline: Statevector[], finalState: Statevector }
 * timeline[0] is |0...0>, timeline[s+1] is state after step s.
 */
export function simulateCircuit(numQubits, numSteps, operations) {
  let state = createZeroState(numQubits);
  const timeline = [state];

  for (let step = 0; step < numSteps; step++) {
    const stepOps = operations.filter((op) => op.step === step);
    for (const op of stepOps) {
      // Bounds check in case numQubits was reduced
      const qubits = [op.target, op.control, op.control2].filter((q) => q !== undefined);
      if (qubits.every((q) => q >= 0 && q < numQubits)) {
        state = applyOperation(state, numQubits, op);
      }
    }
    timeline.push(state);
  }

  return { timeline, finalState: state };
}

/**
 * Computes exact reduced density matrix ρ_k for qubit k,
 * returning Bloch coordinates (x, y, z), radius r, purity Tr(ρ^2),
 * and von Neumann entanglement entropy S(ρ) in bits.
 */
export function getQubitBlochInfo(state, numQubits, qubitIndex) {
  const dim = state.length;
  const bit = 1 << (numQubits - 1 - qubitIndex);
  let rho00 = 0;
  let rho11 = 0;
  let rho01 = ZERO;

  for (let i = 0; i < dim; i++) {
    if ((i & bit) === 0) {
      const a0 = state[i];
      const a1 = state[i | bit];
      rho00 += abs2(a0);
      rho11 += abs2(a1);
      rho01 = add(rho01, mul(a0, conj(a1)));
    }
  }

  const x = cleanZero(2 * rho01.re, 1e-7);
  const y = cleanZero(-2 * rho01.im, 1e-7);
  const z = cleanZero(rho00 - rho11, 1e-7);
  const r = Math.min(1, Math.hypot(x, y, z));
  const purity = cleanZero(0.5 * (1 + r * r), 1e-7);

  // Von Neumann entropy S(ρ) = -λ+ log2(λ+) - λ- log2(λ-)
  const lp = Math.max(0, Math.min(1, (1 + r) / 2));
  const lm = Math.max(0, Math.min(1, (1 - r) / 2));
  let entropy = 0;
  if (lp > 1e-9) entropy -= lp * Math.log2(lp);
  if (lm > 1e-9) entropy -= lm * Math.log2(lm);
  entropy = cleanZero(entropy, 1e-6);

  const theta = r > 1e-6 ? Math.acos(Math.max(-1, Math.min(1, z / r))) : Math.PI / 2;
  const phi = r > 1e-6 ? Math.atan2(y, x) : 0;

  return {
    x,
    y,
    z,
    r,
    theta,
    phi,
    p0: cleanZero(rho00, 1e-7),
    p1: cleanZero(rho11, 1e-7),
    purity,
    entropy,
  };
}

export function getBasisStates(state, numQubits) {
  return state.map((amp, idx) => {
    const prob = abs2(amp);
    return {
      index: idx,
      ket: idx.toString(2).padStart(numQubits, '0'),
      amp,
      magnitude: Math.sqrt(prob),
      phase: arg(amp),
      probability: prob,
    };
  });
}

export function sampleMeasurements(state, numQubits, shots = 1024) {
  const dim = state.length;
  const cdf = new Array(dim);
  let acc = 0;
  for (let i = 0; i < dim; i++) {
    acc += abs2(state[i]);
    cdf[i] = acc;
  }
  const counts = new Array(dim).fill(0);
  for (let s = 0; s < shots; s++) {
    const r = Math.random() * acc;
    let lo = 0;
    let hi = dim - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cdf[mid] < r) lo = mid + 1;
      else hi = mid;
    }
    counts[lo]++;
  }
  return counts.map((count, idx) => ({
    index: idx,
    ket: idx.toString(2).padStart(numQubits, '0'),
    count,
    frequency: count / shots,
  }));
}

export function exportOpenQASM(numQubits, numSteps, operations) {
  const lines = [
    'OPENQASM 2.0;',
    'include "qelib1.inc";',
    `qreg q[${numQubits}];`,
    `creg c[${numQubits}];`,
    '',
  ];

  for (let step = 0; step < numSteps; step++) {
    const stepOps = operations.filter((op) => op.step === step);
    for (const op of stepOps) {
      const t = op.target;
      const c = op.control;
      const c2 = op.control2;
      const ang = (op.angle ?? Math.PI / 2).toFixed(4);
      switch (op.type) {
        case 'H':
        case 'X':
        case 'Y':
        case 'Z':
        case 'S':
        case 'T':
          lines.push(`${op.type.toLowerCase()} q[${t}];`);
          break;
        case 'Sdg':
          lines.push(`sdg q[${t}];`);
          break;
        case 'Tdg':
          lines.push(`tdg q[${t}];`);
          break;
        case 'SX':
          lines.push(`sx q[${t}];`);
          break;
        case 'Rx':
        case 'Ry':
        case 'Rz':
          lines.push(`${op.type.toLowerCase()}(${ang}) q[${t}];`);
          break;
        case 'CX':
          lines.push(`cx q[${c}], q[${t}];`);
          break;
        case 'CZ':
          lines.push(`cz q[${c}], q[${t}];`);
          break;
        case 'SWAP':
          lines.push(`swap q[${c}], q[${t}];`);
          break;
        case 'CCX':
          lines.push(`ccx q[${c}], q[${c2}], q[${t}];`);
          break;
        case 'CP':
          lines.push(`cu1(${ang}) q[${c}], q[${t}];`);
          break;
        default:
          break;
      }
    }
  }

  lines.push('');
  lines.push('measure q -> c;');
  return lines.join('\n');
}

/**
 * Curated Quantum Circuit Presets spanning Beginner to Expert
 */
export const CIRCUIT_PRESETS = [
  {
    id: 'bell-phi-plus',
    name: 'Bell State |Φ⁺⟩',
    level: 'Foundations',
    numQubits: 2,
    numSteps: 5,
    summary:
      'Maximally entangled 2-qubit state (|00⟩ + |11⟩)/√2. Notice how each individual qubit’s Bloch vector collapses to the origin (purity 0.5, entropy 1.0 bit).',
    operations: [
      { id: 'p1', step: 0, type: 'H', target: 0 },
      { id: 'p2', step: 1, type: 'CX', control: 0, target: 1 },
    ],
  },
  {
    id: 'superposition-interference',
    name: 'Hadamard Interference (H·Z·H = X)',
    level: 'Foundations',
    numQubits: 1,
    numSteps: 5,
    summary:
      'Demonstrates quantum phase-to-amplitude conversion: a Z phase flip in the Hadamard basis deterministically switches |0⟩ to |1⟩ via destructive interference.',
    operations: [
      { id: 'p1', step: 0, type: 'H', target: 0 },
      { id: 'p2', step: 1, type: 'Z', target: 0 },
      { id: 'p3', step: 2, type: 'H', target: 0 },
    ],
  },
  {
    id: 'ghz-3',
    name: '3-Qubit GHZ State',
    level: 'Entanglement',
    numQubits: 3,
    numSteps: 6,
    summary:
      'Greenberger–Horne–Zeilinger tripartite entanglement: (|000⟩ + |111⟩)/√2. Measuring any single qubit instantaneously determines the remaining two.',
    operations: [
      { id: 'p1', step: 0, type: 'H', target: 0 },
      { id: 'p2', step: 1, type: 'CX', control: 0, target: 1 },
      { id: 'p3', step: 2, type: 'CX', control: 1, target: 2 },
    ],
  },
  {
    id: 'superdense-coding',
    name: 'Superdense Coding (Send "11")',
    level: 'Protocols',
    numQubits: 2,
    numSteps: 6,
    summary:
      'Alice encodes 2 classical bits ("11") onto a single qubit of a shared Bell pair using Z and X gates; Bob decodes with CNOT + H to recover |11⟩ with 100% certainty.',
    operations: [
      { id: 'p1', step: 0, type: 'H', target: 0 },
      { id: 'p2', step: 1, type: 'CX', control: 0, target: 1 },
      { id: 'p3', step: 2, type: 'Z', target: 0 },
      { id: 'p4', step: 3, type: 'X', target: 0 },
      { id: 'p5', step: 4, type: 'CX', control: 0, target: 1 },
      { id: 'p6', step: 5, type: 'H', target: 0 },
    ],
  },
  {
    id: 'teleportation-deferred',
    name: 'Quantum Teleportation (Deferred)',
    level: 'Protocols',
    numQubits: 3,
    numSteps: 8,
    summary:
      'Prepares an arbitrary state Ry(π/3)|0⟩ on q0 and teleports it to q2 using a Bell pair on (q1, q2) and coherent deferred corrections. Scrub to the final step to verify q2 matches q0’s initial Bloch vector!',
    operations: [
      { id: 'p1', step: 0, type: 'Ry', target: 0, angle: Math.PI / 3 },
      { id: 'p2', step: 0, type: 'H', target: 1 },
      { id: 'p3', step: 1, type: 'CX', control: 1, target: 2 },
      { id: 'p4', step: 2, type: 'CX', control: 0, target: 1 },
      { id: 'p5', step: 3, type: 'H', target: 0 },
      { id: 'p6', step: 4, type: 'CX', control: 1, target: 2 },
      { id: 'p7', step: 5, type: 'CZ', control: 0, target: 2 },
    ],
  },
  {
    id: 'deutsch-jozsa',
    name: 'Deutsch–Jozsa (Balanced Oracle)',
    level: 'Algorithms',
    numQubits: 3,
    numSteps: 7,
    summary:
      'Uses phase kickback on ancilla q2 initialized in |−⟩. Because the oracle f(x0,x1) = x0 ⊕ x1 is balanced, the query register (q0, q1) interferes constructively on |11⟩ instead of |00⟩ in a single query.',
    operations: [
      { id: 'p1', step: 0, type: 'X', target: 2 },
      { id: 'p2', step: 1, type: 'H', target: 0 },
      { id: 'p3', step: 1, type: 'H', target: 1 },
      { id: 'p4', step: 1, type: 'H', target: 2 },
      { id: 'p5', step: 2, type: 'CX', control: 0, target: 2 },
      { id: 'p6', step: 3, type: 'CX', control: 1, target: 2 },
      { id: 'p7', step: 4, type: 'H', target: 0 },
      { id: 'p8', step: 4, type: 'H', target: 1 },
    ],
  },
  {
    id: 'grover-2q',
    name: 'Grover Search (2-Qubit, Target |11⟩)',
    level: 'Algorithms',
    numQubits: 2,
    numSteps: 7,
    summary:
      'A single Grover iteration (CZ oracle marking |11⟩ followed by the Grover diffusion operator) rotates the uniform superposition straight onto |11⟩ with 100% probability.',
    operations: [
      { id: 'p1', step: 0, type: 'H', target: 0 },
      { id: 'p2', step: 0, type: 'H', target: 1 },
      { id: 'p3', step: 1, type: 'CZ', control: 0, target: 1 },
      { id: 'p4', step: 2, type: 'H', target: 0 },
      { id: 'p5', step: 2, type: 'H', target: 1 },
      { id: 'p6', step: 3, type: 'X', target: 0 },
      { id: 'p7', step: 3, type: 'X', target: 1 },
      { id: 'p8', step: 4, type: 'CZ', control: 0, target: 1 },
      { id: 'p9', step: 5, type: 'X', target: 0 },
      { id: 'p10', step: 5, type: 'X', target: 1 },
      { id: 'p11', step: 6, type: 'H', target: 0 },
      { id: 'p12', step: 6, type: 'H', target: 1 },
    ],
  },
  {
    id: 'qft-3',
    name: '3-Qubit Quantum Fourier Transform',
    level: 'Algorithms',
    numQubits: 3,
    numSteps: 8,
    summary:
      'Maps computational basis state |101⟩ (x = 5) into the Fourier basis where information is encoded purely in relative phases e^(2πi·5k/8). Inspect the phase discs!',
    operations: [
      { id: 'p0a', step: 0, type: 'X', target: 0 },
      { id: 'p0b', step: 0, type: 'X', target: 2 },
      { id: 'p1', step: 1, type: 'H', target: 0 },
      { id: 'p2', step: 2, type: 'CP', control: 1, target: 0, angle: Math.PI / 2 },
      { id: 'p3', step: 3, type: 'CP', control: 2, target: 0, angle: Math.PI / 4 },
      { id: 'p4', step: 4, type: 'H', target: 1 },
      { id: 'p5', step: 5, type: 'CP', control: 2, target: 1, angle: Math.PI / 2 },
      { id: 'p6', step: 6, type: 'H', target: 2 },
      { id: 'p7', step: 7, type: 'SWAP', control: 0, target: 2 },
    ],
  },
  {
    id: 'bit-flip-qec',
    name: '3-Qubit Bit-Flip Error Correction',
    level: 'Fault Tolerance',
    numQubits: 3,
    numSteps: 7,
    summary:
      'Encodes logical state Ry(π/3)|0⟩ across 3 physical qubits, injects a single-qubit X error on q0 at step 2, then decodes and repairs q0 using a Toffoli majority vote.',
    operations: [
      { id: 'p0', step: 0, type: 'Ry', target: 0, angle: Math.PI / 3 },
      { id: 'p1', step: 1, type: 'CX', control: 0, target: 1 },
      { id: 'p2', step: 2, type: 'CX', control: 0, target: 2 },
      { id: 'p3', step: 3, type: 'X', target: 0 },
      { id: 'p4', step: 4, type: 'CX', control: 0, target: 1 },
      { id: 'p5', step: 5, type: 'CX', control: 0, target: 2 },
      { id: 'p6', step: 6, type: 'CCX', control: 1, control2: 2, target: 0 },
    ],
  },
];
