# Hilbert · Lagrange · Franklin — Tri-Volume Scientific Study Hub

A tri-volume interactive scientific treatise and real-time simulation platform hosted in a single unified frontend. Switch seamlessly in the Masthead between **Volume I · Hilbert** (*Quantum Computing*, from complex amplitudes to rotated surface codes), **Volume II · Lagrange** (*Humanoid Robotics*, from $\mathrm{SO}(3)$ kinematics to whole-body control and VLA foundation policies), and **Volume III · Franklin** (*Biotechnology & Synthetic Biology*, from the Central Dogma and CRISPR-Cas9 to generative protein design and self-driving biofoundries).

## Volume I · Hilbert — Quantum Computing

- **6-Part, 18-Chapter Curriculum Atlas**: *Mathematical Foundations*, *The Single Qubit*, *Entanglement & Protocols*, *Quantum Algorithms*, *Noise, Hardware & NISQ*, and *Fault Tolerance & Frontiers*.
- **Guided Knowledge Bridges (All 18 Chapters)**: Intuition Bridge cards, Plain-English equation lead-ins, Symbol Decoders, 3-step Worked Numerical Examples, and Common Misconception cards (`Guided` | `Compact` reader toggle).
- **7 Embedded Interactive Physics Figures**: Complex Phasor Interference, 3D Bloch Sphere Parameterizer, Born’s Rule & Multi-Basis Shot Sampler ($X, Y, Z$), CHSH Bell Nonlocality Experiment, Grover’s 2D Geometric Rotation Plane, $T_1 / T_2$ Decoherence & Density Matrix Simulator, and Rotated Distance-3 Surface Code Syndrome Lattice.
- **Exact Statevector Quantum Lab (1–5 Qubits)**: 16 single- and multi-qubit gates, 9 curated algorithm presets, step-by-step time-slice scrubber, amplitude phase discs, partial-trace Bloch spheres with purity $\mathrm{Tr}(\rho^2)$ & von Neumann entropy $S(\rho)$, Monte Carlo shot sampler, and OpenQASM 2.0 export.

## Volume II · Lagrange — Humanoid Robotics

- **6-Part, 18-Chapter Curriculum Atlas**: *Spatial Geometry & Kinematics*, *Differential Kinematics & Manipulation*, *Dynamics, Actuators & Control*, *Bipedal Locomotion & Balance*, *State Estimation, Perception & MPC*, and *Deep RL, Imitation & Embodied VLA*.
- **Guided Knowledge Bridges (All 18 Chapters)**: Everyday intuition anchors, Plain-English lead-ins, Symbol Decoders, worked numerical examples, and Common Misconceptions across all 18 chapters.
- **6 Embedded Interactive Physics Figures**: $\mathrm{SO}(3)$ Euler vs. Unit-Quaternion Rotation Inspector, 3-Link Arm Jacobian IK Workbench, 1-DoF Joint PID & Impedance Dynamics Simulator, Sagittal CoM / ZMP Stability Margin Sandbox, IMU Gyro+Accel Complementary Filter Fusion Lab, and Sim-to-Real RL Gait Policy Playground.
- **Interactive Humanoid Robotics Lab (3 Workbenches)**: Whole-Body Balance & Joint Torques, 3-Link Arm Jacobian IK Studio, and LIPM Walking & Capture-Point Push-Recovery.

## Volume III · Franklin — Biotechnology & Synthetic Biology

- **6-Part, 18-Chapter Curriculum Atlas**: *Molecular Foundations & Central Dogma*, *Kinetics, Circuits & Cellular Thermodynamics*, *Reading, Writing & Assembling DNA*, *CRISPR & Precision Genome Engineering*, *Therapeutics, Biomanufacturing & Clinical PK/PD*, and *Omics, AI Protein Design & Biofoundries*.
- **Guided Knowledge Bridges (All 18 Chapters)**: Full Intuition Bridges, Plain-English equation lead-ins, Symbol Decoders, 3-step Worked Numerical Examples, and Common Misconceptions on every chapter.
- **6 Embedded Interactive Biology Figures**: Live DNA→mRNA→Protein Codon Translator & Mutation Classifier, Michaelis–Menten Enzyme Kinetics Curve, Hill Cooperativity Switch Playground, Exponential PCR & qPCR $C_t$ Simulator, CRISPR-Cas9 Seed vs. Distal Mismatch Cleavage Explorer, and Clinical PK/PD Therapeutic Window Simulator.
- **Interactive Biotech Lab (3 Workbenches)**:
  - **CRISPR & Codon Designer**: Real-time DNA transcription/translation, SpCas9 `NGG` PAM discovery, point-mutation impact classification (silent, missense, nonsense), and guide-RNA mismatch specificity scoring.
  - **Synthetic Gene Circuits (RK4 ODE Studio)**: Coupled nonlinear ODE simulation of the Gardner Bistable Toggle Switch (with live chemical inducer pulses) and the Elowitz 3-Gene Repressilator oscillator.
  - **Clinical PK/PD Dosing Studio**: Multi-dose one-compartment plasma concentration curves overlaid on the Therapeutic Window ($\text{MEC}$ / $\text{MTC}$) with live Hill $E_{\max}$ drug efficacy telemetry.

## Shared Study Superpowers

- **Highlight-to-ELI5 & Floating AI Tutor**: Highlight any passage in any volume to trigger `ELI5`, `Intuition`, `Ask Tutor`, or `+ Note`, or chat in the docked **Hilbert (`ψ`) / Lagrange (`ℒ`) / Franklin (`ℱ`) AI Tutor** panel (instant built-in engine + optional BYOK **GLM / Z.ai**, **Gemini**, and **OpenAI** API key support).
- **Margin Study Notebook (`N` shortcut)**: Slide-over notebook with domain-specific quick math symbol bars, live KaTeX preview, highlight quote clipping, one-click Tutor reply capture, tag filtering, cross-volume search, and tri-volume Markdown (`.md`) export.
- **Reference Compendium & Study Ledger**: Interactive gate / equation / law inspectors, searchable glossaries (28 terms per volume), Socratic concept checks, active recall flashcards, Archival Ivory / Observatory Slate themes, and persistent local mastery tracking.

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
