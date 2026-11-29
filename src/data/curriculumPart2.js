/**
 * Curriculum Parts IV - VI: Quantum Algorithms, Noise & Hardware, Fault Tolerance
 */

export const TRACKS_PART_2 = [
  {
    id: 'part-4',
    numeral: 'IV',
    title: 'Quantum Algorithms',
    level: 'Algorithms',
    subtitle: 'Phase kickback, amplitude amplification, the Quantum Fourier Transform, and Shor’s factoring engine.',
    chapters: [
      {
        id: 'ch-10-phase-kickback-dj',
        number: 10,
        title: 'Phase Kickback & Deutsch–Jozsa',
        subtitle: 'How ancilla eigenstates transfer oracle outputs into query-register phases for global interference.',
        duration: '22 min',
        difficulty: 'Algorithms',
        prerequisites: ['ch-09-teleportation-superdense'],
        labPresetId: 'deutsch-jozsa',
        objectives: [
          'Derive the phase-kickback identity when targeting an eigenstate |−⟩.',
          'Analyze the exponential query separation of the Deutsch–Jozsa algorithm.',
          'Connect phase kickback to Bernstein–Vazirani and Simon’s periodicity algorithms.',
        ],
        sections: [
          {
            heading: 'The Phase Kickback Trick',
            paragraphs: [
              'Quantum algorithms rarely read oracle outputs $f(x)$ directly into computational registers—doing so entangles the query register with the output and destroys interference. Instead, we initialize the target ancilla in the $-1$ eigenstate of $X$, namely $|{-}\\rangle = \\frac{|0\\rangle - |1\\rangle}{\\sqrt{2}}$.',
              'Applying the reversible oracle $U_f|x\\rangle|y\\rangle = |x\\rangle|y \\oplus f(x)\\rangle$ leaves the ancilla completely unentangled while kicking the answer back as a relative phase $(-1)^{f(x)}$ on the input register:',
            ],
            equation: 'U_f |x\\rangle|{-}\\rangle = (-1)^{f(x)} |x\\rangle|{-}\\rangle',
            aside: {
              label: 'A Universal Primitive',
              text: 'Phase kickback is the engine behind Deutsch–Jozsa, Bernstein–Vazirani, Grover’s oracle, and Quantum Phase Estimation.',
            },
          },
          {
            heading: 'Global Property Testing in One Query',
            paragraphs: [
              'Given a Boolean function $f: \\{0,1\\}^n \\to \\{0,1\\}$ promised to be either constant or balanced, a deterministic classical algorithm requires $2^{n-1} + 1$ queries in the worst case. Sandwiched between two $n$-qubit Hadamard layers $H^{\\otimes n}$, the amplitude of measuring the all-zeros string $|0^n\\rangle$ is:',
            ],
            equation: '\\alpha_{0^n} = \\frac{1}{2^n} \\sum_{x \\in \\{0,1\\}^n} (-1)^{f(x)}',
            paragraphsAfter: [
              'If $f$ is constant, every term has identical sign so $|\\alpha_{0^n}|^2 = 1$. If $f$ is balanced, exactly half are $+1$ and half are $-1$, causing complete destructive interference ($|\\alpha_{0^n}|^2 = 0$). One query solves the problem with certainty.',
            ],
          },
        ],
        checks: [
          {
            id: 'q10-1',
            prompt: 'Why is the ancilla qubit prepared in |−⟩ before calling the oracle $U_f$ in Deutsch–Jozsa?',
            options: [
              'To maximize entanglement between input and ancilla.',
              'Because |−⟩ is an eigenstate of X with eigenvalue -1, converting $f(x)$ into a phase $(-1)^{f(x)}$.',
              'Because Hadamard gates only work on |−⟩.',
              'To reduce the circuit depth by half.',
            ],
            answerIndex: 1,
            explanation: 'Since X|−⟩ = -|−⟩, XORing f(x) into |−⟩ multiplies the term by $(-1)^{f(x)}$ without entangling the ancilla.',
          },
          {
            id: 'q10-2',
            prompt: 'After running Deutsch–Jozsa on a balanced function, what is the probability of measuring |00...0⟩ on the query register?',
            options: ['0', '1/2', '$1/2^n$', '1'],
            answerIndex: 0,
            explanation: 'For any balanced function, equal numbers of +1 and -1 phases cancel identically, making the amplitude of |0...0⟩ strictly zero.',
          },
        ],
        flashcards: [
          {
            front: 'Write the phase kickback action of $U_f$ on $|x\\rangle|{-}\\rangle$.',
            back: '$U_f(|x\\rangle|{-}\\rangle) = (-1)^{f(x)} |x\\rangle|{-}\\rangle$.',
          },
          {
            front: 'What problem does Bernstein–Vazirani solve in a single query?',
            back: 'Recovering a hidden n-bit string s from an oracle f(x) = s · x (mod 2), whereas classically it requires n queries.',
          },
        ],
      },
      {
        id: 'ch-11-grover',
        number: 11,
        title: 'Grover’s Amplitude Amplification',
        subtitle: 'Unstructured search as a geometric 2D rotation achieving the provably optimal O(√N) speedup.',
        duration: '26 min',
        difficulty: 'Algorithms',
        prerequisites: ['ch-10-phase-kickback-dj'],
        widget: 'grover',
        labPresetId: 'grover-2q',
        objectives: [
          'Decompose each Grover iteration into Oracle reflection and Diffusion (inversion about the mean).',
          'Derive the exact optimal iteration count k ≈ (π/4)√N from 2D planar geometry.',
          'Explain why over-iterating degrades success probability and how BBBV proves O(√N) optimality.',
        ],
        sections: [
          {
            heading: 'Two Reflections Equal One Rotation',
            paragraphs: [
              'Searching an unstructured database of $N = 2^n$ items for a marked solution $|\\omega\\rangle$ requires $\\Omega(N)$ classical queries. Lov Grover (1996) discovered that the entire search lives inside the 2D real plane spanned by the marked state $|\\omega\\rangle$ and the uniform superposition of unmarked states $|s_\\perp\\rangle$.',
              'Starting from the uniform superposition $|s\\rangle = H^{\\otimes n}|0^n\\rangle = \\sin\\theta|\\omega\\rangle + \\cos\\theta|s_\\perp\\rangle$ with $\\sin\\theta = 1/\\sqrt{N}$, each Grover operator $G = D \\cdot O_\\omega$ composes two reflections:',
            ],
            equation: 'O_\\omega = I - 2|\\omega\\rangle\\langle\\omega|, \\qquad D = 2|s\\rangle\\langle s| - I, \\qquad G^k|s\\rangle = \\sin\\!\\big((2k+1)\\theta\\big)|\\omega\\rangle + \\cos\\!\\big((2k+1)\\theta\\big)|s_\\perp\\rangle',
            aside: {
              label: 'The “Inversion About the Mean” View',
              text: 'Algebraically, the diffusion operator D maps every amplitude α_x to 2μ - α_x, where μ is the average amplitude—boosting the flipped negative target amplitude far above the crowd.',
            },
          },
          {
            heading: 'Optimal Stopping & Quadratic Optimality',
            paragraphs: [
              'Each iteration advances the state vector toward $|\\omega\\rangle$ by angle $2\\theta \\approx 2/\\sqrt{N}$. Success probability $\\sin^2((2k+1)\\theta)$ peaks when $(2k+1)\\theta \\approx \\pi/2$, giving the optimal number of oracle calls:',
            ],
            equation: 'k_{\\text{opt}} = \\left\\lfloor \\frac{\\pi}{4}\\sqrt{N} \\right\\rfloor',
            paragraphsAfter: [
              'Unlike classical search, running Grover’s algorithm for too many steps rotates the vector PAST $|\\omega\\rangle$, lowering accuracy ("soufflé problem"). Furthermore, Bennett–Bernstein–Brassard–Vazirani (BBBV) proved that no quantum algorithm can solve unstructured search in fewer than $\\Omega(\\sqrt{N})$ queries.',
            ],
          },
        ],
        checks: [
          {
            id: 'q11-1',
            prompt: 'For N = 4 items (2 qubits) with 1 marked item, how many Grover iterations achieve 100% exact success probability?',
            options: ['1', '2', '3', '4'],
            answerIndex: 0,
            explanation: 'With N = 4, sin(θ) = 1/2 so θ = π/6 (30°). After k = 1 iteration, the angle is 3θ = π/2 (90°), landing identically on |ω⟩ with probability sin²(90°) = 1.',
          },
          {
            id: 'q11-2',
            prompt: 'What happens if you apply twice the optimal number of Grover iterations?',
            options: [
              'The probability stays locked at 100%.',
              'The state rotates past |ω⟩ back toward the unmarked subspace, driving success probability near 0.',
              'The qubits decohere faster.',
              'The search space doubles.',
            ],
            answerIndex: 1,
            explanation: 'Grover’s operator is a periodic unitary rotation. At $2k_{\\text{opt}}$ iterations, the angle approaches $\\pi$, where $\\sin^2(\\pi) = 0$.',
          },
        ],
        flashcards: [
          {
            front: 'Write the two reflection operators that compose one Grover iteration $G = D \\cdot O_\\omega$.',
            back: 'Oracle: $O_\\omega = I - 2|\\omega\\rangle\\langle\\omega|$. Diffusion: $D = 2|s\\rangle\\langle s| - I = H^{\\otimes n}(2|0\\rangle\\langle 0| - I)H^{\\otimes n}$.',
          },
          {
            front: 'What is the optimal number of Grover iterations for M marked items out of N?',
            back: 'k ≈ (π/4)√(N/M).',
          },
        ],
      },
      {
        id: 'ch-12-qft-qpe',
        number: 12,
        title: 'Quantum Fourier Transform & QPE',
        subtitle: 'Extracting hidden frequencies and eigenvalues using O(n²) gates—the crown jewel of quantum algorithms.',
        duration: '28 min',
        difficulty: 'Algorithms',
        prerequisites: ['ch-11-grover'],
        labPresetId: 'qft-3',
        objectives: [
          'Express the QFT in both summation form and tensor-product binary-fraction representation.',
          'Trace how O(n²) Hadamard and controlled-phase gates implement the QFT exponentially faster than FFT.',
          'Derive Quantum Phase Estimation (QPE) for extracting eigenphases φ of arbitrary unitaries U.',
        ],
        sections: [
          {
            heading: 'The Product Formula of the QFT',
            paragraphs: [
              'The classical Fast Fourier Transform (FFT) on $N = 2^n$ amplitudes requires $O(n 2^n)$ operations. The Quantum Fourier Transform performs the identical linear map on quantum amplitudes using just $O(n^2)$ elementary gates—because its output factorizes into an unentangled tensor product of single-qubit rotations:',
            ],
            equation: '\\text{QFT}|x\\rangle = \\frac{1}{\\sqrt{2^n}} \\sum_{k=0}^{2^n - 1} e^{2\\pi i x k / 2^n} |k\\rangle = \\frac{(|0\\rangle + e^{2\\pi i 0.x_n}|1\\rangle) \\otimes \\cdots \\otimes (|0\\rangle + e^{2\\pi i 0.x_1 x_2 \\cdots x_n}|1\\rangle)}{2^{n/2}}',
            aside: {
              label: 'A Crucial Caveat',
              text: 'The QFT does not speed up classical audio/image FFTs—because reading out all 2^n Fourier coefficients would still require exponential measurements. Its power lies in extracting global periodicities and eigenphases.',
            },
          },
          {
            heading: 'Quantum Phase Estimation (QPE)',
            paragraphs: [
              'Suppose a unitary operator $U$ has eigenstate $|u\\rangle$ with eigenvalue $e^{2\\pi i \\varphi}$ where $\\varphi \\in [0, 1)$. QPE uses $t$ counting qubits in uniform superposition to apply controlled-$U^{2^j}$ powers, encoding the binary fraction of $\\varphi$ into the exact QFT phase pattern:',
            ],
            equation: '\\frac{1}{2^{t/2}} \\sum_{k=0}^{2^t-1} e^{2\\pi i \\varphi k} |k\\rangle \\;\\xrightarrow{\\;\\text{QFT}^\\dagger\\;}\\; |\\tilde{\\varphi}\\rangle',
            paragraphsAfter: [
              'Applying the inverse QFT transforms those relative phases directly into the $t$-bit computational readout $|\\tilde{\\varphi}\\rangle$. QPE is the subroutine that powers Shor’s factoring algorithm, quantum chemistry ground-state energy estimation, and the HHL linear systems solver.',
            ],
          },
        ],
        checks: [
          {
            id: 'q12-1',
            prompt: 'How many 1- and 2-qubit gates are required to implement the exact n-qubit Quantum Fourier Transform?',
            options: ['$O(n)$', '$O(n^2)$', '$O(2^n)$', '$O(n 2^n)$'],
            answerIndex: 1,
            explanation: 'Each of the n qubits receives 1 Hadamard and up to n-1 controlled phase rotations, plus n/2 swaps, totaling n(n+1)/2 = O(n²) gates (and O(n log n) for approximate QFT).',
          },
          {
            id: 'q12-2',
            prompt: 'In Quantum Phase Estimation, why do we apply controlled powers $U^{2^0}, U^{2^1}, \\dots, U^{2^{t-1}}$?',
            options: [
              'To cancel decoherence errors.',
              'To encode binary digits of φ into the Fourier basis state $\\sum e^{2\\pi i \\varphi k}|k\\rangle$ so $\\mathrm{QFT}^\\dagger$ reads out $\\varphi$ directly.',
              'To prepare a Bell state between counting qubits.',
              'Because U cannot be applied once.',
            ],
            answerIndex: 1,
            explanation: 'Controlled-$U^{2^j}$ kicks back phase $e^{2\\pi i \\varphi 2^j}$ onto counting qubit $j$, synthesizing the exact Fourier transform of the binary integer $2^t \\varphi$.',
          },
        ],
        flashcards: [
          {
            front: 'What is the output of QFT|00...0⟩?',
            back: 'The uniform superposition $|+\\rangle^{\\otimes n} = \\frac{1}{\\sqrt{2^n}} \\sum_k |k\\rangle$, identical to applying $H^{\\otimes n}$.',
          },
          {
            front: 'How many counting qubits t does QPE need to estimate φ to m bits of accuracy with failure probability ≤ ε?',
            back: 't = m + ⌈log₂(2 + 1/(2ε))⌉.',
          },
        ],
      },
      {
        id: 'ch-13-shor',
        number: 13,
        title: 'Shor’s Factoring Algorithm',
        subtitle: 'Reducing integer factorization to modular order-finding and executing it via QPE + continued fractions.',
        duration: '26 min',
        difficulty: 'Algorithms',
        prerequisites: ['ch-12-qft-qpe'],
        labPresetId: 'qft-3',
        objectives: [
          'Reduce factoring composite integer N to finding the multiplicative order r of a mod N.',
          'Construct the modular multiplication unitary U_a|y⟩ = |ay mod N⟩ and identify its eigenstates.',
          'Extract r from QPE rational approximations s/r using the continued fractions algorithm.',
        ],
        sections: [
          {
            heading: 'Number Theory Reduction: Factoring → Order Finding',
            paragraphs: [
              'RSA cryptography rests on the presumed hardness of factoring a large composite number $N = p \\cdot q$. Peter Shor (1994) leveraged a classical reduction: pick a random $a < N$ coprime to $N$ and find the smallest positive integer $r$ (the order) such that $a^r \\equiv 1 \\pmod{N}$.',
              'If $r$ is even and $a^{r/2} \\not\\equiv -1 \\pmod{N}$ (which succeeds with probability $\\ge 1/2$ for odd composite $N$), then $N$ divides $(a^{r/2} - 1)(a^{r/2} + 1)$ without dividing either factor alone—so Euclid’s algorithm immediately yields nontrivial factors:',
            ],
            equation: '\\gcd\\!\\left(a^{r/2} - 1,\\; N\\right) \\quad \\text{and} \\quad \\gcd\\!\\left(a^{r/2} + 1,\\; N\\right)',
          },
          {
            heading: 'Quantum Order Finding via QPE',
            paragraphs: [
              'Define the reversible modular multiplication operator $U_a|y\\rangle = |ay \\bmod N\\rangle$. Its eigenstates are Fourier superpositions over the cyclic orbit of $a$, with exact eigenphases $s/r$ for $s \\in \\{0, 1, \\dots, r-1\\}$:',
            ],
            equation: '|u_s\\rangle = \\frac{1}{\\sqrt{r}} \\sum_{k=0}^{r-1} e^{-2\\pi i s k / r} |a^k \\bmod N\\rangle, \\qquad U_a|u_s\\rangle = e^{2\\pi i s / r}|u_s\\rangle',
            aside: {
              label: 'No Need to Know r First!',
              text: 'Because $\\frac{1}{\\sqrt{r}} \\sum_{s=0}^{r-1} |u_s\\rangle = |1\\rangle$ identically, simply initializing the target register in $|1\\rangle$ puts the circuit into an equal superposition of ALL eigenstates $|u_s\\rangle$!',
            },
            paragraphsAfter: [
              'Running QPE on $U_a$ with target $|1\\rangle$ returns a $2n$-bit approximation to $s/r$ for a random $s$. Classical post-processing via the continued-fractions expansion recovers the exact denominator $r$ in polynomial time $O((\\log N)^3)$—delivering a super-polynomial speedup over the classical General Number Field Sieve.',
            ],
          },
        ],
        checks: [
          {
            id: 'q13-1',
            prompt: 'Why don’t we need to know the period r beforehand to prepare an eigenstate of $U_a$ in Shor’s algorithm?',
            options: [
              'We guess r using Grover’s algorithm first.',
              'The computational basis state |1⟩ is already an equal superposition of all $r$ eigenstates $|u_s\\rangle$.',
              'QPE works on any random noise state.',
              'Modular multiplication has only one eigenstate.',
            ],
            answerIndex: 1,
            explanation: 'Summing the Fourier eigenstates $|u_s\\rangle$ causes all $k \\ne 0$ terms to cancel, leaving $\\frac{1}{\\sqrt{r}}\\sum_s |u_s\\rangle = |1\\rangle$. Measuring QPE therefore collapses onto a random s/r.',
          },
          {
            id: 'q13-2',
            prompt: 'To factor N = 15 using base a = 7, the order is r = 4 (since 7⁴ = 2401 ≡ 1 mod 15). What factors does gcd(7² ± 1, 15) yield?',
            options: ['1 and 15', '2 and 7', '3 and 5', '5 and 10'],
            answerIndex: 2,
            explanation: '7² = 49. gcd(49 - 1, 15) = gcd(48, 15) = 3, and gcd(49 + 1, 15) = gcd(50, 15) = 5.',
          },
        ],
        flashcards: [
          {
            front: 'What is the overall asymptotic gate complexity of Shor’s factoring algorithm for an n-bit integer?',
            back: 'O(n³) (or O(n² log n log log n) using fast multiplication), compared to sub-exponential $\\exp(O(n^{1/3} \\log^{2/3} n))$ classically.',
          },
          {
            front: 'Which classical algorithm extracts the period r from the QPE phase readout φ ≈ s/r?',
            back: 'The continued-fractions expansion algorithm.',
          },
        ],
      },
    ],
  },
  {
    id: 'part-5',
    numeral: 'V',
    title: 'Noise, Hardware & NISQ',
    level: 'Advanced',
    subtitle: 'Open quantum systems, Kraus channels, physical qubit modalities, and variational algorithms.',
    chapters: [
      {
        id: 'ch-14-decoherence-density',
        number: 14,
        title: 'Density Matrices & Decoherence (T₁/T₂)',
        subtitle: 'Modeling realistic noisy qubits through Kraus operators, amplitude damping, and pure dephasing.',
        duration: '26 min',
        difficulty: 'Advanced',
        prerequisites: ['ch-13-shor'],
        widget: 'decoherence',
        labPresetId: 'bit-flip-qec',
        objectives: [
          'Distinguish coherent superpositions from incoherent statistical mixtures using off-diagonal density matrix coherences.',
          'Model noisy quantum channels using Kraus operator-sum representations ∑ E_k ρ E_k†.',
          'Relate hardware benchmarks T₁ (energy relaxation) and T₂ (dephasing) to Bloch ellipsoid contraction.',
        ],
        sections: [
          {
            heading: 'Density Operators & Kraus Channels',
            paragraphs: [
              'Real qubits constantly couple to stray electromagnetic modes, two-level defects, and control imperfections. Because the environment is unobserved, the qubit’s state is a statistical density matrix $\\rho = \\sum_i p_i |\\psi_i\\rangle\\langle\\psi_i|$ satisfying $\\rho^\\dagger = \\rho$, $\\rho \\succeq 0$, and $\\mathrm{Tr}(\\rho) = 1$.',
              'The most general physical noise evolution is a Completely Positive Trace-Preserving (CPTP) map expressed via Kraus operators $\\{E_k\\}$ with $\\sum_k E_k^\\dagger E_k = I$:',
            ],
            equation: '\\mathcal{E}(\\rho) = \\sum_k E_k \\rho E_k^\\dagger',
            aside: {
              label: 'The T₂ ≤ 2T₁ Law',
              text: 'Energy decay (T₁) automatically disrupts phase coherence as well. Therefore total coherence time obeys 1/T₂ = 1/(2T₁) + 1/T_φ, strictly enforcing T₂ ≤ 2T₁.',
            },
          },
          {
            heading: 'T₁ Amplitude Damping vs. T₂ Dephasing',
            paragraphs: [
              'Amplitude damping ($T_1$) describes spontaneous energy loss $|1\\rangle \\to |0\\rangle$ to a cold thermal bath, pulling the entire Bloch sphere upward toward the North Pole $|0\\rangle$. Pure dephasing ($T_\\phi$) scrambles relative phase without changing populations, collapsing the equatorial $x, y$ plane inward onto the $z$-axis while leaving $|0\\rangle$ and $|1\\rangle$ untouched:',
            ],
            equation: '\\rho(t) = \\begin{pmatrix} 1 - \\rho_{11} e^{-t/T_1} & \\rho_{01} e^{-t/T_2} \\\\ \\rho_{10} e^{-t/T_2} & \\rho_{11} e^{-t/T_1} \\end{pmatrix}',
          },
        ],
        checks: [
          {
            id: 'q14-1',
            prompt: 'Which matrix entries of ρ decay exponentially as $e^{-t/T_2}$ during dephasing?',
            options: [
              'The diagonal entries ρ₀₀ and ρ₁₁',
              'The off-diagonal coherence entries ρ₀₁ and ρ₁₀',
              'Only ρ₁₁',
              'The trace Tr(ρ)',
            ],
            answerIndex: 1,
            explanation: 'Off-diagonal elements ρ₀₁, ρ₁₀ encode quantum phase coherence between |0⟩ and |1⟩; dephasing drives them to zero at rate 1/T₂.',
          },
          {
            id: 'q14-2',
            prompt: 'If a superconducting qubit has T₁ = 100 μs, what is the strict physical upper bound on its coherence time T₂?',
            options: ['50 μs', '100 μs', '200 μs', 'Unlimited'],
            answerIndex: 2,
            explanation: 'Since $1/T_2 = 1/(2T_1) + 1/T_\\varphi$ and $1/T_\\varphi \\ge 0$, $T_2$ can never exceed $2T_1 = 200\\,\\mu\\text{s}$.',
          },
        ],
        flashcards: [
          {
            front: 'How can you immediately tell if a density matrix ρ represents a pure state or a mixed state?',
            back: 'Compute purity Tr(ρ²). Pure states have Tr(ρ²) = 1; mixed states satisfy 1/d ≤ Tr(ρ²) < 1.',
          },
          {
            front: 'What is the Lindblad / Kraus physical constraint on operators $\\{E_k\\}$?',
            back: 'Completeness: $\\sum_k E_k^\\dagger E_k = I$, which guarantees trace preservation $\\mathrm{Tr}(\\mathcal{E}(\\rho)) = 1$.',
          },
        ],
      },
      {
        id: 'ch-15-hardware',
        number: 15,
        title: 'Physical Qubit Architectures',
        subtitle: 'Engineering tradeoffs across superconducting transmons, trapped ions, neutral atoms, and silicon spins.',
        duration: '22 min',
        difficulty: 'Advanced',
        prerequisites: ['ch-14-decoherence-density'],
        labPresetId: 'ghz-3',
        objectives: [
          'Compare DiVincenzo’s five physical criteria across leading hardware platforms.',
          'Understand anharmonicity in Josephson-junction transmon qubits.',
          'Contrast gate speed, connectivity topology, and coherence across superconducting, trapped-ion, and neutral-atom processors.',
        ],
        sections: [
          {
            heading: 'DiVincenzo’s Criteria & The Anharmonicity Requirement',
            paragraphs: [
              'To isolate a clean two-level qubit $|0\\rangle, |1\\rangle$ inside a physical system, the energy spacing $\\omega_{01}$ must differ from higher transitions $\\omega_{12}$—otherwise control pulses leak population out of the computational subspace.',
              'Superconducting **Transmon** qubits solve this by replacing a linear inductor with a nonlinear Josephson junction, creating an artificial atom operating at 4–6 GHz inside a 15 mK dilution refrigerator. Gate times are blisteringly fast (20–60 ns), though qubits are fixed on a 2D planar lattice with nearest-neighbor connectivity.',
            ],
            equation: '\\hat{H}_{\\text{transmon}} = 4 E_C (\\hat{n} - n_g)^2 - E_J \\cos\\hat{\\varphi}',
            aside: {
              label: 'No Single Winner Yet',
              text: 'Superconducting chips lead in nanosecond clock speed; trapped ions lead in 99.9%+ two-qubit fidelity and all-to-all connectivity; neutral atoms lead in dynamically reconfigurable transversal shuttling.',
            },
          },
          {
            heading: 'Trapped Ions, Neutral Atoms & Photonics',
            paragraphs: [
              '**Trapped Ions** ($^{171}\\text{Yb}^+, ^{40}\\text{Ca}^+$) suspend identical natural atoms in electromagnetic traps and entangle them via shared motional phonon modes (Mølmer–Sørensen gates). They boast second-scale coherence and all-to-all connectivity, at the cost of slower microsecond gates.',
              '**Neutral Atom Arrays** trap hundreds to thousands of Rubidium or Strontium atoms in optical tweezers and execute native CZ/CCZ gates via Rydberg blockade—and can physically shuttle atoms mid-circuit to realize transversal logical gates across non-local codes.',
            ],
          },
        ],
        checks: [
          {
            id: 'q15-1',
            prompt: 'Why do superconducting transmon qubits require a Josephson junction instead of a standard linear LC resonator?',
            options: [
              'Linear LC circuits cannot operate at 15 mK.',
              'A linear harmonic oscillator has equally spaced energy levels, so a drive pulse at ω₀₁ would also excite |1⟩ → |2⟩.',
              'Josephson junctions eliminate T₁ decay completely.',
              'Linear inductors cannot couple to microwaves.',
            ],
            answerIndex: 1,
            explanation: 'The nonlinear $-E_J \\cos(\\varphi)$ potential introduces anharmonicity (ω₀₁ ≠ ω₁₂), allowing microwave pulses to selectively address only the |0⟩ ↔ |1⟩ transition.',
          },
          {
            id: 'q15-2',
            prompt: 'Which physical mechanism mediates two-qubit CZ gates in neutral-atom quantum processors?',
            options: [
              'Cross-resonance microwave flux',
              'Rydberg blockade dipole-dipole interactions',
              'Shared quantized phonon buses',
              'Beam-splitter Hong–Ou–Mandel interference',
            ],
            answerIndex: 1,
            explanation: 'Exciting closely spaced neutral atoms toward high-n Rydberg states induces strong van der Waals blockade shifts that prevent double excitation, naturally implementing CZ and CCZ gates.',
          },
        ],
        flashcards: [
          {
            front: 'Name the 5 DiVincenzo criteria for quantum computation.',
            back: '(1) Scalable well-characterized qubits, (2) Reliable initialization to |0⟩, (3) Long coherence relative to gate time, (4) Universal gate set, (5) Qubit-specific measurement.',
          },
          {
            front: 'What physical advantage does mid-circuit atom shuttling provide in neutral-atom processors?',
            back: 'Dynamic non-local connectivity, enabling transversal entangling gates between distant logical blocks and high-rate qLDPC error-correcting codes.',
          },
        ],
      },
      {
        id: 'ch-16-vqe-qaoa',
        number: 16,
        title: 'Variational Algorithms (VQE & QAOA)',
        subtitle: 'Hybrid quantum-classical optimization, parameter-shift gradients, and the barren plateau barrier.',
        duration: '24 min',
        difficulty: 'Advanced',
        prerequisites: ['ch-15-hardware'],
        labPresetId: 'bell-phi-plus',
        objectives: [
          'Apply the Rayleigh–Ritz variational principle to estimate molecular ground-state energies.',
          'Compute exact analytic gradients on quantum hardware using the parameter-shift rule.',
          'Diagnose why unstructured deep ansatzes suffer exponentially vanishing gradients (barren plateaus).',
        ],
        sections: [
          {
            heading: 'The Variational Principle & Parameter-Shift Rule',
            paragraphs: [
              'Fault-tolerant QPE requires deep circuits beyond noisy hardware. The Variational Quantum Eigensolver (VQE) shifts work onto a classical optimizer: a shallow parameterized circuit $U(\\vec{\\theta})$ prepares trial state $|\\psi(\\vec{\\theta})\\rangle$, and the quantum processor estimates the expectation value of a Pauli-decomposed Hamiltonian $H = \\sum_j c_j P_j$:',
            ],
            equation: 'E(\\vec{\\theta}) = \\langle\\psi(\\vec{\\theta})|H|\\psi(\\vec{\\theta})\\rangle = \\sum_j c_j \\langle P_j \\rangle_{\\vec{\\theta}} \\;\\ge\\; E_0',
            paragraphsAfter: [
              'Remarkably, for gates generated by Pauli operators $e^{-i\\theta P/2}$, the exact analytic derivative requires NO finite-difference step tuning—just evaluating the circuit at two macroscopically shifted angles $\\theta \\pm \\pi/2$:',
            ],
            aside: {
              label: 'Exact Hardware Gradients',
              text: '∂E/∂θ = ½ [E(θ + π/2) - E(θ - π/2)]. Because the shift is macroscopic (90°), it is far more resilient to shot noise than tiny numerical finite differences.',
            },
          },
          {
            heading: 'QAOA & Barren Plateaus',
            paragraphs: [
              'The Quantum Approximate Optimization Algorithm (QAOA) alternates a problem-cost unitary $e^{-i\\gamma H_C}$ with a transverse-field mixer $e^{-i\\beta \\sum X_i}$ to tackle combinatorial problems like Max-Cut.',
              'However, McClean et al. (2018) proved a fundamental scaling obstacle: when a parameterized circuit approaches a unitary 2-design (deep, unstructured ansatzes or global cost functions), gradient variance decays exponentially with qubit count $\\mathrm{Var}(\\partial_k E) \\in O(2^{-n})$—flattening the optimization landscape into an untrainable **barren plateau**.',
            ],
          },
        ],
        checks: [
          {
            id: 'q16-1',
            prompt: 'Why is the Rayleigh–Ritz variational principle guaranteed never to underestimate the true ground-state energy E₀?',
            options: [
              'Because quantum noise always raises energy.',
              'Expanding any trial state in the energy eigenbasis gives $E(\\theta) = \\sum |c_k|^2 E_k \\ge E_0 \\sum |c_k|^2 = E_0$.',
              'Because Pauli operators have only positive eigenvalues.',
              'Because the classical optimizer enforces E ≥ E₀.',
            ],
            answerIndex: 1,
            explanation: 'Since $E_k \\ge E_0$ for every eigenstate and $\\sum |c_k|^2 = 1$, the expectation value is a convex combination of eigenvalues bounded below by E₀.',
          },
          {
            id: 'q16-2',
            prompt: 'What characterizes a “barren plateau” in variational quantum algorithms?',
            options: [
              'Hardware T₁ drops below 1 μs.',
              'Cost function gradients vanish exponentially with qubit count n across almost the entire parameter space.',
              'The classical optimizer runs out of memory.',
              'The Hamiltonian has degenerate ground states.',
            ],
            answerIndex: 1,
            explanation: 'In expressive unstructured circuits, concentration of measure causes gradient variance to scale as O(2⁻ⁿ), requiring exponentially many shots to find a descent direction.',
          },
        ],
        flashcards: [
          {
            front: 'Write the parameter-shift rule for a Pauli-generated rotation gate exp(-i θ P / 2).',
            back: '∂⟨H⟩/∂θ = ½ [ ⟨H⟩(θ + π/2) - ⟨H⟩(θ - π/2) ].',
          },
          {
            front: 'What are the two alternating layers of a QAOA circuit?',
            back: 'The phase-separator (cost) layer $e^{-i\\gamma H_C}$ and the mixing layer $e^{-i\\beta \\sum X_j}$.',
          },
        ],
      },
    ],
  },
  {
    id: 'part-6',
    numeral: 'VI',
    title: 'Fault Tolerance & Frontiers',
    level: 'Expert',
    subtitle: 'Stabilizer codes, syndrome extraction, topological surface codes, magic states, and threshold theorems.',
    chapters: [
      {
        id: 'ch-17-stabilizer-qec',
        number: 17,
        title: 'Stabilizer Formalism & Error Correction',
        subtitle: 'Discretizing continuous analog errors and diagnosing faults without ever measuring the logical qubit.',
        duration: '28 min',
        difficulty: 'Expert',
        prerequisites: ['ch-16-vqe-qaoa'],
        labPresetId: 'bit-flip-qec',
        objectives: [
          'Resolve the three apparent paradoxes of QEC: no-cloning, continuous analog errors, and measurement collapse.',
          'Define a [[n, k, d]] stabilizer code via commuting Pauli check generators.',
          'Verify how Shor’s [[9, 1, 3]] and Steane’s [[7, 1, 3]] codes correct arbitrary single-qubit errors.',
        ],
        sections: [
          {
            heading: 'Defeating Analog Errors Through Parity Measurement',
            paragraphs: [
              'Early skeptics believed quantum error correction was impossible: you cannot copy an unknown state (No-Cloning), errors are continuous rotations $e^{-i\\epsilon X}$, and measuring the qubit collapses its superposition.',
              'The breakthrough is that ANY single-qubit error operator can be expanded in the discrete Pauli basis $\\{I, X, Y, Z\\}$. Measuring multi-qubit parity checks (stabilizers)—such as $Z_0 Z_1$ and $Z_1 Z_2$ in the 3-qubit bit-flip code—extracts ONLY whether two qubits disagree, revealing zero information about $\\alpha$ or $\\beta$, while projecting a continuous error $\\cos\\epsilon\\, I - i\\sin\\epsilon\\, X$ cleanly into either “no error” or a discrete full $X$ flip!',
            ],
            equation: '|0_L\\rangle = |000\\rangle, \\quad |1_L\\rangle = |111\\rangle, \\qquad \\mathcal{S} = \\langle Z_0 Z_1,\\; Z_1 Z_2 \\rangle',
            aside: {
              label: 'Code Parameters [[n, k, d]]',
              text: 'Double brackets denote a quantum code encoding k logical qubits into n physical qubits with code distance d, capable of correcting any t = ⌊(d - 1)/2⌋ arbitrary Pauli errors.',
            },
          },
          {
            heading: 'Stabilizer Groups & CSS Codes',
            paragraphs: [
              'Gottesman’s stabilizer formalism generalizes this to an Abelian subgroup $\\mathcal{S} \\subset \\mathcal{P}_n$ (not containing $-I$) generated by $n - k$ independent commuting Pauli strings. The codespace $\\mathcal{C}$ is the simultaneous $+1$ eigenspace of every $g \\in \\mathcal{S}$:',
            ],
            equation: '\\mathcal{C} = \\big\\{ |\\psi\\rangle : g|\\psi\\rangle = +|\\psi\\rangle \\;\\forall g \\in \\mathcal{S} \\big\\}',
            paragraphsAfter: [
              'If an error $E$ anti-commutes with generator $g$ ($Eg = -gE$), measuring $g$ returns syndrome $-1$, pinpointing $E$ without touching the encoded quantum information. Combining classical dual-containing codes produces Calderbank–Shor–Steane (CSS) codes such as Steane’s [[7, 1, 3]] code, which protects against BOTH $X$ and $Z$ errors simultaneously.',
            ],
          },
        ],
        checks: [
          {
            id: 'q17-1',
            prompt: 'How does quantum error correction handle a tiny continuous over-rotation error (cos ε I - i sin ε X) on a physical qubit?',
            options: [
              'It requires measuring the continuous angle ε with infinite precision.',
              'Measuring the discrete stabilizer syndromes projects the continuous error onto either I (no error) or a discrete X error.',
              'Continuous errors cannot be corrected.',
              'It averages out over multiple shots.',
            ],
            answerIndex: 1,
            explanation: 'Syndrome measurement collapses the superposition of I and X error branches into one discrete Pauli outcome, discretizing analog noise automatically.',
          },
          {
            id: 'q17-2',
            prompt: 'How many arbitrary single-qubit errors can a [[n, k, d = 5]] quantum code guaranteedly correct?',
            options: ['1', '2', '3', '5'],
            answerIndex: 1,
            explanation: 'A code of distance d corrects up to t = ⌊(d - 1)/2⌋ errors. For d = 5, t = ⌊4/2⌋ = 2 arbitrary Pauli errors.',
          },
        ],
        flashcards: [
          {
            front: 'What algebraic condition must an error E satisfy to trigger a -1 syndrome on stabilizer g?',
            back: 'E and g must anti-commute: E g = -g E.',
          },
          {
            front: 'What is the smallest quantum code that corrects any single-qubit X, Y, or Z error?',
            back: 'Laflamme’s [[5, 1, 3]] perfect five-qubit code.',
          },
        ],
      },
      {
        id: 'ch-18-surface-code',
        number: 18,
        title: 'The Surface Code & Fault Tolerance',
        subtitle: 'Topological 2D stabilizer lattices, error thresholds, lattice surgery, and magic-state distillation.',
        duration: '30 min',
        difficulty: 'Expert',
        prerequisites: ['ch-17-stabilizer-qec'],
        widget: 'surface-code',
        labPresetId: 'bit-flip-qec',
        objectives: [
          'Read X-star and Z-plaquette syndromes on a rotated distance-$d$ planar surface code.',
          'Explain the Quantum Threshold Theorem and why logical error scales as $(p / p_{\\text{th}})^{(d+1)/2}$.',
          'Understand why non-Clifford logical $T$ gates require magic-state distillation (Eastin–Knill theorem).',
        ],
        sections: [
          {
            heading: '2D Local Topology & High Error Threshold',
            paragraphs: [
              'Alexei Kitaev’s surface code is the leading blueprint for scalable fault-tolerant quantum computers because it requires ONLY nearest-neighbor interactions on a flat 2D grid and tolerates physical gate error rates up to $p_{\\text{th}} \\approx 1\\%$.',
              'In a rotated distance-$d$ surface code ($d^2$ data qubits, $d^2 - 1$ measure ancillas), alternating checkerboard plaquettes measure four-body $X^{\\otimes 4}$ and $Z^{\\otimes 4}$ stabilizers. Any $X$ error on a data qubit flips its adjacent $Z$-plaquettes; any $Z$ error flips its adjacent $X$-stars. A chain of errors creates a pair of $-1$ syndromes at its two endpoints, which classical decoders (such as Minimum-Weight Perfect Matching) pair up to deduce the recovery.',
            ],
            equation: '\\epsilon_L \\approx 0.1 \\left( \\frac{p}{p_{\\text{th}}} \\right)^{\\frac{d+1}{2}}',
            aside: {
              label: 'Exponential Suppression',
              text: 'Once physical error p sits cleanly below threshold $p_{\\text{th}}$, every +2 increase in code distance $d$ multiplies logical reliability by $p_{\\text{th}}/p$—making trillion-gate algorithms physically achievable.',
            },
          },
          {
            heading: 'Logical Gates, Eastin–Knill & Magic States',
            paragraphs: [
              'A logical $X_L$ operator is a string of $X$ gates spanning completely from the top boundary to the bottom boundary (commuting with every stabilizer); $Z_L$ spans left-to-right. Because they intersect at an odd number of qubits, $X_L Z_L = -Z_L X_L$ faithfully reproduces a logical qubit!',
              'By the **Eastin–Knill Theorem**, no quantum error-correcting code can implement a universal gate set solely via fault-tolerant transversal gates. Surface codes execute Clifford gates via lattice surgery, and inject non-Clifford logical $T$ gates by purifying noisy ancillas in dedicated **magic-state factories**—the active frontier of modern quantum architecture research alongside high-rate qLDPC codes.',
            ],
          },
        ],
        checks: [
          {
            id: 'q18-1',
            prompt: 'In the surface code, if a single physical X (bit-flip) error occurs on an interior data qubit, which stabilizers report a -1 syndrome?',
            options: [
              'Its adjacent X-stabilizers',
              'Its adjacent Z-stabilizers',
              'All stabilizers across the lattice',
              'None; X errors are undetectable',
            ],
            answerIndex: 1,
            explanation: 'Pauli X commutes with X-stabilizers (XX = XX) but anti-commutes with Z-stabilizers (XZ = -ZX), flipping the parity of the adjacent Z-plaquettes.',
          },
          {
            id: 'q18-2',
            prompt: 'What fundamental constraint does the Eastin–Knill theorem impose on fault-tolerant architectures?',
            options: [
              'Logical error rates cannot drop below 10⁻⁶.',
              'No QEC code can implement a universal gate set purely with transversal gates.',
              'Surface codes require 3D hardware connectivity.',
              'Clifford gates require magic-state distillation.',
            ],
            answerIndex: 1,
            explanation: 'Eastin–Knill proves transversal gates always form a finite (non-universal) subgroup, motivating magic-state distillation or code-switching to realize logical T gates.',
          },
        ],
        flashcards: [
          {
            front: 'Why is an undetectable logical $X_L$ error exponentially suppressed as distance d grows?',
            back: 'An undetectable logical error must form an unbroken chain of at least (d+1)/2 physical errors spanning opposite boundaries, occurring with probability $O((p/p_{\\text{th}})^{(d+1)/2})$.',
          },
          {
            front: 'What is the role of Minimum-Weight Perfect Matching (MWPM) in a surface code?',
            back: 'It pairs observed -1 syndrome defects along shortest paths on the decoding graph to find the most probable Pauli recovery chain.',
          },
        ],
      },
    ],
  },
];
