/**
 * Exact Planar Humanoid Kinematics, Inverse Kinematics, Static Torque,
 * PID/Impedance Dynamics, and LIPM/ZMP/Capture-Point Physics Engine
 */

export const DEG = Math.PI / 180;
export const RAD = 180 / Math.PI;
export const GRAVITY = 9.81;

/**
 * Segment dimensions (meters) and masses (kg) for a 1.72m, 68kg adult humanoid model
 */
export const HUMANOID_SPEC = {
  footLen: 0.24,      // Support polygon length (heel to toe)
  footHeel: -0.08,    // Heel offset behind ankle
  footToe: 0.16,      // Toe offset ahead of ankle
  shankLen: 0.42,
  thighLen: 0.43,
  torsoLen: 0.52,
  headRad: 0.10,
  upperArmLen: 0.30,
  forearmLen: 0.28,
  masses: {
    shank: 6.5,       // Both shanks combined in sagittal projection
    thigh: 14.0,      // Both thighs
    torso: 34.5,      // Pelvis + trunk + head
    upperArm: 4.0,
    forearm: 3.0,
  },
};

/**
 * Computes sagittal-plane forward kinematics, exact Center of Mass (CoM),
 * static gravity-compensation joint torques, and ZMP stability margin.
 * Angles in degrees relative to vertical/parent link:
 *  ankle: forward shin lean from vertical (+ = lean forward)
 *  knee:  knee flexion (+ = bend backward/squat)
 *  hip:   torso pitch relative to thigh (+ = lean torso forward)
 *  shoulder: arm angle relative to torso (+ = swing forward/up)
 *  elbow: forearm flexion (+ = bend forward/up)
 */
export function computeHumanoidFK(joints, horizontalAccel = 0) {
  const S = HUMANOID_SPEC;
  const aAnkle = joints.ankle * DEG;
  const aKnee = joints.knee * DEG;
  const aHip = joints.hip * DEG;
  const aShoulder = joints.shoulder * DEG;
  const aElbow = joints.elbow * DEG;

  // Absolute link angles measured clockwise from +Z (straight up)
  const thShank = aAnkle;
  const thThigh = thShank - aKnee;
  const thTorso = thThigh + aHip;
  const thUpperArm = thTorso + Math.PI - aShoulder; // hanging down when shoulder=0, forward when >0
  const thForearm = thUpperArm - aElbow;

  const ankle = { x: 0, z: 0.06 };
  const knee = {
    x: ankle.x + S.shankLen * Math.sin(thShank),
    z: ankle.z + S.shankLen * Math.cos(thShank),
  };
  const hip = {
    x: knee.x + S.thighLen * Math.sin(thThigh),
    z: knee.z + S.thighLen * Math.cos(thThigh),
  };
  const shoulder = {
    x: hip.x + S.torsoLen * Math.sin(thTorso),
    z: hip.z + S.torsoLen * Math.cos(thTorso),
  };
  const head = {
    x: shoulder.x + (S.headRad + 0.05) * Math.sin(thTorso),
    z: shoulder.z + (S.headRad + 0.05) * Math.cos(thTorso),
  };
  const elbow = {
    x: shoulder.x + S.upperArmLen * Math.sin(thUpperArm),
    z: shoulder.z + S.upperArmLen * Math.cos(thUpperArm),
  };
  const hand = {
    x: elbow.x + S.forearmLen * Math.sin(thForearm),
    z: elbow.z + S.forearmLen * Math.cos(thForearm),
  };

  // Segment CoMs
  const segs = [
    { m: S.masses.shank, x: (ankle.x + knee.x) / 2, z: (ankle.z + knee.z) / 2 },
    { m: S.masses.thigh, x: (knee.x + hip.x) / 2, z: (knee.z + hip.z) / 2 },
    { m: S.masses.torso, x: hip.x + 0.54 * (shoulder.x - hip.x), z: hip.z + 0.54 * (shoulder.z - hip.z) },
    { m: S.masses.upperArm, x: (shoulder.x + elbow.x) / 2, z: (shoulder.z + elbow.z) / 2 },
    { m: S.masses.forearm, x: (elbow.x + hand.x) / 2, z: (elbow.z + hand.z) / 2 },
  ];

  const totalMass = segs.reduce((s, seg) => s + seg.m, 0);
  const comX = segs.reduce((s, seg) => s + seg.m * seg.x, 0) / totalMass;
  const comZ = segs.reduce((s, seg) => s + seg.m * seg.z, 0) / totalMass;

  // Dynamic ZMP: p_zmp = x_com - (z_com / g) * x_ddot
  const zmpX = comX - (comZ / GRAVITY) * horizontalAccel;
  const inSupport = zmpX >= S.footHeel && zmpX <= S.footToe;
  const marginLeft = zmpX - S.footHeel;
  const marginRight = S.footToe - zmpX;
  const stabilityMargin = Math.min(marginLeft, marginRight); // positive = stable (m), negative = tipping

  // Static gravity-compensation torques (N·m) = sum of distal m * g * (x_seg - x_joint)
  const torqueAt = (jointPos, startIdx) => {
    let tau = 0;
    for (let i = startIdx; i < segs.length; i++) {
      tau += segs[i].m * GRAVITY * (segs[i].x - jointPos.x);
    }
    return tau;
  };

  const torques = {
    ankle: torqueAt(ankle, 0),
    knee: torqueAt(knee, 1),
    hip: torqueAt(hip, 2),
    shoulder: torqueAt(shoulder, 3),
  };

  return {
    points: { ankle, knee, hip, shoulder, head, elbow, hand },
    com: { x: comX, z: comZ },
    zmpX,
    inSupport,
    stabilityMargin,
    totalMass,
    torques,
    support: { minX: S.footHeel, maxX: S.footToe },
  };
}

export const HUMANOID_POSES = [
  {
    id: 'balanced-stance',
    name: 'Balanced Upright Stance',
    desc: 'Nominal standing posture with CoM centered cleanly over the midfoot support polygon.',
    joints: { ankle: 4, knee: 10, hip: 6, shoulder: 12, elbow: 18 },
    accel: 0,
  },
  {
    id: 'athletic-squat',
    name: 'Athletic Squat (Low CoM)',
    desc: 'Deep knee and hip flexion lowers CoM height z_c while keeping x_CoM centered—notice knee torque surging!',
    joints: { ankle: 26, knee: 66, hip: 54, shoulder: 42, elbow: 36 },
    accel: 0,
  },
  {
    id: 'forward-reach',
    name: 'Forward Manipulation Reach',
    desc: 'Extending the arm forward shifts CoM toward the toes; the pelvis counterbalances backward to maintain margin.',
    joints: { ankle: -4, knee: 14, hip: 28, shoulder: 82, elbow: 14 },
    accel: 0,
  },
  {
    id: 'push-recovery',
    name: 'Dynamic Push Acceleration',
    desc: 'Under +1.8 m/s² forward acceleration, ZMP lags behind CoM—approaching the heel boundary of the foot!',
    joints: { ankle: 12, knee: 24, hip: 24, shoulder: 28, elbow: 35 },
    accel: 1.8,
  },
  {
    id: 'tipping-limit',
    name: 'Tipping Instability (ZMP Outside)',
    desc: 'Excessive forward lean pushes ZMP beyond the toe edge—impossible to recover via ankle torque alone; requires a step!',
    joints: { ankle: 20, knee: 8, hip: 38, shoulder: 75, elbow: 10 },
    accel: 0,
  },
];

/**
 * 3-Link Planar Arm Forward Kinematics, Exact 2x3 Geometric Jacobian,
 * Manipulability Index w = sqrt(det(J J^T)), and Damped Least Squares IK step.
 */
export const ARM_LENGTHS = [0.42, 0.36, 0.24];

export function computeArmFK(q, lengths = ARM_LENGTHS) {
  const [L1, L2, L3] = lengths;
  const a1 = q[0];
  const a12 = q[0] + q[1];
  const a123 = q[0] + q[1] + q[2];

  const p0 = { x: 0, y: 0 };
  const p1 = { x: L1 * Math.cos(a1), y: L1 * Math.sin(a1) };
  const p2 = { x: p1.x + L2 * Math.cos(a12), y: p1.y + L2 * Math.sin(a12) };
  const p3 = { x: p2.x + L3 * Math.cos(a123), y: p2.y + L3 * Math.sin(a123) };

  // 2x3 Geometric Jacobian J = [dx/dq; dy/dq]
  const s1 = Math.sin(a1), c1 = Math.cos(a1);
  const s12 = Math.sin(a12), c12 = Math.cos(a12);
  const s123 = Math.sin(a123), c123 = Math.cos(a123);

  const J = [
    [-L1 * s1 - L2 * s12 - L3 * s123, -L2 * s12 - L3 * s123, -L3 * s123],
    [L1 * c1 + L2 * c12 + L3 * c123, L2 * c12 + L3 * c123, L3 * c123],
  ];

  // J * J^T (2x2 symmetric matrix)
  const a = J[0][0] ** 2 + J[0][1] ** 2 + J[0][2] ** 2;
  const b = J[0][0] * J[1][0] + J[0][1] * J[1][1] + J[0][2] * J[1][2];
  const d = J[1][0] ** 2 + J[1][1] ** 2 + J[1][2] ** 2;
  const det = Math.max(0, a * d - b * b);
  const manipulability = Math.sqrt(det);

  return { points: [p0, p1, p2, p3], end: p3, J, manipulability };
}

/**
 * Solves 3-link planar IK via Damped Least-Squares (Levenberg-Marquardt):
 * Δq = J^T (J J^T + λ² I)^(-1) e
 */
export function solveArmIK(qInit, target, lambda = 0.08, iterations = 35, lengths = ARM_LENGTHS) {
  let q = qInit.slice();
  const lam2 = lambda * lambda;

  for (let iter = 0; iter < iterations; iter++) {
    const fk = computeArmFK(q, lengths);
    const ex = target.x - fk.end.x;
    const ey = target.y - fk.end.y;
    if (Math.hypot(ex, ey) < 1e-4) break;

    const J = fk.J;
    const a = J[0][0] ** 2 + J[0][1] ** 2 + J[0][2] ** 2 + lam2;
    const b = J[0][0] * J[1][0] + J[0][1] * J[1][1] + J[0][2] * J[1][2];
    const d = J[1][0] ** 2 + J[1][1] ** 2 + J[1][2] ** 2 + lam2;
    const det = a * d - b * b;
    if (Math.abs(det) < 1e-10) break;

    // (J J^T + λ² I)^(-1) * e
    const vx = (d * ex - b * ey) / det;
    const vy = (-b * ex + a * ey) / det;

    // Δq = J^T * v, clamped for smooth convergence
    for (let i = 0; i < 3; i++) {
      const dq = J[0][i] * vx + J[1][i] * vy;
      q[i] += Math.max(-0.22, Math.min(0.22, dq * 0.65));
    }
  }
  return q;
}

/**
 * Simulates a 1-DoF rotary joint under PID + gravity + external push disturbance
 */
export function simulateJointPID({ kp, kd, ki, disturbance = 0, duration = 3.0, dt = 0.01 }) {
  const I = 0.08;   // Joint inertia (kg·m²)
  const b = 0.15;   // Natural viscous friction
  const target = 1.0; // Step target (rad)
  let q = 0;
  let dq = 0;
  let intErr = 0;
  const series = [];
  let maxVal = 0;

  const steps = Math.floor(duration / dt);
  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const err = target - q;
    intErr += err * dt;
    const push = t >= 1.5 && t <= 1.65 ? disturbance : 0;
    const tau = kp * err - kd * dq + ki * intErr + push;
    const ddq = (tau - b * dq) / I;
    dq += ddq * dt;
    q += dq * dt;
    if (q > maxVal) maxVal = q;
    if (i % 2 === 0) series.push({ t, q, tau });
  }

  const overshoot = Math.max(0, (maxVal - target) * 100);
  const steadyError = Math.abs(target - q);
  return { series, overshoot, steadyError, finalQ: q };
}

/**
 * Simulates IMU sensor fusion (gyroscope with drift + noisy accelerometer + complementary filter)
 */
export function simulateIMUFusion({ alpha = 0.96, gyroDrift = 0.35, impactNoise = 0.45 }) {
  const N = 160;
  const dt = 0.05;
  let gyroEst = 0;
  let fused = 0;
  const data = [];

  for (let i = 0; i < N; i++) {
    const t = i * dt;
    // True torso pitch angle (rad): gentle walking sway
    const trueAngle = 0.22 * Math.sin(1.4 * t) + 0.06 * Math.sin(2.8 * t);
    const trueRate = 0.22 * 1.4 * Math.cos(1.4 * t) + 0.06 * 2.8 * Math.cos(2.8 * t);

    // Deterministic pseudo-random footstep impact shock + high-frequency noise
    const shock = (i % 32 === 12 || i % 32 === 13) ? impactNoise * 0.9 : 0;
    const hfNoise = impactNoise * 0.35 * Math.sin(i * 11.7) * Math.cos(i * 4.3);
    const accelMeas = trueAngle + shock + hfNoise;

    const gyroMeas = trueRate + gyroDrift * 0.25;
    gyroEst += gyroMeas * dt;
    fused = alpha * (fused + gyroMeas * dt) + (1 - alpha) * accelMeas;

    data.push({ t, trueAngle, accelMeas, gyroEst, fused });
  }

  const rmse = Math.sqrt(
    data.reduce((s, d) => s + (d.fused - d.trueAngle) ** 2, 0) / data.length
  );
  const gyroRmse = Math.sqrt(
    data.reduce((s, d) => s + (d.gyroEst - d.trueAngle) ** 2, 0) / data.length
  );
  return { data, rmse, gyroRmse };
}
