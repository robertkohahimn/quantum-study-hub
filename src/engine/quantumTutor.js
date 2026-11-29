/**
 * Hilbert Quantum Tutor Engine
 * - Built-in domain-grounded tutor covering all 18 chapters (Scratch -> Expert)
 *   with dedicated ELI5, Intuition, and Rigorous explanation layers.
 * - Optional Bring-Your-Own-Key (BYOK) live LLM connector (Gemini, OpenAI, Anthropic)
 *   stored purely client-side in localStorage for static GitHub Pages deployments.
 */

import { GLOSSARY_TERMS } from '../data/referenceData';
import { ROBOTICS_GLOSSARY } from '../data/roboticsReferenceData';
import { BIOTECH_GLOSSARY } from '../data/biotechReferenceData';

const ALL_GLOSSARY = [...GLOSSARY_TERMS, ...ROBOTICS_GLOSSARY, ...BIOTECH_GLOSSARY];

const CONCEPT_KB = [
  {
    id: 'complex-interference',
    keywords: ['amplitude', 'complex', 'phasor', 'interference', 'destructive', 'constructive', 'euler', 'global phase', 'relative phase', 'cross-term', 'e^{i', 'α', 'φ'],
    title: 'Complex Amplitudes & Interference',
    eli5: 'Imagine two ripples on a pond heading toward the same rubber duck. If two crests meet together, they make a giant splash (constructive interference). If a crest meets a trough, the water goes completely flat (destructive interference)! Classical probabilities are like adding marbles—adding more marbles can never leave you with zero. Quantum amplitudes are like arrows with both a length and a clock-hand direction (phase). When two arrows point in opposite directions, they cancel out completely to zero!',
    intuition: 'Every computational path carries a complex arrow $\\alpha = r e^{i\\phi}$. Before we compute probabilities, Nature adds all indistinguishable paths head-to-tail as vectors, and only then squares the length: $P = |\\alpha_1 + \\alpha_2|^2$. Global phase spins every arrow together without changing any lengths, whereas relative phase $\\Delta\\phi$ controls whether paths reinforce or cancel.',
    rigorous: 'Probability amplitudes live in $\\mathbb{C}$ rather than $\\mathbb{R}_{\\ge 0}$, producing the interference cross-term $2|\\alpha_1||\\alpha_2|\\cos(\\phi_2 - \\phi_1)$ in $|\\alpha_1 + \\alpha_2|^2$. Multiplying the entire ray by $e^{i\\gamma}$ leaves all projective probabilities $|\\langle m|e^{i\\gamma}\\psi\\rangle|^2$ invariant, so pure states correspond to rays in projective Hilbert space $\\mathbb{CP}^{2^n-1}$.',
  },
  {
    id: 'dirac-hilbert',
    keywords: ['dirac', 'ket', 'bra', 'hilbert', 'inner product', 'orthogonal', 'normalization', 'orthonormal', 'basis', 'column vector', 'conjugate transpose', '|0⟩', '|1⟩', '|+⟩'],
    title: 'Hilbert Spaces & Dirac Notation',
    eli5: 'Think of a ket $|\\psi\\rangle$ like a recipe card written vertically, and a bra $\\langle\\phi|$ like a mirror-flipped version written sideways so they can snap together like puzzle pieces: $\\langle\\phi|\\psi\\rangle$. If the puzzle pieces overlap completely, you get 1. If they are totally perpendicular—like North and East on a compass—their overlap is 0 (orthogonal), which means you can tell them apart with zero mistakes!',
    intuition: 'Dirac notation lets us write vectors without committing to a coordinate grid. A ket $|\\psi\\rangle$ is a column vector; its matching bra $\\langle\\psi|$ is its conjugate-transpose row vector. Normalization $\\langle\\psi|\\psi\\rangle = 1$ simply guarantees total probability equals 100%, and orthogonality $\\langle\\phi|\\psi\\rangle = 0$ is the exact condition for perfectly distinguishable quantum states.',
    rigorous: 'An $n$-qubit register inhabits the $2^n$-dimensional complex inner-product space $\\mathcal{H} = (\\mathbb{C}^2)^{\\otimes n}$. The inner product $\\langle\\phi|\\psi\\rangle = \\sum_k \\phi_k^* \\psi_k$ is sesquilinear (conjugate-linear in the first argument) and induces the $\\ell_2$ norm $\\||\\psi\\rangle\\| = \\sqrt{\\langle\\psi|\\psi\\rangle} = 1$. Any orthonormal basis satisfies completeness $\\sum_k |e_k\\rangle\\langle e_k| = I$.',
  },
  {
    id: 'unitary-tensor',
    keywords: ['unitary', 'hermitian', 'reversible', 'eigenvalue', 'tensor', 'exponential', 'u†u', 'spectral', '2^n', 'petabyte', 'observable'],
    title: 'Unitary Operators & Tensor Products',
    eli5: 'A unitary gate is like spinning a globe without stretching, shrinking, or squashing it—you can always spin it right back to where it started! Because nothing gets squashed or erased, total probability always stays 100%. And a tensor product is why adding qubits gets huge so fast: each new qubit doesn’t just add 2 slots, it DOUBLES every slot you already had—like folding a piece of paper over and over until it reaches the Moon!',
    intuition: 'Quantum gates must be unitary ($U^\\dagger U = I$) so they preserve lengths and angles between statevectors—meaning every quantum gate is strictly reversible. Meanwhile, Hermitian operators ($H^\\dagger = H$) have real eigenvalues corresponding to physical measurement outcomes. Combining $n$ qubits via tensor products multiplies dimensions ($2 \\times 2 \\times \\cdots \\times 2 = 2^n$).',
    rigorous: 'Closed-system dynamics are governed by $U(t) = e^{-iHt/\\hbar} \\in U(2^n)$ generated by Hermitian Hamiltonians $H = \\sum_k \\lambda_k |\\lambda_k\\rangle\\langle\\lambda_k|$. Unitarity preserves the inner product $\\langle U\\phi|U\\psi\\rangle = \\langle\\phi|\\psi\\rangle$. Composite systems form $\\mathcal{H}_A \\otimes \\mathcal{H}_B$ of dimension $d_A d_B$, creating the exponential state space $\\mathbb{C}^{2^n}$.',
  },
  {
    id: 'bloch-sphere',
    keywords: ['bloch', 'sphere', 'superposition', 'theta', 'polar', 'azimuth', 'latitude', 'longitude', 'north pole', 'equator', 'antipodal', 'half-angle'],
    title: 'Superposition & The Bloch Sphere',
    eli5: 'Imagine a classical bit is a light switch that can ONLY be at the North Pole (0) or the South Pole (1) of a globe. A qubit can point to ANY city on the entire Earth! Standing on the equator means you are halfway between 0 and 1—a 50/50 superposition—and walking east or west around the equator changes your secret "phase" angle without changing your 50/50 odds.',
    intuition: 'Although a single qubit has two complex numbers (4 real numbers), normalization and global phase remove two parameters—leaving just latitude $\\theta$ and longitude $\\phi$ on a unit 3D sphere. Because the formula uses $\\theta/2$, orthogonal states like $|0\\rangle$ and $|1\\rangle$ sit 180° opposite each other at the poles.',
    rigorous: 'Any pure single-qubit ray can be written $|\\psi\\rangle = \\cos(\\theta/2)|0\\rangle + e^{i\\phi}\\sin(\\theta/2)|1\\rangle$. Its Bloch coordinates are expectation values $\\vec{r} = (\\langle X\\rangle, \\langle Y\\rangle, \\langle Z\\rangle) = (\\sin\\theta\\cos\\phi, \\sin\\theta\\sin\\phi, \\cos\\theta)$ with $\\|\\vec{r}\\| = 1$ for pure states and $\\|\\vec{r}\\| < 1$ for mixed states $\\rho = \\frac{1}{2}(I + \\vec{r}\\cdot\\vec{\\sigma})$.',
  },
  {
    id: 'single-gates',
    keywords: ['pauli', 'hadamard', 'clifford', 'non-clifford', 't gate', 's gate', 'euler', 'zyz', 'solovay', 'gottesman', 'rotation', 'rx', 'ry', 'rz', 'universal'],
    title: 'Single-Qubit Gates & Clifford Universality',
    eli5: 'Single-qubit gates are simply rigid turns of our Bloch globe! The X gate flips North to South like turning the globe upside down; the Z gate spins it halfway around like a top; and the Hadamard (H) gate tilts the North Pole straight onto the equator so 0 becomes a 50/50 mix. Clifford gates are like 90° turns on a Rubik’s cube—easy for a regular laptop to track. Adding the tiny 45° T-gate twist lets you reach ANY point on the globe and unlocks true quantum power!',
    intuition: 'Every single-qubit unitary is a 3D rotation $R_{\\hat{n}}(\\theta)$ of the Bloch sphere, and any rotation can be factored into three axis turns $R_z(\\beta)R_y(\\gamma)R_z(\\delta)$. By Gottesman–Knill, Clifford circuits ($\\{H, S, \\text{CNOT}\\}$) can be simulated efficiently on classical computers; the non-Clifford $T = R_z(\\pi/4)$ gate breaks that symmetry to achieve full universality.',
    rigorous: 'Pauli rotations $R_k(\\theta) = e^{-i\\theta\\sigma_k/2}$ generate $SU(2)$, which double-covers $SO(3)$. Hadamard conjugation maps $HXH = Z$ and $HZH = X$. By the Solovay–Kitaev theorem, the discrete universal set $\\{H, T\\}$ approximates any $U \\in SU(2)$ within operator norm $\\epsilon$ using $O(\\log^c(1/\\epsilon))$ gates.',
  },
  {
    id: 'measurement-cloning',
    keywords: ['measurement', 'born', 'collapse', 'projector', 'shot', 'no-cloning', 'clone', 'copy', 'basis rotation', 'readout'],
    title: 'Measurement, Born’s Rule & No-Cloning',
    eli5: 'Imagine a coin spinning fast on a table: while it spins, it isn’t heads or tails yet. The moment you slap your hand down on it (measurement), it has to pick one answer—and it forgets its spinning dance (collapse)! Because you only get one yes/no peek each time, you have to repeat the experiment many times ("shots") to learn the odds. And No-Cloning means Nature forbids a quantum photocopier: you can’t copy a secret spinning coin without disturbing it.',
    intuition: 'Projective measurement snaps $|\\psi\\rangle$ onto one of the measurement basis eigenstates with probability $p(m) = |\\langle m|\\psi\\rangle|^2$. Since hardware usually only measures in the Z basis, we measure in X or Y by rotating first ($H$ for X; $S^\\dagger$ then $H$ for Y). Linearity of quantum gates makes cloning impossible because preserving inner products forces $\\langle\\phi|\\psi\\rangle = \\langle\\phi|\\psi\\rangle^2$, which only works for orthogonal classical states.',
    rigorous: 'Given orthogonal projectors $\\{P_m\\}$ with $\\sum_m P_m = I$, outcome $m$ occurs with probability $p(m) = \\langle\\psi|P_m|\\psi\\rangle$ and post-measurement state $P_m|\\psi\\rangle/\\sqrt{p(m)}$. Unitary cloning $U|\\psi\\rangle|0\\rangle = |\\psi\\rangle|\\psi\\rangle$ requires $\\langle\\phi|\\psi\\rangle = (\\langle\\phi|\\psi\\rangle)^2 \\implies \\langle\\phi|\\psi\\rangle \\in \\{0, 1\\}$, ruling out universal copying of non-orthogonal states.',
  },
  {
    id: 'entanglement-bell',
    keywords: ['entangle', 'bell', 'separable', 'partial trace', 'entropy', 'purity', 'ebit', 'ghz', 'phi+', 'psi-', 'reduced density'],
    title: 'Entanglement & The Bell Basis',
    eli5: 'Imagine a pair of magic socks knitted together as one unit: neither sock has decided whether it’s red or blue on its own—if you look at just ONE sock, it looks completely random 50/50! Yet the instant you peek at your left sock and see red, your friend’s right sock across the galaxy is guaranteed to match. The pair as a whole has a crystal-clear rule, even though each individual piece looks totally fuzzy on its own.',
    intuition: 'A state like $|\\Phi^+\\rangle = (|00\\rangle + |11\\rangle)/\\sqrt{2}$ cannot be written as $|\\psi\\rangle_A \\otimes |\\phi\\rangle_B$. When you trace out Bob’s qubit, Alice’s reduced density matrix is $\\rho_A = I/2$—putting her Bloch vector right at the dead center ($r = 0$, purity $0.5$, entanglement entropy $1$ ebit) even though the 2-qubit system is 100% pure!',
    rigorous: 'A bipartite pure state $|\\Psi\\rangle_{AB}$ is entangled iff its Schmidt rank exceeds 1 (for 2 qubits, $\\alpha\\delta - \\beta\\gamma \\neq 0$). Tracing out subsystem $B$ yields $\\rho_A = \\mathrm{Tr}_B(|\\Psi\\rangle\\langle\\Psi|)$, whose von Neumann entropy $S(\\rho_A) = -\\mathrm{Tr}(\\rho_A\\log_2\\rho_A)$ uniquely quantifies pure-state bipartite entanglement in ebits.',
  },
  {
    id: 'chsh-bell-inequality',
    keywords: ['chsh', 'nonlocal', 'hidden variable', 'tsirelson', 'no-signaling', 'epr', 'aspect', 'clauser', 'zeilinger', '2√2', '2.828', 'faster-than-light', 'ftl'],
    title: 'Bell’s Inequality & CHSH Nonlocality',
    eli5: 'Suppose two friends Alice and Bob go into separate rooms to play a trivia game where they can’t talk. If they only use pre-agreed cheat sheets written beforehand (classical hidden variables), the best score they can EVER reach is 2.0. But if they share a pair of entangled quantum particles, they can coordinate their answers better than any cheat sheet in the universe—scoring 2.83! Still, neither one can use it to send a secret text message faster than light.',
    intuition: 'CHSH tests whether measurement outcomes were secretly pre-decided locally before measurement. Any local hidden-variable theory is mathematically trapped at $|S| \\le 2$. Measuring a singlet at angles $0^\\circ, 45^\\circ, 22.5^\\circ, 67.5^\\circ$ hits Tsirelson’s quantum ceiling $S = 2\\sqrt{2} \\approx 2.828$. It cannot send FTL signals because Bob’s local outcomes stay strictly 50/50 regardless of what Alice does.',
    rigorous: 'For local deterministic assignments $A, A\', B, B\' \\in \\{\\pm 1\\}$, $|A(B-B\') + A\'(B+B\')| = 2$, yielding $|S_{\\text{LHV}}| \\le 2$. Quantum mechanics yields $E(a,b) = -\\cos(2(a-b))$ on $|\\Psi^-\\rangle$, achieving Tsirelson’s bound $\\|\\mathcal{B}\\| = 2\\sqrt{2}$ while obeying no-signaling $\\mathrm{Tr}_A((U_A \\otimes I)\\rho_{AB}(U_A^\\dagger \\otimes I)) = \\rho_B$.',
  },
  {
    id: 'teleportation-superdense',
    keywords: ['teleport', 'superdense', 'holevo', 'deferred', 'feed-forward', 'recovery', 'alice', 'bob', 'cbit'],
    title: 'Superdense Coding & Quantum Teleportation',
    eli5: 'Quantum teleportation doesn’t beam a physical object through space like Star Trek—it beams the exact quantum *recipe*! Alice mixes her secret qubit with her half of a magic entangled pair, which scrambles her original copy (so no clone is left behind) and gives her 2 ordinary coin-flip numbers. She texts those 2 ordinary bits to Bob, and Bob uses them as instructions to twist his half of the pair into the EXACT original quantum state!',
    intuition: 'Superdense coding and teleportation are exact duals: sharing 1 ebit lets 1 qubit carry 2 classical bits (superdense), or lets 2 classical bits transfer 1 arbitrary unknown qubit (teleportation). Bob applies $Z^{m_0}X^{m_1}$ based on Alice’s Bell-measurement bits $(m_0, m_1)$. Relativity stays safe because Bob needs Alice’s 2 classical bits before his qubit becomes $|\\psi\\rangle$.',
    rigorous: 'Expanding $|\\psi\\rangle_0|\\Phi^+\\rangle_{12}$ in the Bell basis on qubits $(0,1)$ yields $\\frac{1}{2}\\sum_{m_0,m_1} |B_{m_0 m_1}\\rangle_{01} (X^{m_1}Z^{m_0}|\\psi\\rangle)_2$. Upon classical communication of $(m_0, m_1)$, Bob applies $Z^{m_0}X^{m_1}$ to recover $|\\psi\\rangle$ with unit fidelity without violating No-Cloning or No-Signaling.',
  },
  {
    id: 'phase-kickback-dj',
    keywords: ['kickback', 'deutsch', 'jozsa', 'bernstein', 'vazirani', 'oracle', 'constant', 'balanced', 'ancilla'],
    title: 'Phase Kickback & Deutsch–Jozsa',
    eli5: 'Imagine you have a mystery coin that is either fake (same face on both sides) or fair (half heads, half tails). Classically you have to flip it again and again to be sure. Deutsch–Jozsa uses a clever boomerang trick called phase kickback: it sends a wave through ALL inputs at once, bounces each answer back as a + or − tilt on the input wave, and checks if everything cancels out! If it’s fair (balanced), every + cancels a −, so you know the answer in ONE single peek!',
    intuition: 'If we wrote oracle output $f(x)$ directly into a $|0\\rangle$ ancilla, it would entangle with $|x\\rangle$ and ruin interference. Preparing the target in $|{-}\\rangle$ (an eigenstate of $X$ with eigenvalue $-1$) kicks the value $(-1)^{f(x)}$ back onto the query register as a relative phase while keeping the ancilla completely unentangled.',
    rigorous: 'Since $X|{-}\\rangle = -|{-}\\rangle$, $U_f|x\\rangle|{-}\\rangle = (-1)^{f(x)}|x\\rangle|{-}\\rangle$. Applying $H^{\\otimes n}$ maps the amplitude of $|0^n\\rangle$ to $2^{-n}\\sum_x (-1)^{f(x)}$, giving $|\\alpha_{0^n}|^2 = 1$ for constant $f$ and $0$ for balanced $f$ in 1 query vs. $2^{n-1}+1$ deterministic classical queries.',
  },
  {
    id: 'grover',
    keywords: ['grover', 'search', 'amplification', 'diffusion', 'inversion about the mean', 'souffle', 'over-rotat', 'bbbv', '√n', 'sqrt(n)', 'quadratic'],
    title: 'Grover’s Amplitude Amplification',
    eli5: 'Imagine looking for one hidden golden key inside 100 closed boxes. Normally you’d check about 50 boxes. Grover’s algorithm puts a tiny bit of quantum wave in ALL 100 boxes at once, flips the golden box’s wave upside down (Oracle), and then flips every wave around the average height (Diffusion)—which catapults the golden box way higher than the rest! Repeat about 8 times and the golden box towers over everything. Just don’t go too far, or it swings right back down!',
    intuition: 'Each Grover iteration composes two reflections—first across the unmarked states $|s_\\perp\\rangle$, then across the initial uniform state $|s\\rangle$—which equals a fixed 2D rotation by $2\\theta \\approx 2/\\sqrt{N}$ toward target $|\\omega\\rangle$. Stopping at $k \\approx \\frac{\\pi}{4}\\sqrt{N}$ maximizes $\\sin^2((2k+1)\\theta)$ near 100%.',
    rigorous: 'In $\\mathrm{span}\\{|s_\\perp\\rangle, |\\omega\\rangle\\}$ with $\\sin\\theta = \\sqrt{M/N}$, $G = (2|s\\rangle\\langle s| - I)(I - 2|\\omega\\rangle\\langle\\omega|)$ rotates by $2\\theta$, giving $G^k|s\\rangle = \\sin((2k+1)\\theta)|\\omega\\rangle + \\cos((2k+1)\\theta)|s_\\perp\\rangle$. By the BBBV adversary bound, $\\Omega(\\sqrt{N})$ queries is strictly optimal for unstructured search.',
  },
  {
    id: 'qft-qpe',
    keywords: ['fourier', 'qft', 'qpe', 'phase estimation', 'frequency', 'eigenphase', 'fft', 'binary fraction', 'hhl'],
    title: 'Quantum Fourier Transform & Phase Estimation',
    eli5: 'When you hear a musical chord on a piano, your ear separates the messy sound wave into the individual notes (C, E, G)—that’s a Fourier Transform! The Quantum Fourier Transform does the exact same thing to hidden spinning clock-hands (phases) on qubits, turning invisible phase patterns into plain 0s and 1s you can read out. Phase Estimation uses that musical ear to measure the exact "pitch" (eigenvalue) of any quantum machine!',
    intuition: 'Even though the QFT acts on $2^n$ amplitudes, its output factorizes into an unentangled product of single-qubit phase states, needing only $O(n^2)$ gates. QPE applies controlled powers $U^{2^j}$ to kick binary multiples of eigenphase $\\varphi$ into the counting register, then runs $\\text{QFT}^\\dagger$ to read out the binary digits of $\\varphi$.',
    rigorous: '$\\text{QFT}|x\\rangle = 2^{-n/2}\\sum_k e^{2\\pi i xk / 2^n}|k\\rangle$ requires $n(n+1)/2$ elementary gates. In QPE, $t = m + \\lceil\\log_2(2 + 1/(2\\epsilon))\\rceil$ counting qubits estimate $\\varphi$ in $U|u\\rangle = e^{2\\pi i\\varphi}|u\\rangle$ to $m$ bits with success probability $\\ge 1 - \\epsilon$.',
  },
  {
    id: 'shor',
    keywords: ['shor', 'factor', 'rsa', 'order', 'period', 'modular', 'continued fraction', 'euclid', 'gcd', 'cryptography'],
    title: 'Shor’s Factoring Algorithm',
    eli5: 'Breaking a giant secret lock (RSA) means figuring out which two mystery prime numbers multiplied together to make a huge number $N$. Checking numbers one by one takes billions of years. Shor realized that multiplying a number by itself repeatedly modulo $N$ creates a repeating musical rhythm (period $r$). A quantum computer uses its Fourier "musical ear" (QPE) to hear that rhythm instantly—and once you know the rhythm, basic school math cracks the lock in seconds!',
    intuition: 'Factoring reduces classically to finding the multiplicative order $r$ where $a^r \\equiv 1 \\pmod{N}$. Preparing the target register in $|1\\rangle$ miraculously prepares an equal superposition of all $r$ eigenstates $|u_s\\rangle$ of modular multiplication $U_a$, so QPE samples $s/r$ and classical continued fractions extract $r$.',
    rigorous: 'Given random $a$ coprime to $N$, QPE on $U_a|y\\rangle = |ay \\bmod N\\rangle$ with initial state $|1\\rangle = r^{-1/2}\\sum_{s=0}^{r-1}|u_s\\rangle$ yields a $2n$-bit approximation to $s/r$. Continued fractions recover $r$ in $O(n^3)$ total gates, and $\\gcd(a^{r/2}\\pm 1, N)$ yields nontrivial factors with probability $\\ge 1/2$.',
  },
  {
    id: 'decoherence-density',
    keywords: ['decoherence', 'density matrix', 'kraus', 't1', 't2', 'relaxation', 'dephasing', 'damping', 'lindblad', 'cptp', 'noise', 'coherence', 'mixed'],
    title: 'Density Matrices & T₁ / T₂ Decoherence',
    eli5: 'A qubit is like a fragile soap bubble holding a secret song. Two things ruin it: $T_1$ (energy relaxation) is like the bubble slowly losing air and falling to the floor ($|1\\rangle \\to |0\\rangle$). $T_2$ (dephasing) is like a breeze jiggling the bubble’s rhythm until the song turns to static—even before it hits the floor! Because falling to the floor ALSO ruins the song, the rhythm can never outlast twice the fall time ($T_2 \\le 2T_1$).',
    intuition: 'When a qubit interacts with an unobserved environment, we replace $|\\psi\\rangle$ with a density matrix $\\rho$. Diagonal entries $\\rho_{00}, \\rho_{11}$ are classical populations (decaying via $T_1$), while off-diagonal entries $\\rho_{01}, \\rho_{10}$ carry quantum phase coherence (decaying via $T_2$). Geometrically, noise shrinks the Bloch vector inside the sphere.',
    rigorous: 'Open-system evolution is represented by CPTP maps $\\mathcal{E}(\\rho) = \\sum_k E_k \\rho E_k^\\dagger$ with $\\sum_k E_k^\\dagger E_k = I$. Under combined amplitude damping ($T_1$) and pure dephasing ($T_\\phi$), $\\rho_{11}(t) = \\rho_{11}(0)e^{-t/T_1}$ and $\\rho_{01}(t) = \\rho_{01}(0)e^{-t/T_2}$ where $1/T_2 = 1/(2T_1) + 1/T_\\phi \\implies T_2 \\le 2T_1$.',
  },
  {
    id: 'hardware',
    keywords: ['transmon', 'superconducting', 'josephson', 'anharmonic', 'trapped ion', 'neutral atom', 'rydberg', 'divincenzo', 'tweezer', 'dilution', 'phonon'],
    title: 'Physical Qubit Hardware Architectures',
    eli5: 'Engineers build qubits in totally different ways! Superconducting chips are tiny cold electrical circuits frozen colder than outer space—super fast like sports cars, but neighbors can only talk to nearby neighbors. Trapped ions are real single atoms floating in vacuum held by lasers—super accurate and every atom can talk to any other atom, just slower. Neutral atoms are held in beams of light ("optical tweezers") and can literally be picked up and moved around mid-calculation!',
    intuition: 'Every physical qubit must isolate two clean energy levels without leaking to level $|2\\rangle$—transmons achieve this via nonlinear Josephson junctions. Each hardware family trades off gate speed (tens of ns for transmons vs. $\\mu$s for ions), two-qubit gate fidelity, and connectivity topology (2D fixed grid vs. all-to-all phonons vs. reconfigurable Rydberg arrays).',
    rigorous: 'Transmon Hamiltonians $\\hat{H} = 4E_C(\\hat{n}-n_g)^2 - E_J\\cos\\hat{\\varphi}$ in the $E_J/E_C \\gg 1$ regime suppress charge noise exponentially while retaining sufficient anharmonicity $\\alpha \\approx -E_C$. Trapped ions use Mølmer–Sørensen spin-phonon gates, while neutral atoms exploit Rydberg van der Waals blockade for native CZ/CCZ gates and coherent shuttling.',
  },
  {
    id: 'vqe-qaoa',
    keywords: ['vqe', 'qaoa', 'variational', 'ansatz', 'barren plateau', 'parameter-shift', 'rayleigh', 'ritz', 'chemistry', 'hamiltonian', 'gradient'],
    title: 'Variational Algorithms (VQE, QAOA) & Barren Plateaus',
    eli5: 'Imagine trying to find the lowest valley in a foggy mountain range using a short quantum circuit with adjustable knobs (VQE). You turn the knobs, ask the quantum chip "how high am I?", and let a normal computer nudge the knobs downhill! The problem with making the circuit too big and random is a "barren plateau"—the whole landscape flattens into a giant endless desert where every direction looks equally flat, so you don’t know which way is downhill!',
    intuition: 'VQE relies on the Rayleigh–Ritz theorem ($\\langle\\psi(\\theta)|H|\\psi(\\theta)\\rangle \\ge E_0$) so lowering energy always gets closer to the true molecular ground state. Exact derivatives come from shifting parameters by $\\pm\\pi/2$ (parameter-shift rule). Deep unstructured ansatzes concentrate measure like random high-dimensional spheres, causing gradients to shrink as $O(2^{-n})$.',
    rigorous: 'For Pauli-generated gates $e^{-i\\theta P/2}$, $\\partial_\\theta\\langle H\\rangle = \\frac{1}{2}[\\langle H\\rangle(\\theta+\\pi/2) - \\langle H\\rangle(\\theta-\\pi/2)]$. When an ansatz forms an approximate unitary 2-design, Haar-measure concentration forces $\\mathrm{Var}(\\partial_k E) \\in O(2^{-n})$ (barren plateaus), motivating symmetry-preserving, shallow, or local-cost ansatzes.',
  },
  {
    id: 'stabilizer-qec',
    keywords: ['stabilizer', 'qec', 'error correction', 'syndrome', 'parity', 'shor 9', 'steane', 'css', 'discretiz', 'analog', 'code distance', '[[', 'laflamme'],
    title: 'Stabilizer Formalism & Quantum Error Correction',
    eli5: 'How do you fix a typo in a secret quantum letter if reading the letter destroys it?! Instead of reading what the qubits SAY, you only ask neighbors "do you two AGREE or DISAGREE?" (a parity check!). If qubit 1 disagrees with qubit 2 and 3, you know qubit 1 got flipped—without EVER peeking at the secret message inside! Better yet, asking that yes/no question forces any tiny fuzzy wobble to snap into either "totally fine" or "clean flip", making it fixable!',
    intuition: 'Quantum error correction beats No-Cloning by spreading 1 logical qubit into an entangled subspace of $n$ physical qubits. Measuring commuting Pauli stabilizers ($Z_0Z_1, Z_1Z_2, \\dots$) reveals only the error syndrome ($-1$ whenever an error anti-commutes with a check), simultaneously discretizing continuous analog noise into digital Pauli errors.',
    rigorous: 'A $[[n, k, d]]$ stabilizer code is the joint $+1$ eigenspace of an Abelian subgroup $\\mathcal{S} \\subset \\mathcal{P}_n$ ($-I \\notin \\mathcal{S}$) with $n-k$ independent generators. An error $E$ triggers generator $g$ iff $Eg = -gE$, allowing correction of any $t = \\lfloor(d-1)/2\\rfloor$ arbitrary single-qubit Pauli errors (and linear combinations thereof).',
  },
  {
    id: 'surface-code',
    keywords: ['surface code', 'plaquette', 'threshold', 'eastin', 'knill', 'magic state', 'distillation', 'lattice surgery', 'mwpm', 'qldpc', 'kitaev', 'topological', 'fault-tolerant'],
    title: 'The Surface Code & Fault-Tolerant Thresholds',
    eli5: 'Picture a checkerboard where every white square checks for bit-flip bugs (X errors) and every colored square checks for phase-flip bugs (Z errors). Whenever a single qubit glitches, the two neighboring alarm tiles light up red so a classical referee can instantly spot and fix it! As long as your physical hardware makes fewer than ~1 mistake in 100 tries (below threshold), making the checkerboard bigger makes the logical qubit millions of times safer!',
    intuition: 'Kitaev’s surface code needs only 2D nearest-neighbor wires and achieves a ~1% threshold. Below threshold, logical failure shrinks exponentially as $(p/p_{\\text{th}})^{(d+1)/2}$ because an undetected logical error must form an unbroken chain spanning opposite borders. Since Eastin–Knill forbids universal transversal gates, fault-tolerant machines combine lattice surgery (Clifford) with magic-state factories (logical $T$).',
    rigorous: 'A rotated distance-$d$ surface code encodes $k=1$ logical qubit in $d^2$ data qubits and $d^2-1$ measure ancillas with weight-4 bulk $X^{\\otimes 4}/Z^{\\otimes 4}$ stabilizers. Logical operators $X_L, Z_L$ are non-trivial boundary-to-boundary strings ($X_L Z_L = -Z_L X_L$). Decoding pairs $-1$ defects via MWPM; non-Clifford $T$ gates are injected via magic-state distillation.',
  },
  // ---- Humanoid Robotics Concept Knowledge Base ----
  {
    id: 'rob-so3-quaternions',
    keywords: ['so(3)', 'quaternion', 'gimbal lock', 'euler', 'roll', 'pitch', 'yaw', 'rotation matrix', 'se(3)', 'homogeneous', 'screw', 'twist', 'wrench', 'poe'],
    title: '3D Rotations, Quaternions & SE(3)',
    eli5: 'Imagine steering a toy airplane with three separate hinges (roll, pitch, yaw). If you point the nose straight up to the ceiling (90° pitch), two of the hinges line up on top of each other—suddenly you lose a steering direction! That’s **gimbal lock**. A **unit quaternion** skips the three nested hinges and simply says: "pick one arrow in 3D space and spin around it by angle $\\theta$"—so a humanoid can do a full backflip without ever getting stuck!',
    intuition: 'Rotation matrices $R \\in SO(3)$ satisfy $R^T R = I$ so inverting an orientation is just a transpose. Combining $R$ and position $p$ into a $4\\times 4$ matrix $T \\in SE(3)$ lets you chain transforms from pelvis to fingertip via matrix multiplication, while unit quaternions keep floating-base attitude completely free of singularities.',
    rigorous: 'Rigid motions inhabit the Lie group $SE(3) = SO(3) \\ltimes \\mathbb{R}^3$ with analytical inverse $T^{-1} = [R^T, -R^T p; 0, 1]$. Product of Exponentials $T(\\theta) = \\prod_i e^{[\\mathcal{S}_i]\\theta_i} M$ eliminates DH frame ambiguity, and virtual work enforces velocity-wrench duality $\\mathcal{V} = J\\dot{q} \\iff \\tau = J^T\\mathcal{F}$.',
  },
  {
    id: 'rob-ik-jacobian',
    keywords: ['inverse kinematics', 'jacobian', 'singularity', 'manipulability', 'null-space', 'null space', 'redundant', '7-dof', 'damped least', 'dls', 'dexterous', 'floating base', 'urdf'],
    title: 'Inverse Kinematics, Jacobians & Redundancy',
    eli5: 'Forward kinematics is easy: if I tell you how much to bend your shoulder and elbow, you immediately know where your hand ends up. **Inverse kinematics** is the reverse puzzle: I point to a cookie jar and ask "how should you bend your shoulder and elbow to touch it?" Notice you can keep your hand glued to the jar while still wiggling your elbow up and down—that extra wiggle room is called the **null space**! And if you stretch your arm totally straight, it locks up (a **singularity**), which is why walking humanoids keep their knees slightly bent!',
    intuition: 'The Jacobian $J(q)$ is the local speedometer converting joint speeds into hand speeds ($\\dot{x} = J\\dot{q}$). Damped Least-Squares IK ($\\Delta q = J^T(JJ^T + \\lambda^2 I)^{-1}e$) steps smoothly toward the target without exploding near singularities where manipulability $w = \\sqrt{\\det(JJ^T)} \\to 0$.',
    rigorous: 'For redundant manipulators ($n > m$), $\\dot{q} = J^+\\dot{x}^* + (I - J^+J)\\dot{q}_0$ tracks primary task $\\dot{x}^*$ while projecting posture/collision avoidance $\\dot{q}_0$ into $\\ker(J)$. Regularizing $(JJ^T + \\lambda^2 I)^{-1}$ bounds singular values $\\sigma_i / (\\sigma_i^2 + \\lambda^2)$ near kinematic singularities.',
  },
  {
    id: 'rob-dynamics-actuators',
    keywords: ['euler-lagrange', 'lagrange', 'rnea', 'aba', 'featherstone', 'qdd', 'quasi-direct', 'harmonic', 'reflected inertia', 'backdriv', 'gear ratio', 'roller-screw', 'actuator', 'torque'],
    title: 'Floating-Base Dynamics & QDD Actuators',
    eli5: 'Try spinning a bicycle wheel by pushing the pedals in the highest gear—it feels super heavy and hard to push backward! A gearbox multiplies motor strength by $N$, **but** it makes the motor’s spinning weight feel $N^2$ times heavier! A 100:1 gearbox feels 10,000× stiffer—like landing on concrete stilts. Modern humanoids use **Quasi-Direct Drives (QDD)** with low gear ratios (around 8:1) so their legs feel springy, survive hard landings, and can sense forces just by feeling the motor electricity!',
    intuition: 'A humanoid’s floating pelvis has 6 unactuated degrees of freedom ($M\\ddot{q} + C\\dot{q} + g = S^T\\tau + J_c^T f_c$), so it can only accelerate its body by pushing against the ground. Keeping gear ratios low ($I_{\\text{ref}} = N^2 I_m$) and placing heavy motors high in the thigh gives explosive swing speed and natural impact compliance.',
    rigorous: 'Floating-base rigid-body dynamics follow $M(q)\\ddot{q} + C(q,\\dot{q})\\dot{q} + g(q) = S^T\\tau + J_c^T f_c$, solved in $O(n)$ via RNEA (inverse dynamics) and ABA (forward dynamics). Actuator reflected inertia $I_{\\text{ref}} = N^2 I_{\\text{rotor}}$ governs impact impulse and force transparency, favoring low-$N$ pancake BLDC QDDs or high-efficiency planetary roller screws.',
  },
  {
    id: 'rob-pid-impedance',
    keywords: ['pid', 'impedance', 'compliance', 'stiffness', 'damping', 'overshoot', 'operational-space', 'osc', 'gravity compensation', 'kp', 'kd'],
    title: 'PID, Impedance & Operational-Space Control',
    eli5: 'Imagine holding a mug with a stiff robot claw vs. your own hand. If a robot uses pure stiff position control, bumping into a table makes it push harder and harder until something breaks! **Impedance control** programs the motors to act like a gentle invisible spring ($K_p$) paired with a shock absorber ($K_d$): stiff enough to hold things accurately, yet soft enough to yield safely when it touches a person or table.',
    intuition: 'In $\\tau = K_p(q^* - q) - K_d\\dot{q} + g(q)$, $K_p$ pulls the joint toward target $q^*$, $K_d$ kills ringing overshoot (targeting damping ratio $\\zeta \\approx 1$), and $g(q)$ cancels steady-state gravity sag. Operational-Space Control projects those virtual springs straight into 3D Cartesian hand space.',
    rigorous: 'Joint-space PD+G control $\\tau = K_p(q^*-q) - K_d\\dot{q} + g(q)$ guarantees global asymptotic stability via Lyapunov candidate $V = \\frac{1}{2}\\dot{q}^T M\\dot{q} + \\frac{1}{2}e^T K_p e$. Operational-Space Control $\\tau = J^T \\Lambda(q)(\\ddot{x}^* + K_x e_x - D_x \\dot{x}) + h$ decouples task-space inertia $\\Lambda = (J M^{-1} J^T)^{-1}$.',
  },
  {
    id: 'rob-lipm-zmp-dcm',
    keywords: ['lipm', 'zmp', 'zero-moment', 'support polygon', 'capture point', 'dcm', 'divergent component', 'push recovery', 'wbc', 'quadratic program', 'friction cone', 'tipping', 'balance'],
    title: 'LIPM, ZMP, Capture Point & Whole-Body QP',
    eli5: 'Think of balancing a broomstick upside down on your palm. The **Zero-Moment Point (ZMP)** is where you push upward on the broom—for a humanoid, it MUST stay inside the footprint of its shoes or the robot tips over! And if someone shoves you while walking, the **Capture Point** ($\\xi$) is the exact spot on the floor where you have to land your next step so you stop smoothly instead of falling flat on your face!',
    intuition: 'LIPM simplifies walking to $\\ddot{x} = \\omega_0^2(x - p_{\\text{ZMP}})$: to accelerate forward, shift ZMP backward toward your heel! Factoring out the Capture Point $\\xi = x + \\dot{x}/\\omega_0$ gives an exact footstep target for push recovery, while a 1,000 Hz Whole-Body QP coordinates all 35 joints without violating friction cones ($|f_x| \\le \\mu f_z$).',
    rigorous: 'With $\\omega_0 = \\sqrt{g/z_c}$, LIPM splits into $\\dot{x} = \\omega_0(\\xi - x)$ and $\\dot{\\xi} = \\omega_0(\\xi - p_{\\text{ZMP}})$. Placing $p_{\\text{ZMP}} = \\xi$ yields $\\dot{\\xi} = 0$ and exponential CoM convergence. Whole-Body QP minimizes $\\sum w_k\\|J_k\\ddot{q} + \\dot{J}_k\\dot{q} - \\ddot{x}_k^*\\|^2$ subject to floating-base dynamics, unilateral friction pyramids, and actuator limits.',
  },
  {
    id: 'rob-estimation-mpc',
    keywords: ['imu', 'gyro', 'accelerometer', 'ekf', 'kalman', 'inekf', 'odometry', 'slam', 'elevation map', 'lidar', 'mpc', 'model predictive', 'centroidal', 'receding horizon', 'trajopt'],
    title: 'IMU State Estimation, SLAM & Centroidal MPC',
    eli5: 'Inside a humanoid’s chest are two tiny inner-ear sensors: a **gyroscope** (smooth and fast, but slowly forgets which way is up) and an **accelerometer** (always knows where gravity pulls down, but gets rattled every time a foot stomps the floor). Sensor fusion (Kalman filtering) blends both so the robot stays steady even during stomping! Meanwhile, **MPC** is like playing chess 5 moves ahead—planning the next few footsteps, taking one step, and immediately replanning 50 times every second!',
    intuition: 'Contact-Aided EKF fuses IMU rates with stationary stance-foot kinematics ($v_{\\text{foot}} = 0$) to estimate pelvis velocity without GPS. Above it, a 2.5D elevation map tracks stairs and obstacles, while 50 Hz Centroidal MPC optimizes future ground forces over a receding horizon for dynamic walking and jumping.',
    rigorous: 'Complementary/EKF fusion combines high-pass gyro integration with low-pass gravity/kinematic updates (often on Lie group $SE_K(3)$ via InEKF). Centroidal MPC enforces $\\dot{l} = \\sum f_i + mg$ and $\\dot{k} = \\sum (p_i - p_{\\text{CoM}})\\times f_i + \\tau_i$ over horizon $H$ at 50–100 Hz feeding a 1 kHz WBC tracker.',
  },
  {
    id: 'rob-rl-diffusion-vla',
    keywords: ['ppo', 'reinforcement learning', 'sim-to-real', 'sim2real', 'domain randomization', 'asymmetric actor', 'diffusion policy', 'action chunk', 'act', 'teleoperation', 'vla', 'vision-language', 'cbf', 'control barrier', 'foundation'],
    title: 'RL Locomotion, Diffusion Policies & Humanoid VLAs',
    eli5: 'How do modern humanoids learn to walk on ice and fold laundry? For walking, engineers put **4,000 virtual robots** inside a video-game physics world with randomly slippery floors, heavy backpacks, and surprise shoves (**Domain Randomization**) so they practice years of walking in an afternoon! For delicate hands, **Diffusion Policies** watch humans teleoperate the robot and learn to paint smooth action sequences—never awkwardly averaging "go left" and "go right" into a crash! Finally, **VLAs** add a smart brain (System 2) to understand English commands while fast reflexes (System 1) move the body safely.',
    intuition: 'GPU-parallel PPO with Asymmetric Actor-Critic achieves zero-shot sim-to-real locomotion by hiding privileged sim state from the Actor. For bimanual dexterity, Action Chunking & Diffusion Policies capture multimodal human trajectories cleanly. Frontier VLAs pair a ~7 Hz Vision-Language Model with a ~100 Hz motor head and a 1 kHz Control Barrier Function safety shield.',
    rigorous: 'PPO optimizes clipped surrogate objective $L^{\\text{CLIP}}(\\theta)$ under randomized dynamics $p(\\phi)$ to close the sim-to-real gap. Diffusion Policies sample action chunks $A_t$ via iterative denoising $A_t^{k-1} = \\alpha(A_t^k - \\gamma\\varepsilon_\\theta(O_t, A_t^k, k)) + \\sigma z$. Dual-rate VLAs decouple semantic VLM reasoning from high-rate visuomotor flow/diffusion policies guarded by CBF-QP safety filters.',
  },
  {
    id: 'bio-central-dogma-proteins',
    keywords: ['dna', 'rna', 'mrna', 'codon', 'ribosome', 'central dogma', 'transcription', 'translation', 'amino acid', 'protein', 'folding', 'anfinsen', 'gibbs', 'enthalpy', 'entropy', 'base pair', 'melting', 'gc content', 'sickle'],
    title: 'Central Dogma, Codons & Protein Folding',
    eli5: 'Imagine DNA is the master cookbook locked inside the chef’s office (the nucleus). When the kitchen needs a dish, a scribe copies just one recipe onto a sticky note (**mRNA**) and hands it to a kitchen robot (the **ribosome**). The robot reads the sticky note three letters at a time (**codons**) and snaps together colored LEGO bricks (**amino acids**) into a necklace that magically origami-folds itself into a working molecular machine (a **protein**)!',
    intuition: 'DNA stores digital information in antiparallel base pairs ($A=T$ with 2 H-bonds, $G\\equiv C$ with 3 H-bonds, raising $T_m$). Three-base codons ($4^3 = 64$) encode 20 amino acids plus 3 stop signals, making the genetic code degenerate at the wobble position. Once synthesized, hydrophobic collapse drives folding toward the global Gibbs free-energy minimum $\\Delta G = \\Delta H - T\\Delta S < 0$.',
    rigorous: 'Genetic information flows via template-directed polymerization ($5\'\\to 3\'$ RNA Pol II transcription and peptidyl-transferase ribosomal translation). Duplex stability obeys nearest-neighbor thermodynamics $\\Delta G^\\circ = \\sum \\Delta G^\\circ_{\\text{nn}}$, while Anfinsen’s thermodynamic hypothesis states that the native fold minimizes $G(\\mathbf{r}) = H(\\mathbf{r}) - TS(\\mathbf{r})$ on a funnel-shaped energy landscape.',
  },
  {
    id: 'bio-kinetics-circuits-fba',
    keywords: ['michaelis', 'menten', 'enzyme', 'km', 'vmax', 'kcat', 'hill', 'cooperativity', 'toggle switch', 'repressilator', 'gene circuit', 'bistable', 'oscillator', 'flux balance', 'fba', 'stoichiometric', 'metabolism', 'thermodynamics'],
    title: 'Enzyme Kinetics, Hill Switches & Synthetic Gene Circuits',
    eli5: 'Think of an enzyme as a speedy grocery cashier: when only a few shoppers arrive, the checkout line speeds up linearly, but once the store is packed, the cashier hits top speed ($V_{\\max}$) and can’t scan any faster! Inside a cell, engineers also wire genes like light switches: a **Toggle Switch** puts two bossy genes face-to-face so whichever one shouts louder silences the other—giving a living bacterium 1 bit of memory!',
    intuition: 'Michaelis–Menten saturation $v = V_{\\max}[S]/(K_m + [S])$ shows that $K_m$ is the substrate concentration needed to reach half-maximum speed, while $k_{\\text{cat}}/K_m$ measures catalytic efficiency. Cooperative transcription factors obey the Hill equation with steepness $n$; wiring two mutual Hill repressors with $n \\ge 2$ creates bistable memory (Gardner Toggle Switch), and wiring three in a ring creates a biological clock (Repressilator).',
    rigorous: 'Under the quasi-steady-state assumption $d[ES]/dt \\approx 0$, enzyme velocity satisfies $v = \\frac{k_{\\text{cat}}[E]_0[S]}{K_m + [S]}$. Cooperative transcriptional repression $f(x) = \\frac{\\alpha}{1 + (x/K)^n}$ yields a saddle-node bifurcation for $n>1$ in the coupled toggle ODEs $\\dot{u} = \\frac{\\alpha_1}{1+v^n}-\\gamma u$, $\\dot{v} = \\frac{\\alpha_2}{1+u^m}-\\gamma v$, while steady-state genome-scale metabolism solves the LP $\\max c^T v$ s.t. $Sv = 0$.',
  },
  {
    id: 'bio-pcr-sequencing-cloning',
    keywords: ['pcr', 'qpcr', 'amplification', 'primer', 'polymerase', 'sequencing', 'ngs', 'illumina', 'nanopore', 'gibson', 'golden gate', 'plasmid', 'cloning', 'assembly', 'dna synthesis', 'phosphoramidite', 'ct value'],
    title: 'PCR Amplification, NGS Sequencing & Scarless DNA Assembly',
    eli5: '**PCR** is a molecular photocopier: heat splits the DNA zipper open, two tiny bookmarks (**primers**) grab the exact paragraph you want, and a heat-proof enzyme copies it. Double it 30 times and 1 strand becomes a **billion** copies! To build custom DNA from scratch, **Golden Gate** works like magnetic puzzle pieces with unique 4-letter sticky tabs that only click together in the exact right order in one test tube.',
    intuition: 'PCR grows target copies as $N(c) = N_0(1+E)^c$ before depleting primers and dNTPs in the plateau phase; in qPCR, every 3.32-cycle drop in $C_t$ means 10× more starting template. Short-read Illumina NGS achieves $Q30$ ($0.1\\%$ error) via reversible dye terminators, while Oxford Nanopore reads ultra-long single molecules via ionic current dips. Golden Gate uses Type IIS enzymes (BsaI) that cut outside their recognition site for one-pot scarless assembly.',
    rigorous: 'Exponential amplification follows $N(c) = N_0(1+E)^c$ with $E \\in (0,1]$ and quantification threshold $C_t = \\log_{1+E}(N_{\\text{th}}/N_0)$. Base-calling quality encodes error probability $Q = -10\\log_{10} P_{\\text{err}}$. Scarless Golden Gate assembly exploits Type IIS restriction endonucleases whose recognition sites are excised upon ligation, driving the reaction irreversibly toward the assembled plasmid.',
  },
  {
    id: 'bio-crispr-editing',
    keywords: ['crispr', 'cas9', 'pam', 'ngg', 'sgrna', 'guide rna', 'seed', 'off-target', 'hdr', 'nhej', 'base edit', 'prime edit', 'pegRNA', 'dsb', 'double-strand break', 'cas12', 'gene editing'],
    title: 'CRISPR-Cas9, Base Editing & Prime Editing',
    eli5: 'Think of **CRISPR-Cas9** as a pair of GPS-guided molecular scissors. First, Cas9 patrols the DNA looking for a tiny parking sign called a **PAM** (`NGG`). Once parked, it unzips the DNA and checks if the 20-letter guide RNA matches—especially the first 8–10 **seed** letters right next to the PAM. Match? *Snip!* Even cooler: **Base Editors** swap a single DNA letter like a pencil eraser without cutting both strands, and **Prime Editing** works like a full word-processor Search-and-Replace!',
    intuition: 'SpCas9 requires a $5\'\\text{-NGG-}3\'$ PAM to license R-loop unwinding from the PAM-proximal seed region outward, which is why mismatches in positions 1–8 abolish cleavage while distal mismatches risk off-target cuts. Double-strand breaks repair primarily via error-prone NHEJ (gene knockout) rather than precise HDR. Base editors (CBE/ABE) deaminate single bases via nickase Cas9, while Prime Editing uses reverse transcriptase + pegRNA to write arbitrary short edits without DSBs.',
    rigorous: 'Target cleavage proceeds via PAM recognition ($5\'\\text{-NGG-}3\'$), directional R-loop zipping ($\\Delta G_{\\text{R-loop}}$), and HNH/RuvC nuclease activation. Because NHEJ outcompetes HDR in non-dividing cells, nickase-fused deaminases ($C\\cdot G\\to T\\cdot A$ or $A\\cdot T\\to G\\cdot C$) and reverse-transcriptase prime editors (PE2/PE3) avoid toxic double-strand breaks and chromosomal translocations.',
  },
  {
    id: 'bio-therapeutics-mrna-pkpd',
    keywords: ['mrna vaccine', 'lnp', 'lipid nanoparticle', 'pseudouridine', 'antibody', 'mab', 'car-t', 'cell therapy', 'pk/pd', 'pharmacokinetics', 'clearance', 'half-life', 'therapeutic window', 'ec50', 'hill', 'biologics', 'bioreactor', 'cho'],
    title: 'mRNA-LNP, Antibodies, CAR-T & Clinical PK/PD',
    eli5: 'An **mRNA-LNP** medicine wraps a fragile genetic recipe inside a smart soap bubble made of ionizable fat molecules: neutral in your bloodstream so it doesn’t irritate cells, then positively charged inside acidic cell compartments so it pops open and releases the recipe! Meanwhile, **PK/PD** is the art of keeping a drug in the **Goldilocks zone**—high enough to work ($\\text{MEC}$), low enough to stay safe ($\\text{MTC}$)—by tuning dose size and timing against the body’s elimination half-life ($t_{1/2}$).',
    intuition: 'Ionizable lipids ($\\text{p}K_a \\approx 6.2\\text{–}6.5$) solve endosomal escape while $N^1$-methylpseudouridine prevents innate TLR7/8 shutdown of mRNA translation. Monoclonal antibodies achieve weeks-long half-lives via FcRn recycling, while CAR-T cells act as living drugs that expand on antigen encounter. One-compartment pharmacokinetics $C(t)=C_0 e^{-k_e t}$ with $t_{1/2} = \\ln(2)/k_e = \\ln(2) V_d / CL$ couples to an $E_{\\max}$ Hill pharmacodynamic curve.',
    rigorous: 'In linear one-compartment PK with clearance $CL$ and volume of distribution $V_d$, elimination rate is $k_e = CL/V_d$ and steady-state trough/peak accumulation over dosing interval $\\tau$ follows $R_{\\text{acc}} = (1 - e^{-k_e\\tau})^{-1}$. Effect scales via the Hill $E_{\\max}$ model $E(C) = E_{\\max} C^\\gamma / (EC_{50}^\\gamma + C^\\gamma)$, defining the therapeutic index $TI = \\text{MTC}/\\text{MEC}$.',
  },
  {
    id: 'bio-omics-epigenetics-trials',
    keywords: ['scrna', 'single-cell', 'transcriptomics', 'umap', 'pca', 'epigenetics', 'methylation', 'histone', 'chromatin', 'atac', 'yamanaka', 'reprogramming', 'clinical trial', 'phase', 'power', 'p-value', 'hazard ratio', 'biomarker'],
    title: 'Single-Cell Omics, Epigenetics & Clinical Trial Statistics',
    eli5: 'Bulk RNA sequencing is like throwing a whole fruit salad into a blender and tasting the smoothie—you miss the rare blueberries! **Single-cell RNA-seq** tastes every single berry one by one inside microscopic oil droplets so you can spot rare cancer or immune cells. And **Epigenetics** is the set of sticky bookmarks on DNA telling a brain cell and a skin cell—which share the exact same DNA cookbook—which pages to read and which to lock shut!',
    intuition: 'Droplet scRNA-seq tags every cell with a unique barcode and every transcript with a UMI to remove PCR duplicates, projecting 20,000-gene count matrices through PCA and UMAP into cell-type atlases. Chromatin accessibility (ATAC-seq) and DNA methylation control gene expression without changing base sequence, and Yamanaka factors (OSKM) reset cells to pluripotency. Clinical trials require statistical power calculations ($n \\propto (z_{\\alpha/2}+z_\\beta)^2 / \\Delta^2$) to separate true treatment effects from biological noise.',
    rigorous: 'Single-cell UMI counts follow overdispersed negative-binomial distributions normalized via variance-stabilizing transforms before dimensionality reduction and Leiden graph clustering. Epigenetic state evolves over CpG methylation and H3K27ac/H3K27me3 histone marks. Two-arm superiority trials size cohorts via $n = 2(z_{1-\\alpha/2} + z_{1-\\beta})^2 \\sigma^2 / \\delta^2$ and evaluate survival via Cox proportional hazards.',
  },
  {
    id: 'bio-ai-alphafold-biofoundry',
    keywords: ['alphafold', 'esm', 'protein language model', 'rfdiffusion', 'proteinmpnn', 'de novo', 'evoformer', 'ipa', 'plddt', 'biofoundry', 'self-driving lab', 'bayesian optimization', 'active learning', 'dbtl', 'directed evolution', 'biosafety'],
    title: 'AlphaFold, Generative Protein Design & Self-Driving Biofoundries',
    eli5: 'For 50 years, figuring out a protein’s 3D shape from its letter sequence took months of X-ray experiments. **AlphaFold** solved this in minutes by reading evolution’s secret clues: if two letters always mutate together across thousands of species, they must be touching in 3D! Now **RFdiffusion** runs that process in reverse—starting from random 3D stardust and sculpting brand-new custom medicines that nature never invented, while robot **Biofoundries** run Design–Build–Test–Learn loops automatically!',
    intuition: 'AlphaFold’s Evoformer exchanges information between Multiple Sequence Alignments (co-evolutionary couplings) and pairwise residue distances before Invariant Point Attention predicts $\\mathrm{SE}(3)$-equivariant 3D frames scored by pLDDT. De novo design reverses the arrow: RFdiffusion generates novel backbones via $\\mathrm{SE}(3)$ denoising and ProteinMPNN solves the inverse-folding sequence problem. Closed-loop Biofoundries pair liquid-handling robotics with Bayesian Optimization to search vast sequence spaces.',
    rigorous: 'AlphaFold minimizes Frame Aligned Point Error (FAPE) with $\\mathrm{SE}(3)$-invariant attention over residue rigid frames $T_i \\in \\mathrm{SE}(3)$. Generative backbone design runs reverse diffusion on $\\mathbb{R}^3 \\times \\mathrm{SO}(3)$, conditioned on binding motifs, followed by autoregressive message-passing inverse folding (ProteinMPNN). Autonomous DBTL platforms maximize acquisition functions (e.g., Expected Improvement or UCB) over Gaussian-process surrogate fitness landscapes under strict DNA screening biosafety guardrails.',
  },
];

function scoreConcept(concept, queryText, chapter) {
  const haystack = queryText.toLowerCase();
  let score = 0;

  for (const kw of concept.keywords) {
    if (haystack.includes(kw)) {
      score += kw.length > 5 ? 6 : 3.5;
    }
  }

  // Soft chapter affinity boost
  if (chapter) {
    const chContext = `${chapter.title} ${chapter.subtitle}`.toLowerCase();
    for (const kw of concept.keywords) {
      if (chContext.includes(kw)) score += 1.4;
    }
  }
  return score;
}

function findGlossaryHits(text) {
  const lower = text.toLowerCase();
  return ALL_GLOSSARY.filter((g) => lower.includes(g.term.toLowerCase().split(' (')[0]));
}

export function getSuggestedPrompts(chapter, domain = 'quantum') {
  if (!chapter) {
    if (domain === 'biotech') {
      return [
        'ELI5 how CRISPR-Cas9 finds the exact DNA cut site',
        'Why does a genetic Toggle Switch need Hill cooperativity n ≥ 2?',
        'How do mRNA-LNP ionizable lipids escape the endosome?',
      ];
    }
    if (domain === 'robotics') {
      return [
        'ELI5 what Zero-Moment Point (ZMP) means',
        'Why do humanoids use Quasi-Direct Drive (QDD) motors?',
        'How does Sim-to-Real PPO walking transfer to real hardware?',
      ];
    }
    return [
      'ELI5 what a qubit is',
      'Why does entanglement not allow FTL messaging?',
      'How does Grover’s search beat classical search?',
    ];
  }
  return [
    `ELI5 Chapter ${chapter.number}: ${chapter.title}`,
    'Walk me through the main equation here',
    'What is the #1 misconception students have here?',
    'Give me a concrete example or analogy',
  ];
}

/**
 * Generates an instant, deeply grounded local response tailored to
 * (mode: 'eli5' | 'intuition' | 'rigorous', highlightedText, userPrompt, chapter).
 */
export function generateBuiltInTutorReply({
  prompt,
  highlightedText = '',
  mode = 'eli5',
  chapter = null,
  domain = 'quantum',
}) {
  const effectiveDomain = chapter?.domain || domain || 'quantum';
  const tutorSource =
    effectiveDomain === 'biotech'
      ? 'Built-in Franklin Tutor'
      : effectiveDomain === 'robotics'
        ? 'Built-in Lagrange Tutor'
        : 'Built-in Hilbert Tutor';
  const labName =
    effectiveDomain === 'biotech'
      ? 'Biotech Lab'
      : effectiveDomain === 'robotics'
        ? 'Robotics Lab'
        : 'Quantum Lab';

  const combinedQuery = `${highlightedText} ${prompt}`.trim();
  const lowerPrompt = prompt.toLowerCase();

  // Determine effective mode from explicit ELI5 phrasing in user prompt
  const effectiveMode =
    lowerPrompt.includes('eli5') ||
    lowerPrompt.includes('like i\'m 5') ||
    lowerPrompt.includes('like i am 5') ||
    lowerPrompt.includes('simple')
      ? 'eli5'
      : lowerPrompt.includes('rigor') ||
        lowerPrompt.includes('proof') ||
        lowerPrompt.includes('derive') ||
        lowerPrompt.includes('formal')
      ? 'rigorous'
      : mode;

  // Score all concepts
  const ranked = CONCEPT_KB.map((c) => ({
    concept: c,
    score: scoreConcept(c, combinedQuery, chapter),
  })).sort((a, b) => b.score - a.score);

  const best = ranked[0];
  const glossaryHits = findGlossaryHits(combinedQuery);

  // Special intent: Misconception question
  if (lowerPrompt.includes('misconception') || lowerPrompt.includes('mistake')) {
    const misconceptionMap = {
      'complex-interference':
        'The #1 misconception is thinking quantum computers simply "try all answers in parallel" like a classical cluster. In reality, you can only read ONE answer at the end—the real power comes from steering wrong answers to have opposite complex phases so they destructively cancel out!',
      'bloch-sphere':
        'Students often think orthogonal states ($|0\\rangle$ and $|1\\rangle$) sit 90° apart on the Bloch sphere. Because of the half-angle factor $\\theta/2$, orthogonal states sit **180° antipodally** (North vs. South Pole)!',
      'entanglement-bell':
        'Two huge traps: (1) thinking any superposition of 2 qubits is entangled (e.g. $|+\\rangle\\otimes|+\\rangle$ has all 4 basis states yet is 100% separable), and (2) thinking entanglement lets you send faster-than-light messages (local marginal probabilities never change!).',
      grover:
        'Students often assume running MORE Grover iterations always makes the answer better. Because Grover is a periodic rotation, iterating past $k_{\\text{opt}} \\approx \\frac{\\pi}{4}\\sqrt{N}$ rotates *past* the target and drops your accuracy back toward zero!',
      'qft-qpe':
        'A classic misconception is that QFT gives an exponential speedup for classical audio/image FFTs. It does NOT—because reading out all $2^n$ Fourier amplitudes would still take exponential measurements! QFT only helps when we extract global structure like periodicity or eigenphases.',
      'decoherence-density':
        'Many learners assume $T_2$ (dephasing) can be longer than $2T_1$, or confuse a mixed state $\\frac{1}{2}|0\\rangle\\langle 0| + \\frac{1}{2}|1\\rangle\\langle 1|$ with the pure superposition $|+\\rangle = \\frac{|0\\rangle+|1\\rangle}{\\sqrt{2}}$. They have identical Z-basis odds, yet totally different X-basis interference!',
      'surface-code':
        'Beginners often think error correction requires "measuring" the qubit to see if it flipped. Measuring the qubit directly destroys its superposition—stabilizer codes ONLY measure multi-qubit parity checks ($Z_i Z_j$ or $X_i X_j$), diagnosing errors while learning zero about the logical state!',
      'bio-central-dogma-proteins':
        'Students often think every DNA point mutation breaks the protein, or that a protein folds by testing every possible shape randomly. Because the genetic code is degenerate at the 3rd wobble base, many mutations are completely silent—and folding is guided down a thermodynamic funnel rather than a random search!',
      'bio-kinetics-circuits-fba':
        'A classic trap is thinking a higher $K_m$ means a better enzyme, or that any two mutually repressing genes form a bistable Toggle Switch. In reality, *lower* $K_m$ means tighter half-saturation affinity, and a Toggle Switch mathematically requires nonlinear cooperativity ($n > 1$) to create two stable states!',
      'bio-pcr-sequencing-cloning':
        'Learners often assume a higher qPCR $C_t$ value means more starting DNA. It is the exact opposite: a *lower* $C_t$ means the signal crossed threshold sooner, indicating exponentially *more* starting template!',
      'bio-crispr-editing':
        'Two classic traps: thinking SpCas9 can cut any 20-bp sequence without a $5\'\\text{-NGG-}3\'$ PAM, and assuming mismatches anywhere in the 20-nt spacer matter equally. Seed-region mismatches (1–8 bp from PAM) abolish cutting, whereas distal mismatches can still cause off-target cuts!',
      'bio-therapeutics-mrna-pkpd':
        'Students often think doubling a drug’s dose doubles how long it stays in the body. Under first-order clearance, elimination half-life $t_{1/2} = \\ln(2) V_d / CL$ is independent of dose—doubling the dose only adds *one* extra half-life while risking toxicity above $\\text{MTC}$!',
      'bio-omics-epigenetics-trials':
        'A frequent mistake in scRNA-seq is treating Euclidean distances between UMAP clusters as literal gene-expression distances—UMAP preserves local neighborhoods, not global distances! Likewise, in clinical trials, $p < 0.05$ does not mean a 95% probability that the drug works.',
      'bio-ai-alphafold-biofoundry':
        'Beginners often treat AlphaFold as a physics simulator that solves Newton’s equations or predicts mutated stability ($\\Delta\\Delta G$) directly. AlphaFold predicts static evolutionary structures (not full conformational dynamics), which is why wet-lab DBTL validation remains essential!',
    };
    const specific =
      misconceptionMap[best.concept.id] ||
      (effectiveDomain === 'biotech'
        ? `In **${best.concept.title}**, the most common pitfall is reasoning qualitatively instead of checking quantitative thresholds—such as PAM/seed rules, cooperative steepness $n$, half-life $t_{1/2}$, or statistical power.`
        : effectiveDomain === 'robotics'
          ? `In **${best.concept.title}**, the most common pitfall is ignoring contact constraints, actuator torque saturation, or frame conventions (body vs. world frame).`
          : `In **${best.concept.title}**, the most common pitfall is reasoning with classical probability intuition instead of complex amplitudes and reversible unitaries. Always check whether phases cancel, whether states factorize, and whether measurements collapse coherence.`);

    return {
      source: tutorSource,
      mode: effectiveMode,
      heading: `Common Misconception · ${best.concept.title}`,
      body: specific,
      followUps: [
        `ELI5 ${best.concept.title}`,
        'Show me the rigorous formula',
        `How can I test this in ${labName}?`,
      ],
    };
  }

  // Special intent: Walk through main equation of current chapter
  if (
    chapter &&
    (lowerPrompt.includes('equation') || lowerPrompt.includes('formula'))
  ) {
    const eqSec = chapter.sections.find((s) => s.equation);
    const intro =
      effectiveMode === 'eli5'
        ? `Think of the core equation of **Ch. ${chapter.number}** like a compact recipe: ${best.concept.eli5}`
        : best.concept.intuition;
    const eqLine = eqSec ? `\n\nKey equation: $${eqSec.equation}$` : '';
    const asideLine = eqSec?.aside
      ? `\n\n**Physical takeaway (${eqSec.aside.label}):** ${eqSec.aside.text}`
      : '';
    return {
      source: tutorSource,
      mode: effectiveMode,
      heading: `Equation Walkthrough · Ch. ${chapter.number}`,
      body: `${intro}${eqLine}${asideLine}`,
      followUps: [
        'Explain that even simpler (ELI5)',
        'Give me the formal rigorous version',
        'What is the #1 misconception here?',
      ],
    };
  }

  // Core concept response in requested depth (ELI5 / Intuition / Rigorous)
  const coreText = best.concept[effectiveMode] || best.concept.eli5;
  const modeTag =
    effectiveMode === 'eli5'
      ? 'ELI5 Explanation'
      : effectiveMode === 'rigorous'
      ? 'Rigorous Formulation'
      : 'Conceptual Intuition';

  let extra = '';
  if (highlightedText) {
    // Also weave in matching chapter aside or glossary precision when relevant
    if (glossaryHits.length > 0 && effectiveMode !== 'eli5') {
      const g = glossaryHits[0];
      extra += `\n\n**Key term — ${g.term}:** ${g.definition}`;
    } else if (chapter?.sections?.[0]?.aside && effectiveMode === 'eli5') {
      extra += `\n\n**In plain English for Ch. ${chapter.number}:** ${chapter.sections[0].aside.text}`;
    }
  } else if (chapter) {
    const chAside = chapter.sections.find((s) => s.aside)?.aside;
    if (chAside) {
      extra += `\n\n**Tie-in to Ch. ${chapter.number} (${chAside.label}):** ${chAside.text}`;
    }
  }

  return {
    source: tutorSource,
    mode: effectiveMode,
    heading: `${modeTag} · ${best.concept.title}`,
    body: `${coreText}${extra}`,
    followUps:
      effectiveMode === 'eli5'
        ? [
            'Now give me the intuition behind the math',
            'Show me the rigorous derivation',
            'What is the #1 misconception here?',
          ]
        : effectiveMode === 'intuition'
        ? [
            'Simplify this even further (ELI5)',
            'Give me the formal rigorous notation',
            'Walk me through the main equation here',
          ]
        : [
            'Translate that to ELI5',
            'Give me a concrete example or analogy',
            'What is the #1 misconception here?',
          ],
  };
}

export const GLM_ENDPOINTS = [
  {
    id: 'global',
    label: 'Z.ai Global',
    url: 'https://api.z.ai/api/paas/v4/chat/completions',
  },
  {
    id: 'china',
    label: 'BigModel CN',
    url: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
  },
  {
    id: 'coding',
    label: 'Z.ai Coding',
    url: 'https://api.z.ai/api/coding/paas/v4/chat/completions',
  },
];

export const GLM_MODELS = [
  'glm-4.5-flash',
  'glm-4.5-air',
  'glm-4.5',
  'glm-4.7-flash',
  'glm-5.3-flash',
  'glm-5.3',
];

/**
 * Optional BYOK Live LLM Request (supports GLM / Z.ai, Gemini, OpenAI)
 * Falls back cleanly with an informative error message if key is invalid or blocked.
 */
export async function queryLiveLLM({
  provider,
  apiKey,
  glmEndpoint = 'global',
  glmModel = 'glm-4.5-flash',
  domain = 'quantum',
  prompt,
  highlightedText,
  mode,
  chapter,
  history = [],
}) {
  const modeInstructions = {
    eli5: 'Explain like the learner is five (ELI5): use a vivid, accurate, memorable everyday analogy first, avoid jargon, keep it crystal clear and concise (2-3 short paragraphs).',
    intuition:
      'Give clear conceptual and physical intuition connecting biological, mechanical, or quantum pictures to the equations. Use inline LaTeX ($...$) sparingly for key expressions.',
    rigorous:
      'Give a mathematically rigorous graduate-level explanation with crisp inline LaTeX ($...$), exact operators, kinetic/dynamical equations, and edge conditions.',
  };

  const isBiotech = chapter?.domain === 'biotech' || domain === 'biotech';
  const isRobotics = chapter?.domain === 'robotics' || domain === 'robotics';

  const chapterSummary = chapter
    ? `Current Lesson: Part ${chapter.trackNumeral}, Chapter ${chapter.number} — "${chapter.title}" (${chapter.subtitle}).\nObjectives: ${chapter.objectives.join('; ')}.\nKey Equations: ${chapter.sections
        .map((s) => s.equation)
        .filter(Boolean)
        .join(' | ')}`
    : isBiotech
      ? 'General Biotechnology & Synthetic Biology Study Hub context.'
      : isRobotics
        ? 'General Humanoid Robotics Study Hub context.'
        : 'General Quantum Computing Study Hub context.';

  const persona = isBiotech
    ? 'You are Franklin, an extraordinary biotechnology and synthetic biology tutor (style: Jennifer Doudna meets David Baker).'
    : isRobotics
      ? 'You are Lagrange, an extraordinary humanoid robotics tutor (style: Russ Tedrake meets Marc Raibert).'
      : 'You are Hilbert, an extraordinary quantum computing tutor (style: Richard Feynman meets Scott Aaronson).';

  const systemPrompt = `${persona}
${chapterSummary}
Requested Style: ${modeInstructions[mode] || modeInstructions.intuition}
Never use generic filler like "Great question!". Be direct, accurate, and illuminating. Format math with inline $...$ LaTeX.`;

  const userContent = highlightedText
    ? `The student highlighted this excerpt from the lesson:\n"${highlightedText}"\n\nStudent request: ${prompt}`
    : prompt;

  const recent = history.slice(-6).map((m) => ({
    role: m.role === 'assistant' ? 'assistant' : 'user',
    content: m.text,
  }));

  if (provider === 'glm') {
    const endpoint =
      GLM_ENDPOINTS.find((e) => e.id === glmEndpoint) || GLM_ENDPOINTS[0];
    const modelId = (glmModel || 'glm-4.5-flash').trim();

    const res = await fetch(endpoint.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept-Language': 'en-US,en',
        Authorization: `Bearer ${apiKey.trim()}`,
      },
      body: JSON.stringify({
        model: modelId,
        temperature: 0.4,
        messages: [
          { role: 'system', content: systemPrompt },
          ...recent,
          { role: 'user', content: userContent },
        ],
      }),
    });
    if (!res.ok) {
      let detail = '';
      try {
        const errJson = await res.json();
        detail = errJson?.error?.message || errJson?.msg || '';
      } catch {
        // ignore parse error
      }
      throw new Error(
        `GLM API error (${res.status})${detail ? `: ${detail}` : ''}`
      );
    }
    const data = await res.json();
    const text =
      data.choices?.[0]?.message?.content?.trim() ||
      data.choices?.[0]?.message?.reasoning_content?.trim();
    if (!text) throw new Error('Empty response from GLM API');
    return {
      source: `Live AI · ${modelId}`,
      mode,
      heading:
        mode === 'eli5'
          ? 'ELI5 Explanation'
          : mode === 'rigorous'
          ? 'Rigorous Formulation'
          : 'Tutor Response',
      body: text,
      followUps: [
        'Explain even simpler (ELI5)',
        'Show the math rigorously',
        'Quiz me on this',
      ],
    };
  }

  if (provider === 'openai') {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey.trim()}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.4,
        messages: [
          { role: 'system', content: systemPrompt },
          ...recent,
          { role: 'user', content: userContent },
        ],
      }),
    });
    if (!res.ok) throw new Error(`OpenAI API error (${res.status})`);
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error('Empty response from OpenAI');
    return {
      source: 'Live AI · OpenAI',
      mode,
      heading:
        mode === 'eli5'
          ? 'ELI5 Explanation'
          : mode === 'rigorous'
          ? 'Rigorous Formulation'
          : 'Tutor Response',
      body: text,
      followUps: ['Explain even simpler (ELI5)', 'Show the math rigorously', 'Quiz me on this'],
    };
  }

  if (provider === 'gemini') {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      apiKey.trim()
    )}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [
          ...recent.map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }],
          })),
          { role: 'user', parts: [{ text: userContent }] },
        ],
      }),
    });
    if (!res.ok) throw new Error(`Gemini API error (${res.status})`);
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) throw new Error('Empty response from Gemini');
    return {
      source: 'Live AI · Gemini',
      mode,
      heading:
        mode === 'eli5'
          ? 'ELI5 Explanation'
          : mode === 'rigorous'
          ? 'Rigorous Formulation'
          : 'Tutor Response',
      body: text,
      followUps: ['Explain even simpler (ELI5)', 'Show the math rigorously', 'Quiz me on this'],
    };
  }

  throw new Error('Unsupported provider');
}
