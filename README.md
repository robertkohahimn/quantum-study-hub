# Hilbert — Quantum Computing Study Hub

An interactive treatise and exact multi-qubit statevector laboratory for studying quantum computing from first principles (complex amplitudes and Dirac notation) to fault-tolerant frontiers (stabilizer codes and rotated surface codes).

## Highlights

- **6-Part, 18-Chapter Curriculum Atlas**: Structured progression covering *Mathematical Foundations*, *The Single Qubit*, *Entanglement & Protocols*, *Quantum Algorithms*, *Noise, Hardware & NISQ*, and *Fault Tolerance & Frontiers*.
- **KaTeX Mathematical Typesetting**: Formal derivations, matrix representations, and inline Dirac notation rendered crisply throughout.
- **7 Embedded Interactive Physics Figures**:
  - Complex Amplitude Phasor Interference Workbench
  - Interactive 3D Bloch Sphere Parameterizer (drag-to-orbit)
  - Born’s Rule & Multi-Basis Shot Sampler ($X, Y, Z$)
  - CHSH Bell Nonlocality Experiment (classical bound vs. Tsirelson’s $2\sqrt{2}$)
  - Grover’s 2D Geometric Rotation Plane
  - $T_1 / T_2$ Decoherence & Density Matrix Simulator
  - Rotated Distance-3 Surface Code Syndrome Lattice
- **Exact Statevector Quantum Lab (1–5 Qubits)**:
  - 16 single- and multi-qubit gates (`H, X, Y, Z, S, S†, T, T†, √X, Rx, Ry, Rz, CNOT, CZ, SWAP, Toffoli`)
  - 9 curated algorithm presets (Bell $|\Phi^+\rangle$, GHZ-3, Superdense Coding, Quantum Teleportation, Deutsch–Jozsa, Grover Search, 3-Qubit QFT, 3-Qubit Bit-Flip Error Correction)
  - Step-by-step time-slice scrubber, amplitude phase discs, partial-trace Bloch spheres with purity $\mathrm{Tr}(\rho^2)$ & von Neumann entropy $S(\rho)$, Monte Carlo shot sampler, and OpenQASM 2.0 exporter
- **Highlight-to-ELI5 & Floating AI Tutor**: Highlight any lesson passage to open a floating toolbar (`ELI5`, `Intuition`, `Ask Tutor`, `+ Note`), or open the docked lesson-aware AI Tutor panel (built-in instant engine + optional BYOK Gemini/OpenAI API key support).
- **Margin Study Notebook (`N` shortcut)**: Slide-over notebook with quick quantum math symbol insertion, live KaTeX preview, one-click lesson quote clipping, one-click saving of AI Tutor answers, tag filtering (`Insight`, `Formula`, `Question`, `Highlight`, `Tutor`), global search, and Markdown (`.md`) export.
- **Reference Compendium & Study Ledger**: Interactive gate matrix inspector, 28-term searchable quantum glossary, Socratic concept checks, active recall flashcards, and persistent local mastery tracking.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
