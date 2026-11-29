/**
 * Knowledge Bridges, Symbol Decoders, Worked Numerical Examples & Misconception Busters
 * Quantum Computing Volume — Chapters 10 to 18 (Algorithms, Noise/Hardware, Fault Tolerance)
 * Written specifically for learners with a standard university STEM/CS background.
 */

export const QUANTUM_BRIDGES_PART_2 = {
  'ch-10-phase-kickback-dj': {
    prereqAnchor: 'Boolean functions f(x), XOR (⊕), and eigenvectors from linear algebra',
    bridge: {
      fromWhatYouKnow:
        'In CS, a black-box function (`oracle`) takes an $n$-bit input `x` and returns `0` or `1`. Classically, if you want to know whether `f(x)` is **constant** (always returns the same bit) or **balanced** (returns `0` half the time and `1` half the time), you have to test inputs one by one. In worst case, after checking half the inputs ($2^{n-1}$) and seeing all `0`s, you STILL need one more check!',
      mentalModel:
        'Instead of writing `f(x)` into an output variable (which entangles and ruins interference), **Phase Kickback** sets up a sneaky target qubit $|{-}\\rangle$ that acts like a spring-loaded bumper: whenever `f(x) = 1`, the bumper kicks a minus sign `(-1)` BACK onto the input branch $|x\\rangle$, leaving the bumper itself untouched!',
      whyNow:
        'Deutsch–Jozsa is a toy problem, yes—but **Phase Kickback** is the #1 engine inside almost EVERY real quantum algorithm (Grover, Phase Estimation, Shor). Master this 3-line trick once and Chapters 11–13 become dramatically easier.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'How does kicking a minus sign backward actually work? Think of an eigenvector: $X|{-}\\rangle = -|{-}\\rangle$ (flipping $|{-}\\rangle$ just multiplies it by $-1$). When the oracle XORs `f(x)` into the target qubit, if `f(x) = 0` it does nothing ($\\times +1$), and if `f(x) = 1` it applies $X$ ($\\times -1$). Since a scalar $(-1)$ can float anywhere in a tensor product, it attaches directly to $|x\\rangle$!',
        symbols: [
          { sym: 'U_f', reads: '“the reversible oracle for f”', meaning: 'A quantum subroutine implementing $|x\\rangle|y\\rangle \\mapsto |x\\rangle|y \\oplus f(x)\\rangle$ (reversible because XORing twice undoes itself).' },
          { sym: '(-1)^{f(x)}', reads: '“phase factor: +1 if f(x)=0, −1 if f(x)=1”', meaning: 'Encodes the classical bit `f(x)` as a quantum phase sign right on the $|x\\rangle$ branch.' },
        ],
      },
      {
        plainEnglish:
          'Once every input $|x\\rangle$ carries its sign $(-1)^{f(x)}$, the final Hadamard layer $H^{\\otimes n}$ simply **averages all those $+1$ and $-1$ signs together** into the amplitude of the all-zeros state $|00\\cdots 0\\rangle$! If every sign matched (constant), the average is $\\pm 1$ ($100\\%$ chance of measuring `00...0`). If half were $+1$ and half were $-1$ (balanced), they cancel completely to $0$ ($0\\%$ chance of measuring `00...0`)!',
        symbols: [
          { sym: '\\alpha_{0^n}', reads: '“amplitude of measuring all zeros”', meaning: 'Literally the arithmetic mean of $(-1)^{f(x)}$ over all $2^n$ inputs.' },
          { sym: 'H^{\\otimes n}', reads: '“Hadamard on all n qubits”', meaning: 'First creates a uniform superposition of all $2^n$ inputs; at the end, interferes them together.' },
        ],
      },
    ],
    workedExample: {
      title: 'Tracing 2-Qubit Deutsch–Jozsa on a Balanced Function',
      setup:
        'Let $n = 2$ (4 inputs: `00, 01, 10, 11`), and choose the balanced function $f(x_0 x_1) = x_0$ (returns `0` on `00, 01` and `1` on `10, 11`).',
      steps: [
        {
          label: 'Step 1 — Prepare uniform superposition of all 4 inputs',
          detail: 'Apply $H \\otimes H$ to $|00\\rangle$: $|\\psi_1\\rangle = \\frac{1}{2}(|00\\rangle + |01\\rangle + |10\\rangle + |11\\rangle)$. (Each branch has amplitude $+0.5$.)',
        },
        {
          label: 'Step 2 — Run the oracle with |−⟩ ancilla (Phase Kickback)',
          detail: 'Inputs where $f=1$ (`10` and `11`) get multiplied by $-1$: $|\\psi_2\\rangle = \\frac{1}{2}(+|00\\rangle + |01\\rangle - |10\\rangle - |11\\rangle)$.',
        },
        {
          label: 'Step 3 — Compute the final amplitude of |00⟩ after H ⊗ H',
          detail: 'The $|00\\rangle$ slot averages all four signs: $\\alpha_{00} = \\frac{1}{4}(+1 + 1 - 1 - 1) = 0$! So $P(00) = 0\\%$ (actually all probability lands on $|10\\rangle$!). Seeing ANYTHING other than `00` proves with $100\\%$ certainty that $f$ is balanced—in ONE single query!',
        },
      ],
      takeaway:
        'A quantum computer does NOT read all $2^n$ values of $f(x)$ out—it extracts ONE global property (the sum of phases) via interference.',
    },
    misconception: {
      myth: '“Quantum parallelism computes $f(x)$ on all $2^n$ inputs at once so we can read out all $2^n$ answers.”',
      reality:
        'False! Measurement collapses the state to a SINGLE random input $x$—giving you LESS than a classical call unless you interfere the amplitudes afterward so wrong answers cancel out.',
    },
  },

  'ch-11-grover': {
    prereqAnchor: 'Unstructured search (O(N) loop), 2D vectors & reflections',
    bridge: {
      fromWhatYouKnow:
        'Suppose you have an unsorted Python list of $N = 1{,}000{,}000$ items (or you’re cracking a password hash / checking a Sudoku puzzle). Checking whether one candidate is right is fast, but classically you must try ~500,000 candidates on average—$O(N)$. Grover’s algorithm finds the hidden needle in only $\\frac{\\pi}{4}\\sqrt{1{,}000{,}000} \\approx 785$ queries!',
      mentalModel:
        'Think of $N$ bars in a bar chart, all starting at the same tiny height $1/\\sqrt{N}$. Each Grover step does two super-simple moves: **(1) Flip the secret bar upside-down** (negative height, using Phase Kickback), then **(2) Flip EVERY bar across the average height $\\mu$** (`new = 2μ - old`). Because the secret bar was deep below the average, reflecting it across the average catapults it sky-high while pushing all wrong bars closer to zero!',
      whyNow:
        'Grover is the most general-purpose quantum speedup in computer science—it accelerates ANY brute-force search, SAT solver, or optimization problem quadratically ($N \\to \\sqrt{N}$).',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Geometrically, flipping across one line (the unmarked axis) and then flipping across a second line (the uniform state $|s\\rangle$) is ALWAYS a pure rotation in 2D by TWICE the angle between the two lines! That’s why the state marches steadily toward the answer $|\\omega\\rangle$ by angle $2\\theta$ every iteration.',
        symbols: [
          { sym: '|\\omega\\rangle', reads: '“ket omega (the marked solution)”', meaning: 'The hidden winning bitstring we are searching for.' },
          { sym: 'O_\\omega = I - 2|\\omega\\rangle\\langle\\omega|', reads: '“the Phase Oracle”', meaning: 'Multiplies $|\\omega\\rangle$ by $-1$ and leaves every other basis state untouched.' },
          { sym: 'D = 2|s\\rangle\\langle s| - I', reads: '“the Diffusion operator”', meaning: 'Reflects every amplitude $\\alpha_x$ across the mean amplitude $\\mu$: $\\alpha_x \\mapsto 2\\mu - \\alpha_x$.' },
        ],
      },
      {
        plainEnglish:
          'Because each iteration rotates by a tiny fixed step $2\\theta \\approx 2/\\sqrt{N}$, how many steps does it take to rotate $90°$ ($\\pi/2$ radians) straight onto the solution? Just $\\frac{\\pi/2}{2/\\sqrt{N}} = \\frac{\\pi}{4}\\sqrt{N}$! Stop right there—if you keep rotating, you overshoot past $90°$ and accuracy DROPS!',
        symbols: [
          { sym: 'k_{\\text{opt}} = \\lfloor \\frac{\\pi}{4}\\sqrt{N} \\rfloor', reads: '“optimal Grover iteration count”', meaning: 'For $N=4$: $1$ step. For $N=16$: $3$ steps. For $N=10^6$: $785$ steps.' },
        ],
      },
    ],
    workedExample: {
      title: 'Grover’s Algorithm With Real Numbers on N = 4 Items',
      setup:
        'Suppose we have 4 items (`00, 01, 10, 11`) and the secret marked item is `10`. Let’s run ONE Grover step using nothing but basic arithmetic!',
      steps: [
        {
          label: 'Step 1 — Start with equal amplitudes on all 4 items',
          detail: 'Uniform superposition: $[+0.5,\\; +0.5,\\; +0.5,\\; +0.5]$. Every item currently has probability $0.5^2 = 25\\%$.',
        },
        {
          label: 'Step 2 — Oracle O_ω flips the sign of `10`',
          detail: 'Amplitudes become $[+0.5,\\; +0.5,\\; -0.5,\\; +0.5]$. Notice the average (mean) amplitude drops from $0.5$ to $\\mu = \\frac{0.5 + 0.5 - 0.5 + 0.5}{4} = +0.25$.',
        },
        {
          label: 'Step 3 — Diffusion reflects every number across μ = 0.25 (new = 2μ − old = 0.5 − old)',
          detail: 'Each wrong item (`+0.5`) becomes $0.5 - 0.5 = 0$! The secret item (`-0.5`) becomes $0.5 - (-0.5) = +1.0$! Final state: $[0,\\; 0,\\; 1.0,\\; 0]$ — $100\\%$ exact hit on `10` in a SINGLE query!',
        },
      ],
      takeaway:
        'The “inversion about the mean” formula `2μ - α` turns a tiny sign flip into a $100\\%$ probability spike—no black magic, just 4th-grade subtraction!',
    },
    misconception: {
      myth: '“Wait—if the Oracle knows which state $|\\omega\\rangle$ to flip, don’t we already know the answer?”',
      reality:
        'No! Think of verifying vs. finding. You can write a 5-line function `is_valid_sudoku(grid)` or `sha256(key) == target` WITHOUT knowing the solution! Compiling that verifier into a reversible circuit gives you the Oracle $O_\\omega$ without knowing $|\\omega\\rangle$.',
    },
  },

  'ch-12-qft-qpe': {
    prereqAnchor: 'Discrete Fourier Transform / FFT, binary decimals & eigenvalues',
    bridge: {
      fromWhatYouKnow:
        'In signal processing or CS, the **Fourier Transform** takes a periodic waveform (like a musical chord) and reveals its hidden frequencies. The **Quantum Fourier Transform (QFT)** is the exact same DFT matrix—acting on the $2^n$ amplitudes of an $n$-qubit state. And **Quantum Phase Estimation (QPE)** uses the inverse QFT as a precision frequency-meter to read out an unknown phase $\\varphi$ to $t$ bits of binary accuracy!',
      mentalModel:
        'Think of QFT as turning a binary integer $x$ into a row of $n$ spinning clock hands: the last qubit spins half-turns, the next spins quarter-turns, the next eighth-turns, etc. Because each clock hand rotates independently (after small conditional nudges from lower bits), you need only $O(n^2)$ gates instead of $O(n 2^n)$! Running it backward ($\\text{QFT}^\\dagger$) reads the spinning clock hands back into a crisp binary number.',
      whyNow:
        'QPE is the Swiss Army knife of advanced quantum computing: it powers **Shor’s factoring algorithm** (Ch. 13), quantum chemistry ground-state energy solvers, and quantum linear-system solvers (HHL).',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Ignore the giant summation for a second and look at the right-hand side of the QFT formula! Each qubit ends up in a simple equatorial state $\\frac{1}{\\sqrt{2}}(|0\\rangle + e^{2\\pi i (\\text{binary fraction})}|1\\rangle)$—meaning the QFT output of any single basis string $|x\\rangle$ is NOT even entangled! That factorization is why a circuit with only $n$ Hadamards and $\\sim n^2/2$ controlled-phase gates builds the entire $2^n \\times 2^n$ DFT matrix.',
        symbols: [
          { sym: '0.x_1 x_2 \\cdots x_n', reads: '“binary fraction”', meaning: 'Base-2 decimal: $0.101_2 = \\frac{1}{2} + \\frac{0}{4} + \\frac{1}{8} = 0.625$. Tells you what fraction of a full $360°$ turn that qubit’s clock hand sits at.' },
          { sym: 'e^{2\\pi i x k / 2^n}', reads: '“DFT root of unity”', meaning: 'Exact same complex sinusoid entry $\\omega^{xk}$ as in NumPy’s `np.fft.fft`!' },
        ],
      },
      {
        plainEnglish:
          'In **Quantum Phase Estimation (QPE)**, suppose you have a unitary gate $U$ and an eigenstate $|u\\rangle$ with $U|u\\rangle = e^{2\\pi i \\varphi}|u\\rangle$, and you want to find the unknown phase $\\varphi \\in [0, 1)$. By applying controlled-$U^1$, controlled-$U^2$, controlled-$U^4, \\dots, U^{2^{t-1}}$ onto a $t$-qubit counting register via Phase Kickback, you deliberately imprint the exact Fourier clock-hand pattern of $\\varphi$—and then $\\text{QFT}^\\dagger$ decodes those clock hands directly into the binary digits of $\\varphi$!',
        symbols: [
          { sym: '\\text{QFT}^\\dagger', reads: '“inverse Quantum Fourier Transform”', meaning: 'Runs the QFT circuit backward (reversing gates and negating phase angles) to convert phases back into a readable bitstring $|\\tilde{\\varphi}\\rangle$.' },
          { sym: 't', reads: '“number of counting qubits”', meaning: 'More counting qubits = more bits of precision in your estimate $\\tilde{\\varphi}$ (like adding digits to a digital caliper).' },
        ],
      },
    ],
    workedExample: {
      title: '3-Qubit QPE Finding the Exact Phase of the T Gate (φ = 1/8)',
      setup:
        'Take $U = T = \\mathrm{diag}(1, e^{i\\pi/4}) = \\mathrm{diag}(1, e^{2\\pi i (1/8)})$ and eigenstate $|u\\rangle = |1\\rangle$. Pretend we don’t know $\\varphi = 1/8 = 0.001_2$, and use $t = 3$ counting qubits!',
      steps: [
        {
          label: 'Step 1 — Put 3 counting qubits in uniform superposition',
          detail: 'State of counting register: $\\frac{1}{\\sqrt{8}}\\sum_{k=0}^{7}|k\\rangle$.',
        },
        {
          label: 'Step 2 — Apply controlled-T¹, T², T⁴ (Phase Kickback)',
          detail: 'Each $|k\\rangle$ triggers $T^k|1\\rangle = e^{2\\pi i k / 8}|1\\rangle$, kicking the phase back onto $|k\\rangle$: $\\frac{1}{\\sqrt{8}}\\sum_{k=0}^{7} e^{2\\pi i (1 \\cdot k)/8}|k\\rangle$. Notice that this is IDENTICAL to $\\text{QFT}|1\\rangle = \\text{QFT}|001\\rangle$!',
        },
        {
          label: 'Step 3 — Apply inverse QFT† and measure',
          detail: 'Since $\\text{QFT}^\\dagger(\\text{QFT}|001\\rangle) = |001\\rangle$, measuring the 3 qubits returns `001` with $100\\%$ probability! Dividing by $2^3 = 8$ gives $\\varphi = 1/8 = 0.125$—exact!',
        },
      ],
      takeaway:
        'QPE is literally “Phase Kickback creates a Fourier wave of frequency $\\varphi$, and $\\text{QFT}^\\dagger$ reads out that frequency as an integer!”',
    },
    misconception: {
      myth: '“Because QFT uses $O(n^2)$ gates instead of $O(n 2^n)$, quantum computers will replace classical FFT for MP3 audio and image compression.”',
      reality:
        'False! Loading $2^n$ classical audio samples into a quantum state takes $O(2^n)$ time, and reading out all $2^n$ frequencies requires $O(2^n)$ measurements. QFT only gives exponential speedups when the input wave is generated implicitly by a short circuit (like modular exponentiation in Shor) and you only need ONE peak frequency!',
    },
  },

  'ch-13-shor': {
    prereqAnchor: 'Modular arithmetic (a mod N), GCD (Euclidean algorithm) & QPE (Ch. 12)',
    bridge: {
      fromWhatYouKnow:
        'Every time you visit an `https://` website, RSA encryption protects your data using one assumption: multiplying two huge prime numbers $p \\times q = N$ takes milliseconds, while factoring $N$ back into $p$ and $q$ takes classical supercomputers millennia. Peter Shor (1994) shocked the world by showing a quantum computer can factor $N$ in polynomial time!',
      mentalModel:
        'Shor’s algorithm is actually **80% classical number theory + 20% quantum period-finding**! Pick a random number $a < N$ and look at the repeating sequence $a^0, a^1, a^2, a^3, \\dots \\pmod N$. Because it’s periodic with some hidden cycle length (order) $r$, if you find $r$, then $(a^{r/2} - 1)(a^{r/2} + 1)$ is a multiple of $N$, so taking $\\gcd$ splits $N$ right open! The quantum computer’s ONLY job is using QPE (Ch. 12) to measure that hidden cycle length $r$.',
      whyNow:
        'Shor’s algorithm is the single most famous exponential speedup in quantum computing and is the reason NIST is transitioning global internet cryptography to post-quantum standards today.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why does finding the cycle length $r$ (where $a^r \\equiv 1 \\pmod N$) factor $N$? Simple high-school factoring: $a^r - 1 = (a^{r/2} - 1)(a^{r/2} + 1)$! Since $N$ divides the product of those two parentheses, unless we got unlucky and $N$ divides just one of them, one prime factor $p$ hides inside the first parenthesis and $q$ hides inside the second—and Euclid’s 2,300-year-old `gcd` algorithm pulls them straight out!',
        symbols: [
          { sym: 'r', reads: '“the multiplicative order (period)”', meaning: 'The smallest positive integer $r$ such that $a^r \\bmod N = 1$.' },
          { sym: '\\gcd(a^{r/2} \\pm 1, N)', reads: '“greatest common divisor”', meaning: 'Computed classically in microseconds via Euclid’s algorithm—directly yields a nontrivial prime factor of $N$!' },
        ],
      },
      {
        plainEnglish:
          'How does the quantum computer find $r$? Define the unitary $U_a|y\\rangle = |a \\cdot y \\bmod N\\rangle$. Because multiplying by $a$ loops back to $1$ after $r$ steps, its eigenstates $|u_s\\rangle$ have eigenvalues $e^{2\\pi i (s/r)}$—their phases are literally fractions $s/r$! Even better, you DON’T need to construct $|u_s\\rangle$—because the super-easy state $|1\\rangle$ is automatically an equal sum of all $r$ eigenstates $|u_s\\rangle$, so running QPE on $|1\\rangle$ returns a random fraction $s/r$, and **continued fractions** pulls out the denominator $r$!',
        symbols: [
          { sym: 'U_a', reads: '“modular multiplication unitary”', meaning: 'Multiplies the register by $a \\bmod N$. Repeated squaring ($a^{2^k} \\bmod N$) builds $U_a^{2^k}$ efficiently in $O(n^3)$ gates.' },
          { sym: 's / r', reads: '“measured rational phase”', meaning: 'QPE spits out a decimal close to $s/r$ for a random $s \\in \\{0, \\dots, r-1\\}$; classical continued-fraction expansion extracts $r$.' },
        ],
      },
    ],
    workedExample: {
      title: 'Factoring N = 15 Step-by-Step With Shor’s Algorithm',
      setup:
        'Let’s factor $N = 15$ by picking random base $a = 7$ (note $\\gcd(7, 15) = 1$).',
      steps: [
        {
          label: 'Step 1 — Inspect the periodic modular sequence 7^k mod 15',
          detail: '$7^0 = 1$, $7^1 = 7$, $7^2 = 49 \\equiv 4$, $7^3 = 28 \\equiv 13$, $7^4 = 91 \\equiv 1$! The sequence repeats `1, 7, 4, 13, 1, 7, 4, 13...` with hidden period $r = 4$.',
        },
        {
          label: 'Step 2 — What the Quantum QPE register measures',
          detail: 'Running QPE on $U_7$ with input $|1\\rangle$ outputs one of the 4 peaks $s/r \\in \\{0/4, 1/4, 2/4, 3/4\\}$. Suppose we measure $0.75 = 3/4$: continued fractions immediately hands us denominator $r = 4$!',
        },
        {
          label: 'Step 3 — Classical GCD cracks N = 15 wide open',
          detail: 'Since $r = 4$ is even, compute $a^{r/2} = 7^2 = 49$. Now run Euclid’s GCD: $\\gcd(49 - 1, 15) = \\gcd(48, 15) = 3$, and $\\gcd(49 + 1, 15) = \\gcd(50, 15) = 5$. Boom: $15 = 3 \\times 5$!',
        },
      ],
      takeaway:
        'Shor doesn’t “try all divisors in parallel”—it turns factoring into finding the beat frequency of $a^x \\bmod N$, then uses QPE to hear that frequency!',
    },
    misconception: {
      myth: '“Today’s 1,000-qubit quantum chips can already break 2048-bit RSA encryption.”',
      reality:
        'Not even close yet! Breaking RSA-2048 requires ~4,000 **error-corrected logical** qubits (which translates to roughly $10^6$–$10^7$ noisy physical qubits running deep fault-tolerant circuits). Today’s NISQ chips are orders of magnitude away—though “harvest now, decrypt later” is why post-quantum migration starts now.',
    },
  },

  'ch-14-decoherence-density': {
    prereqAnchor: 'Matrices, trace, exponential decay ($e^{-t/\\tau}$) & classical probability mixtures',
    bridge: {
      fromWhatYouKnow:
        'Up to Chapter 13, we lived in an idealized frictionless vacuum—every qubit was a pure statevector $|\\psi\\rangle$ on the surface of the Bloch sphere. Real hardware sits in noisy labs where stray photons, heat, and magnetic fields constantly bump the qubits. A **density matrix** $\\rho$ is simply the upgrade from statevectors that handles BOTH quantum superposition AND classical uncertainty/noise in one $2\\times 2$ matrix!',
      mentalModel:
        'Look at the $2\\times 2$ matrix $\\rho = \\begin{pmatrix} \\rho_{00} & \\rho_{01} \\\\ \\rho_{10} & \\rho_{11} \\end{pmatrix}$: the **diagonal** entries are ordinary classical probabilities ($P(0)$ and $P(1)$), while the **off-diagonal** entries measure quantum phase coherence! Noise attacks a qubit in two ways: **$T_1$** pulls energy down toward $|0\\rangle$ (shrinking the Bloch arrow toward the North Pole), while **$T_2$** scrambles longitude phase (shrinking the Bloch arrow inward toward the Z-axis until it becomes a boring classical coin!).',
      whyNow:
        'Every real quantum benchmark you’ll ever read (IBM, Google, Quantinuum) is quoted in $T_1$, $T_2$, and gate error rates—density matrices are how hardware engineers model and fight noise.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'How do you model a noisy channel that randomly applies an error (say, a $10\\%$ chance of a bit flip $X$ and a $90\\%$ chance of doing nothing $I$)? You write it as a weighted sum of matrices $E_k \\rho E_k^\\dagger$ called **Kraus operators**! Think of it as the quantum generalization of a Markov transition matrix.',
        symbols: [
          { sym: '\\rho = \\sum_i p_i |\\psi_i\\rangle\\langle\\psi_i|', reads: '“rho (density operator)”', meaning: 'Statistical mixture of states $|\\psi_i\\rangle$ with classical probabilities $p_i$. Always satisfies $\\mathrm{Tr}(\\rho) = 1$.' },
          { sym: '\\mathcal{E}(\\rho) = \\sum_k E_k \\rho E_k^\\dagger', reads: '“Kraus channel map”', meaning: 'Applies every possible noise outcome $E_k$ and adds them up, preserving total probability since $\\sum_k E_k^\\dagger E_k = I$.' },
        ],
      },
      {
        plainEnglish:
          'Look at the two decay clocks inside $\\rho(t)$: the bottom-right population $\\rho_{11}$ decays exponentially to $0$ on timescale **$T_1$** (energy relaxation: excited state $|1\\rangle$ leaks a photon and drops to ground state $|0\\rangle$). Meanwhile, the off-diagonal coherence $\\rho_{01}$ decays on timescale **$T_2 \\le 2T_1$** (dephasing: random frequency jitter washes out relative phase!).',
        symbols: [
          { sym: 'T_1', reads: '“energy relaxation time”', meaning: 'How long a $|1\\rangle$ qubit survives before spontaneously decaying to $|0\\rangle$.' },
          { sym: 'T_2', reads: '“dephasing / coherence time”', meaning: 'How long a superposition like $|+\\rangle$ remembers its relative phase before turning into a classical 50/50 coin.' },
        ],
      },
    ],
    workedExample: {
      title: 'Watching |+⟩ Decay Into a Classical Coin Under Dephasing',
      setup:
        'Start in the pure superposition $|+\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle + |1\\rangle)$, and wait one dephasing time $t = T_2$ (with $T_1 \\gg T_2$ so energy doesn’t decay yet).',
      steps: [
        {
          label: 'Step 1 — Write the initial pure density matrix ρ(0) = |+⟩⟨+|',
          detail: '$\\rho(0) = \\begin{pmatrix} 0.5 & 0.5 \\\\ 0.5 & 0.5 \\end{pmatrix}$. Notice purity $\\mathrm{Tr}(\\rho^2) = 0.5^2 + 0.5^2 + 0.5^2 + 0.5^2 = 1.0$ (100% pure, Bloch radius $r = 1$).',
        },
        {
          label: 'Step 2 — Wait t = T₂ (off-diagonals shrink by e⁻¹ ≈ 0.368)',
          detail: '$\\rho(T_2) \\approx \\begin{pmatrix} 0.5 & 0.184 \\\\ 0.184 & 0.5 \\end{pmatrix}$. Measuring in $Z$ still gives 50/50, but measuring in $X$ now gives $|+\\rangle$ only $\\frac{1 + 0.368}{2} = 68.4\\%$ of the time instead of $100\\%$!',
        },
        {
          label: 'Step 3 — Wait t ≫ T₂ (complete decoherence)',
          detail: 'Off-diagonals vanish: $\\rho(\\infty) = \\begin{pmatrix} 0.5 & 0 \\\\ 0 & 0.5 \\end{pmatrix} = \\frac{I}{2}$. Purity drops to $\\mathrm{Tr}(\\rho^2) = 0.5$—the qubit is now indistinguishable from an ordinary classical coin flip!',
        },
      ],
      takeaway:
        'Diagonal entries = classical probabilities; off-diagonal entries = quantum magic. Decoherence kills the off-diagonals.',
    },
    misconception: {
      myth: '“If a qubit has $T_2 = 100\\,\\mu\\text{s}$, then it works flawlessly for $100\\,\\mu\\text{s}$ and suddenly dies at $100\\,\\mu\\text{s}$.”',
      reality:
        'False! Decay is exponential ($e^{-t/T_2}$), meaning errors start IMMEDIATELY at $t > 0$. To achieve $99.9\\%$ gate fidelity ($0.1\\%$ error), each gate must finish roughly $1{,}000\\times$ faster than $T_2$!',
    },
  },

  'ch-15-hardware': {
    prereqAnchor: 'LC circuits / harmonic oscillators (1st-year physics) & energy levels',
    bridge: {
      fromWhatYouKnow:
        'In software, a bit is an abstract `0` or `1`, but physically it’s a transistor voltage. Similarly, a qubit can be built from ANY two-level quantum system—a superconducting microwave circuit, a single floating charged atom (trapped ion), a laser-held neutral atom, or a photon! Every platform trades off **speed**, **coherence time**, and **connectivity**.',
      mentalModel:
        'Why can’t you make a superconducting qubit out of a plain $LC$ circuit? Because a standard harmonic oscillator has evenly spaced ladder rungs ($E_0 \\to E_1 \\to E_2$ all have the exact same gap $\\hbar\\omega$)—so sending a microwave pulse to push $|0\\rangle \\to |1\\rangle$ accidentally blasts it up to $|2\\rangle$! Replacing the linear inductor with a **Josephson junction** warps the ladder spacing (**anharmonicity**), letting you address ONLY the $|0\\rangle \\leftrightarrow |1\\rangle$ rung cleanly.',
      whyNow:
        'Understanding the physical trade-offs (nanosecond superconducting gates vs. all-to-all trapped-ion connectivity vs. neutral-atom shuttling) lets you read quantum hardware roadmaps with an engineer’s eye.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'The transmon Hamiltonian looks scary until you compare it to a simple pendulum! The first term $4E_C(\\hat{n} - n_g)^2$ is like kinetic energy (capacitive charging energy of Cooper pairs), and $-E_J\\cos\\hat{\\varphi}$ is literally the cosine potential of a pendulum! Just like a real pendulum swings slightly slower at big angles, that $\\cos\\hat{\\varphi}$ nonlinearity makes the $|0\\rangle\\to|1\\rangle$ frequency slightly different from $|1\\rangle\\to|2\\rangle$ (typically ~200–300 MHz apart).',
        symbols: [
          { sym: 'E_C', reads: '“charging energy”', meaning: 'Electrostatic energy cost of adding one Cooper pair to the capacitor island (sets sensitivity to charge noise).' },
          { sym: 'E_J', reads: '“Josephson energy”', meaning: 'Tunneling energy of the Josephson junction. Transmons run at $E_J / E_C \\gg 1$ (~50) to become exponentially immune to charge noise!' },
          { sym: '\\hat{\\varphi}', reads: '“superconducting phase operator”', meaning: 'Analogous to the angle of a pendulum—conjugate to the Cooper-pair count $\\hat{n}$.' },
        ],
      },
      {
        plainEnglish:
          'No single qubit hardware dominates every metric yet: **Superconducting transmons** are blazing fast (20–50 ns gates) and printed on silicon wafers, **Trapped Ions** have ultra-long coherence (seconds!) and 99.9%+ two-qubit fidelity because every atom is identical by nature, and **Neutral Atoms** use optical tweezers to physically rearrange hundreds of qubits dynamically mid-circuit!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Estimating How Many Gates Fit Inside Coherence Time T₂',
      setup:
        'Compare a typical Superconducting Transmon ($T_2 \\approx 200\\,\\mu\\text{s}$, 2-qubit gate $t_g = 40\\,\\text{ns}$) vs. a Trapped Ion ($T_2 \\approx 1\\,\\text{s}$, 2-qubit gate $t_g = 100\\,\\mu\\text{s}$).',
      steps: [
        {
          label: 'Step 1 — Compute Transmon coherence-to-gate ratio (T₂ / t_g)',
          detail: '$\\frac{200\\,\\mu\\text{s}}{0.04\\,\\mu\\text{s}} = 5{,}000$ sequential two-qubit gates before one $T_2$ decay constant—and it runs 25 million gates per second!',
        },
        {
          label: 'Step 2 — Compute Trapped Ion ratio (T₂ / t_g)',
          detail: '$\\frac{1{,}000{,}000\\,\\mu\\text{s}}{100\\,\\mu\\text{s}} = 10{,}000$ sequential two-qubit gates—longer memory and all-to-all connectivity, though ~2,500× slower wall-clock speed.',
        },
        {
          label: 'Step 3 — Why anharmonicity limits gate speed',
          detail: 'By the Fourier uncertainty principle ($\\Delta t \\cdot \\Delta f \\gtrsim 1$), a microwave pulse shorter than ~10 ns has spectral bandwidth wider than the ~250 MHz anharmonicity—causing leakage into the forbidden $|2\\rangle$ state!',
        },
      ],
      takeaway:
        'Hardware design is a razor’s-edge optimization between clock speed, coherence ratio $T_2/t_g$, crosstalk, and 2D wiring scalability.',
    },
    misconception: {
      myth: '“Qubit count is the main metric for judging how powerful a quantum computer is.”',
      reality:
        'False! 1,000 noisy qubits with $2\\%$ two-qubit gate error scramble into useless white noise after ~50 gates. Gate fidelity ($99.5\\%$ vs. $99.9\\%$), connectivity, and mid-circuit measurement speed matter far more than raw qubit count.',
    },
  },

  'ch-16-vqe-qaoa': {
    prereqAnchor: 'Gradient descent / PyTorch optimization & expectation values',
    bridge: {
      fromWhatYouKnow:
        'If you’ve ever trained a neural network in PyTorch, you ALREADY understand VQE and QAOA! Because today’s NISQ chips are too noisy for deep circuits like Shor, **Variational Quantum Algorithms** use a short parameterized quantum circuit $U(\\vec{\\theta})$ like a tiny neural net, measure a loss function (energy) on the QPU, and let a classical optimizer (Adam / L-BFGS) tweak the rotation angles $\\vec{\\theta}$ in a loop!',
      mentalModel:
        'Think of a guitar tuner coupled to a quantum chip: the quantum processor prepares a trial molecule state $|\\psi(\\vec{\\theta})\\rangle$ using rotation dials $\\vec{\\theta}$ and reports its average energy $E(\\vec{\\theta})$. A classical computer nudges the dials downhill until the energy hits rock bottom—which, by the Variational Principle, is guaranteed to be at or near the molecule’s true ground state!',
      whyNow:
        'VQE and QAOA are the flagship algorithms running on real noisy quantum hardware today, and understanding **Barren Plateaus** explains why naive quantum machine learning isn’t a magic bullet.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'You can’t measure a complicated molecular Hamiltonian $H$ in one shot—instead, you split $H$ into a sum of simple Pauli strings (like $Z_0 Z_1$ or $X_0 X_1$), measure each string’s average over many shots, and add them up classically. Even cooler: the **Parameter-Shift Rule** lets you compute the EXACT analytical gradient $\\frac{\\partial E}{\\partial \\theta_k}$ on hardware simply by running the circuit twice—at $\\theta_k + \\frac{\\pi}{2}$ and $\\theta_k - \\frac{\\pi}{2}$!',
        symbols: [
          { sym: 'E(\\vec{\\theta}) = \\langle\\psi(\\vec{\\theta})|H|\\psi(\\vec{\\theta})\\rangle', reads: '“variational energy cost function”', meaning: 'Average energy measured for circuit angles $\\vec{\\theta}$. Guaranteed to be $\\ge E_0$ (the true lowest ground-state energy).' },
          { sym: '\\sum_j c_j \\langle P_j \\rangle', reads: '“weighted sum of Pauli expectations”', meaning: 'Decomposes any chemistry or graph problem into simple per-qubit $X, Y, Z$ measurements.' },
        ],
      },
      {
        plainEnglish:
          'For combinatorial optimization (like Max-Cut on a graph), **QAOA** alternates two simple layers: a “problem” layer $e^{-i\\gamma H_C}$ that marks high-scoring cuts with phases, and a “mixer” layer $e^{-i\\beta \\sum X_i}$ that lets amplitudes hop between solutions. The main catch for large random circuits is **Barren Plateaus**: gradients shrink exponentially ($O(2^{-n})$) in deep unstructured circuits, making the loss landscape flatter than a pancake!',
        symbols: [],
      },
    ],
    workedExample: {
      title: '1-Qubit VQE & Exact Gradient via the Parameter-Shift Rule',
      setup:
        'Minimize $H = Z$ (ground state is $|1\\rangle$ with energy $E_0 = -1$) using the 1-parameter ansatz $|\\psi(\\theta)\\rangle = R_y(\\theta)|0\\rangle = \\cos(\\theta/2)|0\\rangle + \\sin(\\theta/2)|1\\rangle$.',
      steps: [
        {
          label: 'Step 1 — Compute the energy landscape E(θ) = ⟨ψ(θ)|Z|ψ(θ)⟩',
          detail: '$E(\\theta) = (+1)\\cos^2(\\theta/2) + (-1)\\sin^2(\\theta/2) = \\cos\\theta$. Let’s start our classical optimizer at $\\theta = \\pi/3$ ($60°$), where $E = \\cos(60°) = +0.5$.',
        },
        {
          label: 'Step 2 — Get the EXACT gradient using the Parameter-Shift Rule (no calculus needed on the QPU!)',
          detail: '$\\frac{\\partial E}{\\partial \\theta} = \\frac{E(\\theta + \\pi/2) - E(\\theta - \\pi/2)}{2} = \\frac{\\cos(150°) - \\cos(-30°)}{2} = \\frac{-0.866 - 0.866}{2} = -0.866 = -\\sin(60°)$! Exact analytical derivative!',
        },
        {
          label: 'Step 3 — Take a gradient descent step downhill',
          detail: 'Since the gradient is negative, increasing $\\theta$ lowers energy: $\\theta_{\\text{new}} = \\theta - \\eta(-0.866)$ marches straight toward $\\theta = \\pi$, where $E(\\pi) = -1$ and $|\\psi(\\pi)\\rangle = |1\\rangle$!',
        },
      ],
      takeaway:
        'VQE/QAOA turns quantum simulation into a hardware-in-the-loop optimization loop—where the quantum chip computes expectations and your laptop runs gradient descent.',
    },
    misconception: {
      myth: '“VQE and QAOA are proven to give exponential speedups over classical algorithms.”',
      reality:
        'No! Both are **heuristics** without general exponential speedup proofs. Shot-noise overhead (millions of measurements per step) and barren plateaus make scaling them beyond ~100 qubits a major active research challenge.',
    },
  },

  'ch-17-stabilizer-qec': {
    prereqAnchor: 'Parity check bits / repetition codes (CS/networking) & Pauli algebra',
    bridge: {
      fromWhatYouKnow:
        'In classical RAM or Wi-Fi, you protect a bit against flips using **repetition** (`0 → 000`, `1 → 111`) and **majority vote**. At first glance, quantum error correction looks impossible for THREE reasons: (1) No-Cloning forbids copying $|\\psi\\rangle \\to |\\psi\\rangle|\\psi\\rangle|\\psi\\rangle$; (2) Measuring the qubits destroys superposition; (3) Quantum errors are continuous angles ($R_x(0.01)$), not just discrete flips!',
      mentalModel:
        'Quantum Error Correction solves ALL THREE miracles at once! First, we encode via **entanglement** ($\\alpha|000\\rangle + \\beta|111\\rangle$), NOT cloning. Second, instead of asking “what is Qubit 0?”, we only ask **parity questions** like “Do Qubit 0 and Qubit 1 AGREE?” ($Z_0 Z_1$)—which reveals WHERE an error hit without learning a single thing about $\\alpha$ or $\\beta$! Third, measuring that parity **quantizes** any tiny continuous error $R_x(\\epsilon)$ into either “no error” or “full discrete $X$ flip” that we can cleanly undo!',
      whyNow:
        'Stabilizer codes are the bridge from today’s fragile NISQ demos to million-gate fault-tolerant quantum computers capable of running Shor and drug-discovery chemistry.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Look at the two parity checks $Z_0 Z_1$ and $Z_1 Z_2$ on the 3-qubit code $\\alpha|000\\rangle + \\beta|111\\rangle$. Notice that for BOTH $|000\\rangle$ and $|111\\rangle$, every pair of neighboring bits agrees—so both parity checks return $+1$! If a stray noise pulse flips Qubit 1 (`000 → 010`, `111 → 101`), suddenly BOTH checks return $-1$—pinpointing Qubit 1 while keeping $\\alpha$ and $\\beta$ completely intact!',
        symbols: [
          { sym: '|0_L\\rangle, |1_L\\rangle', reads: '“logical zero and logical one”', meaning: 'Encoded basis states spread across multiple physical qubits.' },
          { sym: 'Z_0 Z_1', reads: '“Z-parity check on qubits 0 and 1”', meaning: 'Returns $+1$ if Q0 and Q1 have the same bit (`00` or `11`), and $-1$ if they disagree (`01` or `10`).' },
        ],
      },
      {
        plainEnglish:
          'Daniel Gottesman generalized this into the **Stabilizer Formalism**: instead of writing giant $2^n$-amplitude statevectors, you define a code space simply as the set of states left unchanged ($+1$ eigenvalue) by a list of commuting Pauli check operators $g \\in \\mathcal{S}$. The pattern of $+1 / -1$ check results is the **error syndrome**—a fingerprint telling the decoder which qubit broke!',
        symbols: [
          { sym: '\\mathcal{S}', reads: '“the stabilizer group”', meaning: 'A set of commuting Pauli parity checks (e.g., $Z_0 Z_1, X_0 X_1 X_2 X_3$) that all equal $+1$ on valid encoded states.' },
          { sym: '\\mathcal{C}', reads: '“the code subspace”', meaning: 'All valid logical quantum states that pass every check with $+1$.' },
        ],
      },
    ],
    workedExample: {
      title: 'Catching & Fixing a Bit-Flip Error Without Breaking Superposition',
      setup:
        'Encode an unknown superposition $|\\psi_L\\rangle = 0.6|000\\rangle + 0.8|111\\rangle$. Now suppose cosmic noise applies a bit-flip $X_1$ to the middle qubit!',
      steps: [
        {
          label: 'Step 1 — State after X₁ error hits Qubit 1',
          detail: 'The corrupted state is $0.6|010\\rangle + 0.8|101\\rangle$. Notice the delicate amplitudes $0.6$ and $0.8$ are STILL alive inside!',
        },
        {
          label: 'Step 2 — Measure the two parity stabilizers Z₀Z₁ and Z₁Z₂',
          detail: 'Check $Z_0 Z_1$ on both branches (`01` and `10`): they disagree $\\implies$ result is $-1$! Check $Z_1 Z_2$ on both branches (`10` and `01`): they disagree $\\implies$ result is $-1$! Crucially, BOTH branches gave the exact same syndrome `(-1, -1)`, so superposition NEVER collapsed!',
        },
        {
          label: 'Step 3 — Look up syndrome (-1, -1) and recover',
          detail: 'Syndrome table: `(+1,+1)` = no error; `(-1,+1)` = Q0 flipped; `(-1,-1)` = Q1 flipped; `(+1,-1)` = Q2 flipped. Applying $X_1$ restores exact $0.6|000\\rangle + 0.8|111\\rangle$!',
        },
      ],
      takeaway:
        'Parity checks measure the *error* without measuring the *data*—the single most ingenious trick in quantum information theory.',
    },
    misconception: {
      myth: '“The 3-qubit bit-flip code is a complete quantum error-correcting code.”',
      reality:
        'Not yet! It only catches bit flips ($X$), NOT phase flips ($Z$)! To catch BOTH $X$ and $Z$ errors simultaneously, you need at least **5 physical qubits** (or Shor’s 9-qubit / Steane’s 7-qubit CSS code combining $Z$-checks and $X$-checks).',
    },
  },

  'ch-18-surface-code': {
    prereqAnchor: '2D grids/checkerboards, probability scaling & Stabilizer QEC (Ch. 17)',
    bridge: {
      fromWhatYouKnow:
        'Why is Google, IBM, and almost every major quantum lab betting on the **Surface Code**? Because real silicon chips are flat 2D grids where each qubit can only talk to its 4 nearest neighbors (North, South, East, West)! The Surface Code is a brilliant checkerboard pattern of 4-qubit $X$-checks and $Z$-checks that only needs nearest-neighbor wires AND tolerates a massive ~1% physical error rate!',
      mentalModel:
        'Picture a $d \\times d$ checkerboard of data qubits with alternating $X$-check (phase) and $Z$-check (bit-flip) tiles. When a physical error hits inside the patch, the two neighboring tiles light up like smoke detectors. A fast classical graph algorithm (Minimum-Weight Perfect Matching) connects pairs of lit detectors to guess the shortest error chain and undo it—so an error can only fool the code if a chain stretches HALFWAY ACROSS THE ENTIRE GRID!',
      whyNow:
        'This is the true frontier of quantum computing: crossing the **Surface Code threshold** ($p < p_{\\text{th}}$) means adding more physical qubits makes your logical qubit EXPONENTIALLY cleaner—turning quantum computing from a physics experiment into scalable engineering.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Look at the magic power law $\\epsilon_L \\approx 0.1(p / p_{\\text{th}})^{(d+1)/2}$. It tells you the entire economics of fault-tolerant quantum computing in one line: if your physical error rate $p$ is ABOVE the threshold $p_{\\text{th}} \\approx 1\\%$, making the grid bigger ($d = 3 \\to 5 \\to 7$) makes things WORSE. Once you beat the threshold (say $p = 0.1\\%$, $10\\times$ below threshold!), every extra ring of qubits ($d \\to d+2$) crushes logical error by another **$10\\times$**!',
        symbols: [
          { sym: 'p', reads: '“physical gate error rate”', meaning: 'Per-cycle error probability of your raw hardware qubits (e.g., $p = 0.001 = 0.1\\%$).' },
          { sym: 'p_{\\text{th}} \\approx 1\\%', reads: '“fault-tolerance threshold”', meaning: 'The breakeven quality bar: get $p < p_{\\text{th}}$ and scaling up suppresses errors exponentially!' },
          { sym: 'd', reads: '“code distance”', meaning: 'Width of the $d \\times d$ qubit patch (uses $2d^2 - 1$ physical qubits total). Can always correct up to $\\lfloor(d-1)/2\\rfloor$ simultaneous errors.' },
        ],
      },
      {
        plainEnglish:
          'Once your qubits are safely locked inside Surface Code patches, how do you actually run gates on them? Easy gates (`H, S, CNOT`) can be done cleanly via **lattice surgery** (temporarily merging and splitting neighboring patches). By the **Eastin–Knill theorem**, no single code can do ALL universal gates trivially—so the hard non-Clifford $T$ gate is injected using purified **Magic States** brewed in dedicated factory patches!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'How Big a Surface Code Patch Does It Take to Reach 10⁻¹² Logical Error?',
      setup:
        'Suppose your quantum chip achieves physical gate error $p = 0.1\\%$ ($0.001$), which is $10\\times$ below the Surface Code threshold $p_{\\text{th}} = 1\\%$ ($0.01$). So $p / p_{\\text{th}} = 0.1$.',
      steps: [
        {
          label: 'Step 1 — Try a small distance d = 3 patch (17 physical qubits)',
          detail: '$\\epsilon_L \\approx 0.1 \\times (0.1)^{(3+1)/2} = 0.1 \\times (0.1)^2 = 10^{-3}$ (same as physical—just barely breaking even!).',
        },
        {
          label: 'Step 2 — Scale to distance d = 7 (97 physical qubits)',
          detail: '$\\epsilon_L \\approx 0.1 \\times (0.1)^{4} = 10^{-5}$ ($100\\times$ cleaner than raw hardware!).',
        },
        {
          label: 'Step 3 — Scale to distance d = 21 (881 physical qubits per logical qubit)',
          detail: '$\\epsilon_L \\approx 0.1 \\times (0.1)^{11} = 10^{-12}$ — ONE error per TRILLION logical operations! Enough to run billion-gate quantum chemistry and Shor’s algorithm reliably.',
        },
      ],
      takeaway:
        'That exponential suppression $(p/p_{\\text{th}})^{(d+1)/2}$ is why beating $p < p_{\\text{th}}$ (demonstrated by Google’s Willow chip in 2024!) is the watershed milestone of the entire field.',
    },
    misconception: {
      myth: '“1,000 physical qubits means we can run 1,000-qubit quantum algorithms.”',
      reality:
        'In fault-tolerant computing, you trade hundreds to ~1,000 noisy physical qubits to build ONE ultra-clean logical qubit! That’s why the industry roadmap aims for 100,000–1,000,000 physical qubits (or higher-rate qLDPC codes) to yield hundreds of logical qubits.',
    },
  },
};
