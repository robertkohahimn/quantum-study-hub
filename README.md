# Hilbert & Lagrange — Quantum Computing & Humanoid Robotics Study Hub

A dual-volume interactive scientific treatise and real-time simulation platform hosted in a single unified frontend. Switch seamlessly in the Masthead between **Volume I · Hilbert** (*Quantum Computing*, from complex amplitudes to rotated surface codes) and **Volume II · Lagrange** (*Humanoid Robotics*, from $\mathrm{SO}(3)$ kinematics to whole-body control and VLA foundation policies).

## Volume I · Hilbert — Quantum Computing

- **6-Part, 18-Chapter Curriculum Atlas**: *Mathematical Foundations*, *The Single Qubit*, *Entanglement & Protocols*, *Quantum Algorithms*, *Noise, Hardware & NISQ*, and *Fault Tolerance & Frontiers*.
- **7 Embedded Interactive Physics Figures**: Complex Phasor Interference, 3D Bloch Sphere Parameterizer, Born’s Rule & Multi-Basis Shot Sampler ($X, Y, Z$), CHSH Bell Nonlocality Experiment, Grover’s 2D Geometric Rotation Plane, $T_1 / T_2$ Decoherence & Density Matrix Simulator, and Rotated Distance-3 Surface Code Syndrome Lattice.
- **Exact Statevector Quantum Lab (1–5 Qubits)**: 16 single- and multi-qubit gates, 9 curated algorithm presets, step-by-step time-slice scrubber, amplitude phase discs, partial-trace Bloch spheres with purity $\mathrm{Tr}(\rho^2)$ & von Neumann entropy $S(\rho)$, Monte Carlo shot sampler, and OpenQASM 2.0 export.

## Volume II · Lagrange — Humanoid Robotics

- **6-Part, 18-Chapter Curriculum Atlas**: *Spatial Geometry & Kinematics*, *Differential Kinematics & Manipulation*, *Dynamics, Actuators & Control*, *Bipedal Locomotion & Balance*, *State Estimation, Perception & MPC*, and *Deep RL, Imitation & Embodied VLA*.
- **6 Embedded Interactive Physics Figures**: $\mathrm{SO}(3)$ Euler vs. Unit-Quaternion Rotation Inspector, 3-Link Arm Jacobian IK Workbench, 1-DoF Joint PID & Impedance Dynamics Simulator, Sagittal CoM / ZMP Stability Margin Sandbox, IMU Gyro+Accel Complementary Filter Fusion Lab, and Sim-to-Real RL Gait Policy Playground.
- **Interactive Humanoid Robotics Lab (3 Workbenches)**:
  - **Whole-Body Balance & Joint Torques**: Exact sagittal planar humanoid FK, Center of Mass plumb-line, Zero Moment Point (ZMP) support-polygon stability margin, and static gravity-compensation joint torques.
  - **3-Link Arm Jacobian IK Studio**: Click-and-drag target tracking with Damped Least Squares (Levenberg–Marquardt) inverse kinematics and manipulability ellipsoid telemetry.
  - **LIPM Walking & Capture-Point Push-Recovery**: Real-time Linear Inverted Pendulum gait simulation with live impulse perturbation (`Push`) and Divergent Component of Motion (DCM) recovery.

## Shared Study Superpowers

- **Highlight-to-ELI5 & Floating AI Tutor**: Highlight any passage in either volume to trigger `ELI5`, `Intuition`, `Ask Tutor`, or `+ Note`, or chat in the docked **Hilbert (`ψ`) / Lagrange (`ℒ`) AI Tutor** panel (instant built-in engine + optional BYOK **GLM / Z.ai**, **Gemini**, and **OpenAI** API key support).
- **Margin Study Notebook (`N` shortcut)**: Slide-over notebook with domain-specific quick math symbol bars, live KaTeX preview, highlight quote clipping, one-click Tutor reply capture, tag filtering, cross-volume search, and dual-volume Markdown (`.md`) export.
- **Reference Compendium & Study Ledger**: Interactive gate / equation inspector, searchable glossaries (28 terms per volume), Socratic concept checks, active recall flashcards, Archival Ivory / Observatory Slate themes, and persistent local mastery tracking.

## Local Development

```bash
npm install
npm run dev
```

Lint and build for production:

```bash
npm run lint
npm run build
```
