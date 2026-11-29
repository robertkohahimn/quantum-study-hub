/**
 * Curriculum Parts I - III: Mathematical Foundations, Single Qubit, Entanglement
 */

export const TRACKS_PART_1 = [
  {
    id: 'part-1',
    numeral: 'I',
    title: 'Mathematical Foundations',
    level: 'Scratch',
    subtitle: 'Complex amplitudes, Hilbert spaces, Dirac notation, and unitary algebra from first principles.',
    chapters: [
      {
        id: 'ch-01-complex-phasors',
        number: 1,
        title: 'Complex Amplitudes & Interference',
        subtitle: 'Why quantum mechanics requires complex numbers—and how probability amplitudes cancel.',
        duration: '18 min',
        difficulty: 'Scratch',
        prerequisites: [],
        widget: 'phasor',
        labPresetId: 'superposition-interference',
        objectives: [
          'Represent complex numbers in Cartesian and polar (phasor) form.',
          'Compute probabilities from amplitudes via the squared modulus |α|².',
          'Explain constructive vs. destructive interference geometrically.',
        ],
        sections: [
          {
            heading: 'From Probabilities to Amplitudes',
            paragraphs: [
              'Classical probability theory assigns each mutually exclusive outcome a nonnegative real number $p_i \\in [0, 1]$ such that $\\sum_i p_i = 1$. Because probabilities are nonnegative, adding an alternative path to an event can never decrease its likelihood.',
              'Nature at the quantum scale follows a deeper rule. Instead of probabilities, each computational path carries a complex probability amplitude $\\alpha = a + bi = r e^{i\\phi} \\in \\mathbb{C}$. When two indistinguishable paths lead to the same outcome, their amplitudes add linearly before we compute a probability:',
            ],
            equation: 'P = |\\alpha_1 + \\alpha_2|^2 = |\\alpha_1|^2 + |\\alpha_2|^2 + 2|\\alpha_1||\\alpha_2|\\cos(\\phi_2 - \\phi_1)',
            aside: {
              label: 'Feynman’s Core Principle',
              text: 'The cross-term 2|α₁||α₂|cos(Δφ) is the entire secret of quantum speedup. Every quantum algorithm is engineered so wrong answers accumulate opposite phases and cancel out, while the right answer interferes constructively.',
            },
          },
          {
            heading: 'Euler’s Formula & The Unit Circle',
            paragraphs: [
              'Multiplying an amplitude by $e^{i\\phi} = \\cos\\phi + i\\sin\\phi$ leaves its magnitude unchanged while rotating its phase arrow counterclockwise by angle $\\phi$ in the complex plane. A shift of $\\phi = \\pi$ multiplies the amplitude by $e^{i\\pi} = -1$, reversing the arrow completely.',
              'Crucially, global phase—multiplying every amplitude in a system by the same factor $e^{i\\gamma}$—is physically unobservable because $|e^{i\\gamma}\\alpha|^2 = |\\alpha|^2$. Only relative phase $\\Delta\\phi = \\phi_2 - \\phi_1$ between branches produces observable interference.',
            ],
            equation: 'e^{i\\phi} = \\cos\\phi + i\\sin\\phi, \\qquad |e^{i\\phi}| = \\sqrt{\\cos^2\\phi + \\sin^2\\phi} = 1',
          },
        ],
        checks: [
          {
            id: 'q1-1',
            prompt: 'Two indistinguishable quantum paths to the same detector have amplitudes $\\alpha_1 = 1/2$ and $\\alpha_2 = \\frac{1}{2}e^{i\\pi}$. What is the observed detection probability P?',
            options: ['0', '1/4', '1/2', '1'],
            answerIndex: 0,
            explanation: 'Since $e^{i\\pi} = -1$, we have $\\alpha_1 + \\alpha_2 = 1/2 - 1/2 = 0$. Total destructive interference yields $P = |0|^2 = 0$, even though each path alone would have probability 1/4.',
          },
          {
            id: 'q1-2',
            prompt: 'If α = (1 + i)/2, what is the probability |α|² = α*α?',
            options: ['1/4', '1/2', '√2/2', '1'],
            answerIndex: 1,
            explanation: 'Using |a + bi|² = a² + b², we get (1/2)² + (1/2)² = 1/4 + 1/4 = 1/2.',
          },
        ],
        flashcards: [
          {
            front: 'What is the difference between global phase and relative phase?',
            back: 'Global phase multiplies the entire statevector by $e^{i\\gamma}$ and cancels out in every measurement probability $|e^{i\\gamma}\\alpha|^2 = |\\alpha|^2$. Relative phase $e^{i\\Delta\\phi}$ between distinct basis components alters interference terms and is physically measurable.',
          },
          {
            front: 'Write the complex conjugate and squared modulus of $\\alpha = r e^{i\\phi}$.',
            back: 'Conjugate: $\\alpha^* = r e^{-i\\phi}$. Squared modulus: $|\\alpha|^2 = \\alpha^*\\alpha = r^2$.',
          },
        ],
      },
      {
        id: 'ch-02-dirac-hilbert',
        number: 2,
        title: 'Hilbert Spaces & Dirac Notation',
        subtitle: 'Kets, bras, inner products, and the geometry of complex vector spaces.',
        duration: '20 min',
        difficulty: 'Scratch',
        prerequisites: ['ch-01-complex-phasors'],
        labPresetId: 'superposition-interference',
        objectives: [
          'Translate between column vectors and Dirac ket notation |ψ⟩.',
          'Compute inner products ⟨φ|ψ⟩ and verify normalization and orthogonality.',
          'Construct outer products |ψ⟩⟨φ| as linear operators.',
        ],
        sections: [
          {
            heading: 'Kets, Bras, and the Computational Basis',
            paragraphs: [
              'Paul Dirac introduced bra-ket notation to make linear algebra in complex inner-product spaces (Hilbert spaces) transparent. A column vector in $\\mathbb{C}^2$ is written as a ket $|\\psi\\rangle$. The two standard computational basis states correspond to classical bits 0 and 1:',
            ],
            equation: '|0\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}, \\qquad |1\\rangle = \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}, \\qquad |\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle = \\begin{pmatrix} \\alpha \\\\ \\beta \\end{pmatrix}',
            aside: {
              label: 'Conjugate Transpose',
              text: 'Turning a ket |ψ⟩ into a bra ⟨ψ| requires BOTH transposing from a column to a row AND taking the complex conjugate of every entry: ⟨ψ| = (|ψ⟩)†.',
            },
          },
          {
            heading: 'Inner Products, Orthogonality, and Normalization',
            paragraphs: [
              'The inner product $\\langle\\phi|\\psi\\rangle$ measures the overlap between two quantum states. For any valid physical state, its inner product with itself must equal unity—expressing conservation of total probability:',
            ],
            equation: '\\langle\\phi|\\psi\\rangle = \\sum_k \\phi_k^* \\psi_k, \\qquad \\langle\\psi|\\psi\\rangle = |\\alpha|^2 + |\\beta|^2 = 1',
            paragraphsAfter: [
              'Two states are orthogonal when $\\langle\\phi|\\psi\\rangle = 0$. Crucially, only orthogonal states can be distinguished with 100% reliability by a single quantum measurement. Notice that $|+\\rangle = \\frac{|0\\rangle + |1\\rangle}{\\sqrt{2}}$ and $|-\\rangle = \\frac{|0\\rangle - |1\\rangle}{\\sqrt{2}}$ form another valid orthonormal basis for $\\mathbb{C}^2$.',
            ],
          },
        ],
        checks: [
          {
            id: 'q2-1',
            prompt: 'Given |ψ⟩ = (1/√2)|0⟩ + (i/√2)|1⟩, what is the bra ⟨ψ|?',
            options: [
              '[1/√2, i/√2]',
              '[1/√2, -i/√2]',
              '[-1/√2, i/√2]',
              '[i/√2, 1/√2]',
            ],
            answerIndex: 1,
            explanation: 'Taking the conjugate transpose negates the imaginary part of every component, turning +i/√2 into -i/√2.',
          },
          {
            id: 'q2-2',
            prompt: 'What is the inner product ⟨+|0⟩ where |+⟩ = (|0⟩ + |1⟩)/√2?',
            options: ['0', '1/2', '1/√2', '1'],
            answerIndex: 2,
            explanation: '⟨+|0⟩ = (⟨0|0⟩ + ⟨1|0⟩)/√2 = (1 + 0)/√2 = 1/√2. Squaring this gives |⟨+|0⟩|² = 1/2, the probability of measuring |0⟩ from |+⟩.',
          },
        ],
        flashcards: [
          {
            front: 'What does ⟨φ|ψ⟩ = 0 imply physically?',
            back: 'The two states |φ⟩ and |ψ⟩ are orthogonal and can be perfectly distinguished by a projective measurement in a basis containing them.',
          },
          {
            front: 'What is the completeness relation for an orthonormal basis $\\{|e_k\\rangle\\}$?',
            back: '$\\sum_k |e_k\\rangle\\langle e_k| = I$ (the identity operator).',
          },
        ],
      },
      {
        id: 'ch-03-unitary-tensors',
        number: 3,
        title: 'Unitary Operators & Tensor Products',
        subtitle: 'Reversible evolution, Hermitian observables, and how composite quantum systems scale exponentially.',
        duration: '22 min',
        difficulty: 'Foundations',
        prerequisites: ['ch-02-dirac-hilbert'],
        labPresetId: 'bell-phi-plus',
        objectives: [
          'Verify unitarity U†U = I and explain why quantum gates preserve probability.',
          'Connect Hermitian matrices to real measurement eigenvalues.',
          'Compute tensor products |ψ⟩ ⊗ |φ⟩ for multi-qubit registers.',
        ],
        sections: [
          {
            heading: 'Why Quantum Evolution Is Unitary',
            paragraphs: [
              'Closed quantum systems evolve according to linear operators $U$ that must preserve state normalization for every input state $|\\psi\\rangle$: $\\langle U\\psi|U\\psi\\rangle = \\langle\\psi|U^\\dagger U|\\psi\\rangle = 1$. This holds universally if and only if $U$ is unitary:',
            ],
            equation: 'U^\\dagger U = U U^\\dagger = I \\quad \\Longleftrightarrow \\quad U^{-1} = U^\\dagger',
            aside: {
              label: 'Reversibility Constraint',
              text: 'Every unitary gate is strictly invertible. A classical AND gate erases information (2 bits in, 1 bit out) and therefore cannot be directly implemented as a unitary matrix without ancilla qubits.',
            },
          },
          {
            heading: 'Hermitian Observables & Spectral Decomposition',
            paragraphs: [
              'Whereas gates are unitary, physical observables (energy, spin, Pauli measurements) are represented by Hermitian operators satisfying $H^\\dagger = H$. By the spectral theorem, every Hermitian operator has strictly real eigenvalues $\\lambda_k \\in \\mathbb{R}$ and an orthonormal eigenbasis $|\\lambda_k\\rangle$:',
            ],
            equation: 'H = \\sum_k \\lambda_k |\\lambda_k\\rangle\\langle\\lambda_k|, \\qquad U(t) = e^{-iHt/\\hbar}',
          },
          {
            heading: 'Tensor Products & Exponential State Space',
            paragraphs: [
              'When two quantum systems $A$ and $B$ are considered jointly, their combined state space is the tensor product $\\mathcal{H}_A \\otimes \\mathcal{H}_B$, not the Cartesian sum. An $n$-qubit register inhabits a Hilbert space of dimension $2^n$:',
            ],
            equation: '|\\psi\\rangle \\otimes |\\phi\\rangle = \\begin{pmatrix} \\alpha_0 \\\\ \\alpha_1 \\end{pmatrix} \\otimes \\begin{pmatrix} \\beta_0 \\\\ \\beta_1 \\end{pmatrix} = \\begin{pmatrix} \\alpha_0\\beta_0 \\\\ \\alpha_0\\beta_1 \\\\ \\alpha_1\\beta_0 \\\\ \\alpha_1\\beta_1 \\end{pmatrix}',
            paragraphsAfter: [
              'At $n = 50$ qubits, specifying a general pure state requires $2^{50} \\approx 1.12 \\times 10^{15}$ complex amplitudes—roughly 18 petabytes of RAM. At $n = 300$ qubits, there are more basis amplitudes than atoms in the observable universe.',
            ],
          },
        ],
        checks: [
          {
            id: 'q3-1',
            prompt: 'Which condition guarantees that a square matrix U preserves all inner products ⟨Uφ|Uψ⟩ = ⟨φ|ψ⟩?',
            options: ['U² = I', 'U† = U', 'U†U = I', 'det(U) = 0'],
            answerIndex: 2,
            explanation: '⟨Uφ|Uψ⟩ = ⟨φ|U†U|ψ⟩ equals ⟨φ|ψ⟩ for all states precisely when U†U = I (unitarity).',
          },
          {
            id: 'q3-2',
            prompt: 'How many complex amplitudes specify an arbitrary pure state of 10 qubits?',
            options: ['20', '100', '512', '1024'],
            answerIndex: 3,
            explanation: 'An n-qubit register spans $2^n$ basis states, so 10 qubits require $2^{10} = 1024$ complex amplitudes.',
          },
        ],
        flashcards: [
          {
            front: 'How are Hermitian generators H and unitary gates U related?',
            back: 'Via matrix exponentiation U = exp(-i θ H). Since H† = H, U† = exp(+i θ H) = U⁻¹, guaranteeing unitarity.',
          },
          {
            front: 'What is the tensor product |1⟩ ⊗ |+⟩ expanded in the computational basis?',
            back: '(|10⟩ + |11⟩)/√2, i.e., column vector [0, 0, 1/√2, 1/√2]ᵀ.',
          },
        ],
      },
    ],
  },
  {
    id: 'part-2',
    numeral: 'II',
    title: 'The Single Qubit',
    level: 'Foundations',
    subtitle: 'Bloch sphere geometry, universal single-qubit rotations, and the physics of measurement.',
    chapters: [
      {
        id: 'ch-04-bloch-sphere',
        number: 4,
        title: 'Superposition & The Bloch Sphere',
        subtitle: 'Mapping every pure single-qubit state onto the surface of a unit 3D sphere.',
        duration: '20 min',
        difficulty: 'Foundations',
        prerequisites: ['ch-03-unitary-tensors'],
        widget: 'bloch',
        labPresetId: 'superposition-interference',
        objectives: [
          'Parameterize any pure qubit state using polar angle θ and azimuth φ.',
          'Locate the six cardinal eigenstates |0⟩, |1⟩, |+⟩, |−⟩, |i⟩, |−i⟩ on the Bloch sphere.',
          'Explain why orthogonal states sit antipodally (180° apart) on the sphere.',
        ],
        sections: [
          {
            heading: 'Four Real Numbers Reduced to Two Angles',
            paragraphs: [
              'An arbitrary state $|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle$ initially appears to have four real parameters (the real and imaginary parts of $\\alpha$ and $\\beta$). Normalization $|\\alpha|^2 + |\\beta|^2 = 1$ removes one degree of freedom, and discarding unobservable global phase removes a second—leaving exactly two real angles $\\theta \\in [0, \\pi]$ and $\\phi \\in [0, 2\\pi)$:',
            ],
            equation: '|\\psi\\rangle = \\cos\\!\\left(\\frac{\\theta}{2}\\right)|0\\rangle + e^{i\\phi}\\sin\\!\\left(\\frac{\\theta}{2}\\right)|1\\rangle',
            aside: {
              label: 'The Half-Angle Factor θ/2',
              text: 'Because θ is halved in Hilbert space, orthogonal states like |0⟩ (θ = 0) and |1⟩ (θ = π) sit 180° opposite each other on the Bloch sphere rather than 90° apart.',
            },
          },
          {
            heading: 'Cartesian Bloch Coordinates',
            paragraphs: [
              'The expectation values of the three Pauli operators $(X, Y, Z)$ define the exact 3D Cartesian coordinates of the Bloch vector $\\vec{r} = (x, y, z)$:',
            ],
            equation: 'x = \\sin\\theta\\cos\\phi, \\qquad y = \\sin\\theta\\sin\\phi, \\qquad z = \\cos\\theta',
            paragraphsAfter: [
              'Pure states always satisfy $\\|\\vec{r}\\| = 1$ and lie strictly on the surface of the sphere. Later, in Part III and Part V, you will see that entangled or noisy qubits move strictly inside the sphere ($\\|\\vec{r}\\| < 1$), with the center $\\vec{r} = \\vec{0}$ representing the maximally mixed state.',
            ],
          },
        ],
        checks: [
          {
            id: 'q4-1',
            prompt: 'Where does the state |−i⟩ = (|0⟩ - i|1⟩)/√2 lie on the Bloch sphere?',
            options: ['+X axis', '-X axis', '+Y axis', '-Y axis'],
            answerIndex: 3,
            explanation: 'Comparing with $\\cos(\\theta/2)|0\\rangle + e^{i\\phi}\\sin(\\theta/2)|1\\rangle$ gives $\\theta = \\pi/2$ and $e^{i\\phi} = -i$ ($\\phi = 3\\pi/2$), so (x, y, z) = (0, -1, 0), the -Y pole.',
          },
          {
            id: 'q4-2',
            prompt: 'What is the angle between |0⟩ and |+⟩ on the Bloch sphere?',
            options: ['45°', '90°', '135°', '180°'],
            answerIndex: 1,
            explanation: '|0⟩ is at the North Pole (+Z, θ=0) and |+⟩ is on the equator (+X, θ=π/2), which are 90° apart on the Bloch sphere (and 45° apart in Hilbert space).',
          },
        ],
        flashcards: [
          {
            front: 'Write the Bloch parameterization of an arbitrary pure single-qubit state.',
            back: '$|\\psi\\rangle = \\cos(\\theta/2)|0\\rangle + e^{i\\phi}\\sin(\\theta/2)|1\\rangle$ with $\\theta \\in [0, \\pi]$ and $\\phi \\in [0, 2\\pi)$.',
          },
          {
            front: 'What does a Bloch vector of length r < 1 signify?',
            back: 'A mixed state—either due to decoherence with an environment or entanglement with other qubits.',
          },
        ],
      },
      {
        id: 'ch-05-single-gates',
        number: 5,
        title: 'Single-Qubit Gates & Pauli Rotations',
        subtitle: 'The Pauli group, Clifford vs. non-Clifford gates, and Euler ZYZ decomposition.',
        duration: '24 min',
        difficulty: 'Foundations',
        prerequisites: ['ch-04-bloch-sphere'],
        labPresetId: 'superposition-interference',
        objectives: [
          'Interpret X, Y, Z, H, S, and T gates as rigid rotations of the Bloch sphere.',
          'Apply the ZYZ Euler decomposition to synthesize arbitrary SU(2) unitaries.',
          'Distinguish efficiently simulable Clifford gates from universal non-Clifford gates like T.',
        ],
        sections: [
          {
            heading: 'Continuous Rotations on SU(2)',
            paragraphs: [
              'Every single-qubit unitary gate (up to global phase) corresponds to a 3D rotation of the Bloch sphere around some unit axis $\\hat{n}$ by angle $\\theta$. The canonical axis rotations are generated by exponentiating the Pauli matrices:',
            ],
            equation: 'R_x(\\theta) = e^{-i\\frac{\\theta}{2}X}, \\qquad R_y(\\theta) = e^{-i\\frac{\\theta}{2}Y}, \\qquad R_z(\\theta) = e^{-i\\frac{\\theta}{2}Z}',
            aside: {
              label: 'Hardware Compilation',
              text: 'Real superconducting processors implement arbitrary Z-rotations virtually in software with zero error by shifting microwave frame phases, leaving only fixed √X pulses on hardware.',
            },
          },
          {
            heading: 'Universal Decomposition & The T Gate',
            paragraphs: [
              'By Euler’s theorem for $SU(2)$, any single-qubit unitary $U$ can be factored exactly into three axis rotations plus a global phase:',
            ],
            equation: 'U = e^{i\\alpha} R_z(\\beta)\\, R_y(\\gamma)\\, R_z(\\delta)',
            paragraphsAfter: [
              'For fault-tolerant computing, we cannot execute arbitrary continuous angles natively. Instead, we approximate any rotation to accuracy $\\epsilon$ using a discrete gate set. The Clifford group $\\{H, S, \\text{CNOT}\\}$ alone is NOT universal (and by the Gottesman–Knill theorem can be simulated efficiently on a classical laptop). Adding a single non-Clifford gate—the $T = R_z(\\pi/4)$ gate—unlocks full quantum universality via the Solovay–Kitaev theorem in $O(\\log^c(1/\\epsilon))$ gate depth.',
            ],
          },
        ],
        checks: [
          {
            id: 'q5-1',
            prompt: 'Which gate sequence is algebraically identical to Pauli-X?',
            options: ['H · Y · H', 'H · Z · H', 'S · Z · S', 'T · H · T'],
            answerIndex: 1,
            explanation: 'Hadamard swaps the X and Z axes on the Bloch sphere, so conjugating Z by H gives HZH = X (and symmetrically HXH = Z).',
          },
          {
            id: 'q5-2',
            prompt: 'Why is the T gate (π/4 Z-rotation) essential alongside {H, S, CNOT}?',
            options: [
              'It is the only gate that creates entanglement.',
              'Clifford circuits alone are classically efficiently simulable; T makes the gate set universal.',
              'T is required to normalize statevectors.',
              'Hadamard cannot be applied without T.',
            ],
            answerIndex: 1,
            explanation: 'By the Gottesman–Knill theorem, Clifford circuits ({H, S, CNOT}) can be simulated in polynomial time classically. Adding the non-Clifford T gate achieves dense coverage of SU(2).',
          },
        ],
        flashcards: [
          {
            front: 'What is the Hadamard conjugation identity for Pauli-X and Pauli-Z?',
            back: 'H X H = Z and H Z H = X (while H Y H = -Y).',
          },
          {
            front: 'How many T gates equal one S gate, and how many S gates equal one Z gate?',
            back: 'T² = S, S² = Z, and therefore T⁴ = Z and T⁸ = I.',
          },
        ],
      },
      {
        id: 'ch-06-measurement',
        number: 6,
        title: 'Measurement, Born’s Rule & Collapse',
        subtitle: 'Projective measurements in arbitrary bases, statistical shot noise, and the no-cloning theorem.',
        duration: '20 min',
        difficulty: 'Foundations',
        prerequisites: ['ch-05-single-gates'],
        widget: 'measurement',
        labPresetId: 'superposition-interference',
        objectives: [
          'Calculate outcome probabilities and post-measurement states using projection operators.',
          'Measure a qubit in the X or Y basis by applying basis-change unitaries before Z-readout.',
          'Prove the No-Cloning Theorem from linearity of unitary evolution.',
        ],
        sections: [
          {
            heading: 'Projective Measurements & Basis Rotation',
            paragraphs: [
              'A projective measurement is defined by a set of orthogonal projectors $\\{P_m\\}$ satisfying $\\sum_m P_m = I$ and $P_m P_n = \\delta_{mn} P_m$. Measuring state $|\\psi\\rangle$ yields outcome $m$ with probability $p(m)$ and collapses the state to the normalized projection:',
            ],
            equation: 'p(m) = \\langle\\psi|P_m|\\psi\\rangle, \\qquad |\\psi\\rangle \\longmapsto \\frac{P_m|\\psi\\rangle}{\\sqrt{p(m)}}',
            aside: {
              label: 'Finite Shot Noise',
              text: 'A single quantum measurement returns only 1 classical bit (0 or 1), never the continuous amplitude α. Estimating p(0) to precision ε requires O(1/ε²) independent repetitions ("shots").',
            },
          },
          {
            heading: 'The No-Cloning Theorem',
            paragraphs: [
              'Could we bypass measurement collapse by making 1,000 copies of an unknown state $|\\psi\\rangle$ first? Linearity forbids it. Suppose a unitary $U$ cloned arbitrary states: $U|\\psi\\rangle|0\\rangle = |\\psi\\rangle|\\psi\\rangle$ and $U|\\phi\\rangle|0\\rangle = |\\phi\\rangle|\\phi\\rangle$. Taking the inner product of both sides yields:',
            ],
            equation: '\\langle\\phi|\\psi\\rangle = (\\langle\\phi|\\psi\\rangle)^2 \\implies \\langle\\phi|\\psi\\rangle \\in \\{0, 1\\}',
            paragraphsAfter: [
              'Thus a cloning machine can copy at most mutually orthogonal (classical) basis states—never arbitrary superpositions. This single two-line proof underpins both quantum cryptography (BB84) and the design of quantum error correction.',
            ],
          },
        ],
        checks: [
          {
            id: 'q6-1',
            prompt: 'To measure a qubit in the X basis {|+⟩, |−⟩} on hardware that only reads out in the Z basis, what gate should you apply immediately before measurement?',
            options: ['Pauli-X', 'Hadamard (H)', 'Phase (S)', 'T gate'],
            answerIndex: 1,
            explanation: 'Since H|+⟩ = |0⟩ and H|−⟩ = |1⟩, applying H rotates the X eigenstates into the computational Z basis.',
          },
          {
            id: 'q6-2',
            prompt: 'Suppose you measure |ψ⟩ = (√3/2)|0⟩ + (1/2)|1⟩ in the Z basis and obtain outcome 1. What is the state immediately afterward?',
            options: ['(√3/2)|0⟩ + (1/2)|1⟩', '|0⟩', '|1⟩', '|+⟩'],
            answerIndex: 2,
            explanation: 'Projective measurement collapses the state onto the eigenstate corresponding to the observed outcome, so the post-measurement state is strictly |1⟩.',
          },
        ],
        flashcards: [
          {
            front: 'How do you measure a qubit in the Y basis using only Z-basis readout?',
            back: 'Apply S† followed by H before Z-measurement (since H S† |i⟩ = |0⟩ and H S† |-i⟩ = |1⟩).',
          },
          {
            front: 'State the two-line inner product proof of the No-Cloning Theorem.',
            back: 'Unitarity preserves inner products, so cloning requires ⟨φ|ψ⟩ = ⟨φ|ψ⟩², which holds only if ⟨φ|ψ⟩ = 0 (orthogonal) or 1 (identical).',
          },
        ],
      },
    ],
  },
  {
    id: 'part-3',
    numeral: 'III',
    title: 'Entanglement & Protocols',
    level: 'Core',
    subtitle: 'Non-separable states, Bell nonlocality, superdense coding, and quantum teleportation.',
    chapters: [
      {
        id: 'ch-07-entanglement-bell',
        number: 7,
        title: 'Entanglement & The Bell Basis',
        subtitle: 'When the whole has a definite pure state yet neither part possesses a pure state of its own.',
        duration: '22 min',
        difficulty: 'Core',
        prerequisites: ['ch-06-measurement'],
        labPresetId: 'bell-phi-plus',
        objectives: [
          'Distinguish separable product states from entangled states mathematically.',
          'Construct all four maximally entangled Bell states using H and CNOT.',
          'Compute reduced density matrices via partial trace and observe zero-length Bloch vectors.',
        ],
        sections: [
          {
            heading: 'Non-Separability & The Four Bell States',
            paragraphs: [
              'A bipartite pure state $|\\Psi\\rangle_{AB}$ is separable if it can be written as a single tensor product $|\\psi\\rangle_A \\otimes |\\phi\\rangle_B$. If no such factorization exists, the state is entangled. Applying $H$ to qubit 0 followed by $\\text{CNOT}_{0\\to 1}$ transforms the four computational basis states into the orthonormal Bell basis:',
            ],
            equation: '|\\Phi^\\pm\\rangle = \\frac{|00\\rangle \\pm |11\\rangle}{\\sqrt{2}}, \\qquad |\\Psi^\\pm\\rangle = \\frac{|01\\rangle \\pm |10\\rangle}{\\sqrt{2}}',
            aside: {
              label: 'Test It in Quantum Lab',
              text: 'Open the Bell State |Φ⁺⟩ preset in the Lab. Both individual Bloch spheres shrink to radius r = 0 (purity 0.5, entropy 1.0 bit)—even though the joint 2-qubit state is 100% pure!',
            },
          },
          {
            heading: 'Partial Trace & Entanglement Entropy',
            paragraphs: [
              'To describe measurements performed solely on Alice’s qubit $A$, we trace out Bob’s subsystem $B$: $\\rho_A = \\mathrm{Tr}_B(|\\Phi^+\\rangle\\langle\\Phi^+|) = \\frac{1}{2}I$. Alice observes a completely uniform 50/50 coin flip in EVERY basis ($X, Y, Z$), yet her outcome is 100% correlated with Bob’s.',
              'The von Neumann entropy $S(\\rho_A) = -\\mathrm{Tr}(\\rho_A \\log_2 \\rho_A)$ quantifies bipartite pure-state entanglement: $S = 0$ for product states and $S = 1$ ebit for maximally entangled Bell pairs.',
            ],
            equation: '\\rho_A = \\mathrm{Tr}_B\\!\\left(|\\Phi^+\\rangle\\langle\\Phi^+|\\right) = \\frac{1}{2}|0\\rangle\\langle 0| + \\frac{1}{2}|1\\rangle\\langle 1| = \\frac{I}{2}',
          },
        ],
        checks: [
          {
            id: 'q7-1',
            prompt: 'Is the 2-qubit state (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2 entangled?',
            options: [
              'Yes, because all four basis states have nonzero amplitude.',
              'No, it factors cleanly as |+⟩ ⊗ |+⟩.',
              'Yes, its entanglement entropy is 1 ebit.',
              'Only if measured in the X basis.',
            ],
            answerIndex: 1,
            explanation: 'Superposition across many basis states does NOT imply entanglement: (|0⟩+|1⟩)/√2 ⊗ (|0⟩+|1⟩)/√2 = (|00⟩+|01⟩+|10⟩+|11⟩)/2 is completely separable.',
          },
          {
            id: 'q7-2',
            prompt: 'For a maximally entangled Bell state |Φ⁺⟩, what is the purity $\\mathrm{Tr}(\\rho_A^2)$ of a single qubit’s reduced density matrix?',
            options: ['0', '1/2', '1/√2', '1'],
            answerIndex: 1,
            explanation: 'Since $\\rho_A = I/2$, we have $\\rho_A^2 = I/4$, and $\\mathrm{Tr}(I/4) = 1/4 + 1/4 = 1/2$ (minimum possible purity for a 2-level system).',
          },
        ],
        flashcards: [
          {
            front: 'What is the algebraic test for whether α|00⟩ + β|01⟩ + γ|10⟩ + δ|11⟩ is separable?',
            back: 'It is separable if and only if the determinant αδ - βγ = 0.',
          },
          {
            front: 'What circuit prepares |Ψ⁻⟩ = (|01⟩ - |10⟩)/√2 from |00⟩?',
            back: 'Apply X to both qubits (or X to q1, X to q0) to get |11⟩, then H on q0 followed by CNOT(0→1). Wait: H on q0 turns |11⟩ into |−⟩|1⟩ = (|01⟩ - |11⟩)/√2, then CNOT turns it into (|01⟩ - |10⟩)/√2 = |Ψ⁻⟩!',
          },
        ],
      },
      {
        id: 'ch-08-bell-chsh',
        number: 8,
        title: 'Bell’s Inequality & CHSH Nonlocality',
        subtitle: 'How quantum correlations experimentally refute local hidden-variable theories.',
        duration: '22 min',
        difficulty: 'Core',
        prerequisites: ['ch-07-entanglement-bell'],
        widget: 'chsh',
        labPresetId: 'bell-phi-plus',
        objectives: [
          'Derive the classical local hidden-variable CHSH bound |S| ≤ 2.',
          'Compute quantum spin correlations E(a, b) = -cos(2(a - b)) on a singlet pair.',
          'Achieve Tsirelson’s quantum bound S = 2√2 ≈ 2.828 using optimal analyzer angles.',
        ],
        sections: [
          {
            heading: 'The CHSH Game & Classical Limit',
            paragraphs: [
              'Einstein, Podolsky, and Rosen (1935) argued that entanglement implied pre-existing local hidden variables $\\lambda$ carrying predetermined outcomes. In 1964 John Bell—and later Clauser, Horne, Shimony, and Holt (1969)—turned that philosophical debate into a quantitative laboratory inequality.',
              'Alice chooses between two analyzer settings $a, a\'$ (yielding $A, A\' \\in \\{-1, +1\\}$), and Bob independently chooses $b, b\'$ (yielding $B, B\' \\in \\{-1, +1\\}$). For ANY local deterministic assignment, either $(B + B\') = \\pm 2$ and $(B - B\') = 0$, or vice versa—forcing:',
            ],
            equation: 'S_{\\text{classical}} = \\left| E(a, b) - E(a, b\') + E(a\', b) + E(a\', b\') \\right| \\le 2',
            aside: {
              label: '2022 Nobel Prize in Physics',
              text: 'Alain Aspect, John Clauser, and Anton Zeilinger won the 2022 Nobel Prize for loophole-free experimental violations of Bell inequalities—establishing nonlocality as a physical resource.',
            },
          },
          {
            heading: 'Violating the Bound to 2√2',
            paragraphs: [
              'When Alice and Bob share the singlet state $|\\Psi^-\\rangle$ and measure polarization along angles $a$ and $b$, quantum mechanics predicts the correlation $E(a, b) = -\\cos(2(a - b))$. Choosing $a = 0^\\circ, a\' = 45^\\circ, b = 22.5^\\circ, b\' = 67.5^\\circ$ yields:',
            ],
            equation: 'S_{\\text{quantum}} = 2\\sqrt{2} \\approx 2.8284 > 2',
            paragraphsAfter: [
              'Remarkably, $2\\sqrt{2}$ is not just an example—by Tsirelson’s theorem, it is the strict mathematical ceiling allowed by quantum mechanics, even though non-signaling boxes could mathematically reach 4. Crucially, Bell correlations still prohibit faster-than-light communication (the No-Signaling Theorem).',
            ],
          },
        ],
        checks: [
          {
            id: 'q8-1',
            prompt: 'What is the maximum CHSH value S achievable by quantum mechanics (Tsirelson’s bound)?',
            options: ['2', '2√2 ≈ 2.828', '3', '4'],
            answerIndex: 1,
            explanation: 'Classical local hidden variables saturate at S ≤ 2; quantum mechanics reaches Tsirelson’s bound S = 2√2 ≈ 2.828.',
          },
          {
            id: 'q8-2',
            prompt: 'Does violating the CHSH inequality allow Alice to transmit a faster-than-light message to Bob?',
            options: [
              'Yes, by changing her measurement angle rapidly.',
              'No; Bob’s local marginal statistics remain 50/50 independent of Alice’s choice.',
              'Yes, if they share a GHZ state instead.',
              'Only when S > 2.5.',
            ],
            answerIndex: 1,
            explanation: 'Bob’s reduced density matrix $\\rho_B = I/2$ is completely unaffected by any local unitary or measurement Alice performs; correlations only appear when they compare records classically.',
          },
        ],
        flashcards: [
          {
            front: 'What is the classical CHSH bound vs. Tsirelson’s quantum bound?',
            back: 'Classical LHV bound: |S| ≤ 2. Quantum Tsirelson bound: |S| ≤ 2√2 ≈ 2.828.',
          },
          {
            front: 'Why can’t entanglement be used for superluminal signaling?',
            back: 'Local operations on subsystem A leave the reduced density matrix $\\rho_B = \\mathrm{Tr}_A(\\rho_{AB})$ strictly invariant (No-Signaling Theorem).',
          },
        ],
      },
      {
        id: 'ch-09-teleportation-superdense',
        number: 9,
        title: 'Superdense Coding & Teleportation',
        subtitle: 'Trading ebits, qubits, and classical bits—the fundamental resource calculus of quantum information.',
        duration: '24 min',
        difficulty: 'Core',
        prerequisites: ['ch-08-bell-chsh'],
        labPresetId: 'teleportation-deferred',
        objectives: [
          'Transmit 2 classical bits using 1 qubit and 1 shared ebit (Superdense Coding).',
          'Derive the exact algebra of Quantum Teleportation and its Pauli recovery corrections.',
          'Verify how the No-Cloning and No-Signaling theorems remain intact during teleportation.',
        ],
        sections: [
          {
            heading: 'Superdense Coding: 1 Qubit + 1 Ebit → 2 Classical Bits',
            paragraphs: [
              'Holevo’s bound proves that a single unentangled qubit can reliably carry at most 1 classical bit of information. Yet if Alice and Bob pre-share a Bell pair $|\\Phi^+\\rangle$, Alice can apply one of four local Pauli operations $\\{I, X, Z, ZX\\}$ to her half alone—transforming the global state into any of the four orthogonal Bell states—and send her single qubit to Bob.',
              'Bob applies $\\text{CNOT}_{0\\to 1}$ followed by $H_0$, mapping the four Bell states back onto $|00\\rangle, |01\\rangle, |10\\rangle, |11\\rangle$, extracting two classical bits with 100% certainty.',
            ],
            equation: '1\\text{ ebit} + 1\\text{ qubit} \\;\\succeq\\; 2\\text{ cbits}',
          },
          {
            heading: 'Quantum Teleportation: 1 Ebit + 2 Classical Bits → 1 Qubit',
            paragraphs: [
              'Teleportation is the exact dual protocol. Alice holds an unknown state $|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle$ and half of a Bell pair $|\\Phi^+\\rangle_{12}$. Rewriting the joint 3-qubit state in Alice’s Bell basis reveals a striking identity:',
            ],
            equation: '|\\psi\\rangle_0 |\\Phi^+\\rangle_{12} = \\frac{1}{2}\\Big[|\\Phi^+\\rangle(\\alpha|0\\rangle+\\beta|1\\rangle) + |\\Phi^-\\rangle(\\alpha|0\\rangle-\\beta|1\\rangle) + |\\Psi^+\\rangle(\\alpha|1\\rangle+\\beta|0\\rangle) + |\\Psi^-\\rangle(\\alpha|1\\rangle-\\beta|0\\rangle)\\Big]',
            aside: {
              label: 'Principle of Deferred Measurement',
              text: 'In the Quantum Lab preset, we replace classical feed-forward with coherent CX and CZ gates—mathematically producing the identical state on Bob’s qubit q2!',
            },
            paragraphsAfter: [
              'When Alice performs a Bell-basis measurement obtaining classical bits $(m_0, m_1)$, her original copy of $|\\psi\\rangle$ is destroyed (respecting No-Cloning). She sends $(m_0, m_1)$ over a classical channel (respecting Relativity), and Bob applies $Z^{m_0} X^{m_1}$ to recover $|\\psi\\rangle$ exactly—even without ever learning $\\alpha$ or $\\beta$.',
            ],
          },
        ],
        checks: [
          {
            id: 'q9-1',
            prompt: 'In Quantum Teleportation, if Alice obtains Bell measurement outcome |10⟩ (corresponding to |Φ⁻⟩), which recovery gate must Bob apply?',
            options: ['Identity (I)', 'Pauli-X', 'Pauli-Z', 'Both X and Z'],
            answerIndex: 2,
            explanation: 'Outcome |10⟩ leaves Bob’s qubit in α|0⟩ - β|1⟩ = Z|ψ⟩. Since Z² = I, Bob applies Z to recover |ψ⟩.',
          },
          {
            id: 'q9-2',
            prompt: 'Why doesn’t Quantum Teleportation violate the No-Cloning Theorem?',
            options: [
              'It only works for |0⟩ and |1⟩.',
              'Alice’s Bell measurement destroys the original state on her qubit.',
              'Bob’s recovered state is only an approximation.',
              'The Bell pair acts as a classical backup.',
            ],
            answerIndex: 1,
            explanation: 'Alice’s original qubit collapses into an uninformative maximally mixed/Bell outcome; the quantum state moves from Alice to Bob rather than being duplicated.',
          },
        ],
        flashcards: [
          {
            front: 'Write the resource inequality for both Superdense Coding and Quantum Teleportation.',
            back: 'Superdense Coding: 1 ebit + 1 qubit → 2 cbits. Teleportation: 1 ebit + 2 cbits → 1 qubit.',
          },
          {
            front: 'What is Bob’s general Pauli recovery formula given Alice’s measurement bits (m₀, m₁)?',
            back: 'Bob applies $Z^{m_0} X^{m_1}$ (i.e., apply $X$ first if $m_1 = 1$, then $Z$ if $m_0 = 1$).',
          },
        ],
      },
    ],
  },
];
