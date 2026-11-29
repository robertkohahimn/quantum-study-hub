/**
 * Knowledge Bridges, Symbol Decoders, Worked Numerical Examples & Misconception Busters
 * Quantum Computing Volume — Chapters 1 to 9 (Foundations, Single Qubit, Entanglement)
 * Written specifically for learners with a standard university STEM/CS background.
 */

export const QUANTUM_BRIDGES_PART_1 = {
  'ch-01-complex-phasors': {
    prereqAnchor: 'High-school trigonometry, 2D vectors & basic probability',
    bridge: {
      fromWhatYouKnow:
        'In standard university probability, outcomes have positive weights between 0 and 1 that always add up. In physics and signal processing, waves (sound, Wi-Fi, AC electricity) have both an **amplitude** (height) and a **phase** (timing/angle)—so two waves can either boost each other or cancel out to dead silence.',
      mentalModel:
        'Picture every possible path a quantum particle can take as carrying a tiny 2D clock hand (an arrow in the complex plane) instead of a plain percentage. To find out how likely an outcome is, you first place all arrows leading to that outcome tip-to-tail, and ONLY at the very end do you square the length of the combined arrow.',
      whyNow:
        'This single change—replacing nonnegative probabilities with cancelable 2D arrows—is the entire reason quantum computers can beat classical computers. Every quantum algorithm is an interference choreography.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'If you roll two ways to win in classical probability, your chance of winning can only go UP ($p_1 + p_2$). Quantum mechanics breaks that rule: you add complex numbers FIRST, and square the length SECOND. Because complex numbers can point in opposite directions, two valid paths can sum to zero!',
        symbols: [
          { sym: '\\alpha = a + bi', reads: '“alpha equals a plus b-i”', meaning: 'A complex probability amplitude: a 2D arrow with horizontal part $a$ and vertical part $b$, where $i = \\sqrt{-1}$.' },
          { sym: '|\\alpha|^2', reads: '“modulus squared of alpha”', meaning: 'The squared length $a^2 + b^2$ of the arrow—this converts an amplitude into an actual observable probability between $0$ and $1$.' },
          { sym: '\\phi_2 - \\phi_1', reads: '“delta phi (relative phase)”', meaning: 'The angle between the two arrows. $0°$ means they point together (boost); $180°$ ($\\pi$ rad) means they point opposite (cancel).' },
        ],
      },
      {
        plainEnglish:
          'You already know polar coordinates $(r, \\phi)$ from calculus. Euler’s formula $e^{i\\phi} = \\cos\\phi + i\\sin\\phi$ is just a compact way of writing “a unit arrow pointing at angle $\\phi$”. Multiplying by $e^{i\\phi}$ simply rotates an arrow without stretching or shrinking it.',
        symbols: [
          { sym: 'e^{i\\phi}', reads: '“e to the i phi”', meaning: 'A point on the unit circle at angle $\\phi$ (in radians). Special landmarks: $e^{i0}=1$, $e^{i\\pi/2}=i$, $e^{i\\pi}=-1$.' },
          { sym: 'e^{i\\gamma}', reads: '“global phase factor”', meaning: 'Spinning EVERY arrow in the system by the same angle $\\gamma$. Since lengths and angles between arrows don’t change, nature ignores it.' },
        ],
      },
    ],
    workedExample: {
      title: 'Two Paths to a Detector — Classical vs. Quantum Math',
      setup:
        'Suppose a photon can reach a detector via Path A or Path B. Path A alone would give probability $25\\%$, and Path B alone would also give $25\\%$. So each arrow has length $r = \\sqrt{0.25} = 0.5$. Let’s compare what happens when Path B is delayed by half a wavelength (phase $\\pi$).',
      steps: [
        {
          label: 'Step 1 — Write each path as a complex arrow',
          detail: 'Path A points right: $\\alpha_1 = 0.5\\,e^{i\\cdot 0} = +0.5$. Path B is rotated by $\\pi$ ($180°$), so $\\alpha_2 = 0.5\\,e^{i\\pi} = -0.5$.',
        },
        {
          label: 'Step 2 — Add the arrows BEFORE squaring',
          detail: 'Total amplitude is $\\alpha_{\\text{total}} = \\alpha_1 + \\alpha_2 = 0.5 + (-0.5) = 0$.',
        },
        {
          label: 'Step 3 — Square the length to get probability',
          detail: 'Probability is $P = |\\alpha_{\\text{total}}|^2 = |0|^2 = 0\\%$. Wait—what if Path B were only rotated by $90°$ ($\\pi/2$)? Then $\\alpha_2 = 0.5i$, so $\\alpha_{\\text{total}} = 0.5 + 0.5i$ and $P = 0.5^2 + 0.5^2 = 0.50$ ($50\\%$, matching classical addition!).',
        },
      ],
      takeaway:
        'Opening a second path can raise probability to $100\\%$ ($|0.5+0.5|^2 = 1$), leave it at $50\\%$, or crush it to $0\\%$—all depending purely on the relative angle $\\Delta\\phi$.',
    },
    misconception: {
      myth: '“Complex numbers are just a mathematical trick; probabilities could have been negative real numbers instead.”',
      reality:
        'Negative reals alone CAN create cancellation, which is why simple toys use $+1/-1$. However, to allow smooth, continuous rotations between states (and for multi-qubit composite systems to compose consistently), experiments prove quantum mechanics genuinely needs full 2D complex phases $e^{i\\phi}$.',
    },
  },

  'ch-02-dirac-hilbert': {
    prereqAnchor: 'Intro Linear Algebra (column vectors, dot products, orthogonal axes)',
    bridge: {
      fromWhatYouKnow:
        'If you took first-year linear algebra, you already know 95% of this chapter! A **Hilbert space** for finite qubits is literally just $\\mathbb{C}^n$—ordinary column vectors with complex numbers instead of real numbers. Dirac notation is just a slick, physics-friendly syntax for column vectors, row vectors, and dot products.',
      mentalModel:
        'Think of $|\\psi\\rangle$ as a named column vector (`np.array([[alpha], [beta]])`), and $\\langle\\phi|$ as its conjugate-transposed row vector (`phi.conj().T`). When they kiss in the middle, $\\langle\\phi|\\psi\\rangle$ is just a single number (dot product = similarity score). When they face away, $|\\psi\\rangle\\langle\\phi|$ is a matrix (outer product).',
      whyNow:
        'Writing out $16$-entry column vectors for 4 qubits becomes unreadable fast. Dirac notation lets you write a 50-qubit state in half a line and read off probabilities at a glance.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Don’t let the angle brackets intimidate you! Think of the vertical bar and arrow $|\\text{label}\\rangle$ as a fancy variable name for a column vector. We label the standard vertical axis $\\binom{1}{0}$ as $|0\\rangle$ and the horizontal axis $\\binom{0}{1}$ as $|1\\rangle$. Any single-qubit state is just a weighted combination of those two axes.',
        symbols: [
          { sym: '|\\psi\\rangle', reads: '“ket psi”', meaning: 'A column vector of complex amplitudes. For 1 qubit, a $2\\times 1$ column $[\\alpha, \\beta]^T$.' },
          { sym: '\\langle\\psi|', reads: '“bra psi”', meaning: 'The row vector obtained by transposing $|\\psi\\rangle$ AND flipping every $+i$ to $-i$: $[\\alpha^*, \\beta^*]$.' },
          { sym: '(\\cdot)^\\dagger', reads: '“dagger” (Hermitian conjugate)', meaning: 'Take the transpose AND complex conjugate every entry. In NumPy: `A.conj().T`.' },
        ],
      },
      {
        plainEnglish:
          'In ordinary 2D geometry, the dot product $\\vec{u}\\cdot\\vec{v}$ tells you how much two arrows line up, and $\\vec{v}\\cdot\\vec{v} = \\|\\vec{v}\\|^2$ gives the squared length. The bra-ket inner product $\\langle\\phi|\\psi\\rangle$ is the EXACT complex version of the dot product—we conjugate the first vector so that a vector’s squared length $|\\alpha|^2 + |\\beta|^2$ is always a positive real number!',
        symbols: [
          { sym: '\\langle\\phi|\\psi\\rangle', reads: '“bra-phi ket-psi” (bracket!)', meaning: 'Complex dot product $\\phi_0^*\\psi_0 + \\phi_1^*\\psi_1$. Its squared magnitude $|\\langle\\phi|\\psi\\rangle|^2$ is the probability that state $|\\psi\\rangle$ passes a test for being $|\\phi\\rangle$.' },
          { sym: '|+\\rangle, |-\\rangle', reads: '“ket plus, ket minus”', meaning: 'The $45°$ rotated axes: $\\frac{1}{\\sqrt{2}}(|0\\rangle \\pm |1\\rangle)$. Just like rotating your $x,y$ graph paper by $45°$, they are still perpendicular!' },
        ],
      },
    ],
    workedExample: {
      title: 'Computing a Bra, Normalization & Overlap by Hand',
      setup:
        'Let $|\\psi\\rangle = \\frac{3}{5}|0\\rangle + \\frac{4i}{5}|1\\rangle = \\begin{pmatrix} 3/5 \\\\ 4i/5 \\end{pmatrix}$. Let’s check that it is a valid qubit state and find its probability of being measured in the $|+\\rangle$ state.',
      steps: [
        {
          label: 'Step 1 — Form the bra ⟨ψ| (transpose + conjugate)',
          detail: 'Flip the column to a row and change $+i$ to $-i$: $\\langle\\psi| = \\begin{pmatrix} 3/5 & -4i/5 \\end{pmatrix}$.',
        },
        {
          label: 'Step 2 — Check normalization ⟨ψ|ψ⟩ = 1',
          detail: 'Multiply row by column: $(3/5)(3/5) + (-4i/5)(4i/5) = 9/25 - 16i^2/25 = 9/25 + 16/25 = 25/25 = 1$. Valid! (Notice why the conjugate was essential—without flipping $+i$ to $-i$, you’d get $9/25 - 16/25 = -7/25$, a nonsense negative length!)',
        },
        {
          label: 'Step 3 — Compute overlap with |+⟩ = [1/√2, 1/√2]ᵀ',
          detail: '$\\langle +|\\psi\\rangle = \\frac{1}{\\sqrt{2}}(\\frac{3}{5}) + \\frac{1}{\\sqrt{2}}(\\frac{4i}{5}) = \\frac{3 + 4i}{5\\sqrt{2}}$. Squaring its modulus: $P(+) = \\frac{3^2 + 4^2}{25 \\times 2} = \\frac{25}{50} = 50\\%$.',
        },
      ],
      takeaway:
        'Every bra-ket calculation is literally row-times-column matrix multiplication—nothing more mysterious than NumPy `np.vdot(phi, psi)`.',
    },
    misconception: {
      myth: '“$|0\\rangle$ is the zero vector $\\binom{0}{0}$.”',
      reality:
        'NO! The label inside $|\\cdot\\rangle$ is just a *name*, like a dictionary key. $|0\\rangle = \\binom{1}{0}$ has length $1$ (it means “definitely bit 0”). The actual zero vector is written plain $0$ with no ket brackets.',
    },
  },

  'ch-03-unitary-tensors': {
    prereqAnchor: 'Matrix multiplication, eigenvalues/eigenvectors & Kronecker products',
    bridge: {
      fromWhatYouKnow:
        'In linear algebra, a **rotation matrix** $R$ satisfies $R^T R = I$ because rotating a vector never stretches or shrinks its length. A **symmetric matrix** $A^T = A$ always has real eigenvalues and perpendicular eigenvectors. In quantum computing, we just upgrade transpose $^T$ to conjugate-transpose $^\\dagger$: rotation matrices become **unitary matrices** (gates), and symmetric matrices become **Hermitian matrices** (measurable quantities).',
      mentalModel:
        'A quantum gate is a rigid, reversible rotation of your state vector in complex space. And when you put two qubits side by side, their combined state doesn’t just glue two lists of length 2 into length 4 by addition—it takes EVERY pair of combinations (`00, 01, 10, 11`), which is the tensor product $\\otimes$.',
      whyNow:
        'Understanding unitarity tells you what operations nature allows as gates; understanding tensor products explains why 50 qubits already outgrow the RAM of every supercomputer on Earth.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Because total probability $|\\alpha|^2 + |\\beta|^2$ must ALWAYS stay equal to $100\\%$ after a gate runs, every quantum gate matrix $U$ must preserve vector lengths. The exact mathematical condition for preserving complex vector lengths is $U^\\dagger U = I$—meaning you can ALWAYS undo any quantum gate by running its conjugate transpose $U^\\dagger$!',
        symbols: [
          { sym: 'U^\\dagger U = I', reads: '“U-dagger times U equals the Identity”', meaning: 'Every column of $U$ has length 1 and is perpendicular to every other column. Undoing $U$ is effortless: $U^{-1} = U^\\dagger$.' },
          { sym: 'I', reads: '“the identity matrix”', meaning: 'The do-nothing matrix with $1$s on the diagonal and $0$s everywhere else.' },
        ],
      },
      {
        plainEnglish:
          'Why do physicists care about **Hermitian** matrices ($H^\\dagger = H$)? Two reasons: first, any real-world measurement (like energy or spin) must output a REAL number, and Hermitian matrices are guaranteed to have real eigenvalues. Second, turning on a physical Hamiltonian $H$ for time $t$ smoothly generates a unitary gate $U(t) = e^{-iHt/\\hbar}$—just like turning a steering wheel at angular rate $\\omega$ for time $t$ rotates your car by angle $\\omega t$.',
        symbols: [
          { sym: 'H = \\sum_k \\lambda_k |\\lambda_k\\rangle\\langle\\lambda_k|', reads: '“spectral decomposition of H”', meaning: 'Any observable $H$ is completely described by its possible measurement numbers $\\lambda_k$ and the pure states $|\\lambda_k\\rangle$ that produce them.' },
          { sym: 'e^{-iHt/\\hbar}', reads: '“matrix exponential of minus i H t over h-bar”', meaning: 'Schrödinger’s time-evolution engine: feed in a Hermitian energy matrix $H$ and duration $t$, and out pops a unitary rotation gate $U(t)$.' },
        ],
      },
      {
        plainEnglish:
          'If Qubit A can be in 2 states and Qubit B can be in 2 states, the pair has $2 \\times 2 = 4$ joint configurations: `00`, `01`, `10`, `11`. The tensor product $\\otimes$ simply multiplies every amplitude of Qubit A by the entire vector of Qubit B to produce that 4-entry joint list.',
        symbols: [
          { sym: '|\\psi\\rangle \\otimes |\\phi\\rangle', reads: '“ket psi tensor ket phi”', meaning: 'Joint state of two independent qubits. Shorthand: $|0\\rangle \\otimes |1\\rangle$ is usually written compactly as $|01\\rangle$.' },
          { sym: '\\mathcal{H}_A \\otimes \\mathcal{H}_B', reads: '“Hilbert space A tensor B”', meaning: 'The combined state space whose dimension MULTIPLIES: $\\dim = \\dim(A) \\times \\dim(B) = 2^n$ for $n$ qubits.' },
        ],
      },
    ],
    workedExample: {
      title: 'Verify Unitarity of Hadamard & Compute a 2-Qubit Tensor Product',
      setup:
        'Take the famous Hadamard gate $H = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$, and compute the combined state of Qubit 0 in $|1\\rangle$ and Qubit 1 in $|+\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle + |1\\rangle)$.',
      steps: [
        {
          label: 'Step 1 — Check H†H = I',
          detail: 'Since $H$ is real and symmetric, $H^\\dagger = H$. Multiplying $H \\cdot H = \\frac{1}{2}\\begin{pmatrix} 1+1 & 1-1 \\\\ 1-1 & 1+1 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix} = I$. Thus $H$ is unitary AND its own inverse!',
        },
        {
          label: 'Step 2 — Multiply every entry of |1⟩ by the whole |+⟩ vector',
          detail: '$|1\\rangle \\otimes |+\\rangle = \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix} \\otimes \\begin{pmatrix} 1/\\sqrt{2} \\\\ 1/\\sqrt{2} \\end{pmatrix} = \\begin{pmatrix} 0 \\cdot [1/\\sqrt{2}, 1/\\sqrt{2}]^T \\\\ 1 \\cdot [1/\\sqrt{2}, 1/\\sqrt{2}]^T \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\\\ 1/\\sqrt{2} \\\\ 1/\\sqrt{2} \\end{pmatrix}$.',
        },
        {
          label: 'Step 3 — Read the resulting amplitudes',
          detail: 'The four slots correspond to `|00⟩, |01⟩, |10⟩, |11⟩`. So the state is $\\frac{1}{\\sqrt{2}}|10\\rangle + \\frac{1}{\\sqrt{2}}|11\\rangle$: Qubit 0 is guaranteed to be 1, while Qubit 1 is 50/50!',
        },
      ],
      takeaway:
        'Notice that adding ONE more qubit DOUBLES the vector length (from 2 to 4 to 8 to $2^n$). That exponential explosion is why classical simulators hit a wall around ~40–50 qubits.',
    },
    misconception: {
      myth: '“Every 2-qubit state can be factored back into $|\\psi\\rangle \\otimes |\\phi\\rangle$.”',
      reality:
        'False! Independent qubits factor cleanly, but **entangled** states like $\\frac{1}{\\sqrt{2}}(|00\\rangle + |11\\rangle)$ CANNOT be written as any product $\\binom{\\alpha_0}{\\alpha_1} \\otimes \\binom{\\beta_0}{\\beta_1}$. Try solving $\\alpha_0\\beta_0 = 1/\\sqrt{2}$, $\\alpha_1\\beta_1 = 1/\\sqrt{2}$, and $\\alpha_0\\beta_1 = 0$—it’s algebraically impossible!',
    },
  },

  'ch-04-bloch-sphere': {
    prereqAnchor: 'Spherical coordinates (latitude/longitude) & trigonometry',
    bridge: {
      fromWhatYouKnow:
        'Think of a globe of the Earth: any point on the surface needs just two numbers—**latitude** (how far south from the North Pole, $\\theta$) and **longitude** (how far around the equator, $\\phi$). Even though a qubit has two complex numbers ($4$ real numbers total), probability normalization and ignoring global phase trim those $4$ numbers down to exactly $2$ angles—so every pure single-qubit state is literally a GPS coordinate on a 3D globe!',
      mentalModel:
        'North Pole = $|0\\rangle$ ($100\\%$ chance of 0). South Pole = $|1\\rangle$ ($100\\%$ chance of 1). Anywhere along the Equator = $50/50$ chance of 0 or 1, with your **longitude** $\\phi$ encoding the invisible relative phase between $|0\\rangle$ and $|1\\rangle$.',
      whyNow:
        'Once you see a single qubit as a point on a sphere, every quantum gate stops being an ugly $2\\times 2$ matrix of complex numbers and becomes a simple 3D rotation of that globe!',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why is there a $\\theta/2$ inside the sine and cosine? Here’s the punchline: in 2D Hilbert space, $|0\\rangle$ and $|1\\rangle$ are $90°$ ($\\pi/2$) apart (orthogonal). On the 3D Bloch sphere, we put $|0\\rangle$ at the North Pole and $|1\\rangle$ at the South Pole—which is $180°$ ($\\pi$) apart! Dividing $\\theta$ by $2$ maps $180°$ on the globe cleanly back to $90°$ in vector space.',
        symbols: [
          { sym: '\\theta \\in [0, \\pi]', reads: '“theta (polar angle / latitude)”', meaning: 'Tilt down from the North Pole ($|0\\rangle$). Controls the 0-vs-1 probability split: $P(0) = \\cos^2(\\theta/2)$ and $P(1) = \\sin^2(\\theta/2)$.' },
          { sym: '\\phi \\in [0, 2\\pi)', reads: '“phi (azimuth / longitude)”', meaning: 'Spin around the equator. Does NOT change $P(0)$ vs $P(1)$, but completely determines how the qubit interferes with other gates!' },
        ],
      },
      {
        plainEnglish:
          'These three formulas simply convert spherical coordinates $(\\theta, \\phi)$ into standard 3D Cartesian coordinates $(x, y, z)$—the exact same formulas from multivariable calculus! Here, $z$ tells you how close you are to $|0\\rangle$ ($+1$) vs $|1\\rangle$ ($-1$), while $x$ and $y$ tell you which direction your phase points around the equator.',
        symbols: [
          { sym: 'z = \\cos\\theta', reads: '“z-coordinate on Bloch sphere”', meaning: 'Equals $P(0) - P(1)$. At the North Pole, $z=+1$; on the equator, $z=0$; at the South Pole, $z=-1$.' },
          { sym: 'x, y', reads: '“equatorial coordinates”', meaning: '$+x$ is $|+\\rangle$, $-x$ is $|-\\rangle$, $+y$ is $|i\\rangle$, and $-y$ is $|-i\\rangle$.' },
        ],
      },
    ],
    workedExample: {
      title: 'Finding the Exact Bloch Coordinates of |−⟩ and |i⟩',
      setup:
        'Let’s map two famous states—$|{-}\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle - |1\\rangle)$ and $|i\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle + i|1\\rangle)$—onto the 3D sphere.',
      steps: [
        {
          label: 'Step 1 — Match |−⟩ against cos(θ/2)|0⟩ + e^{iφ}sin(θ/2)|1⟩',
          detail: 'We need $\\cos(\\theta/2) = 1/\\sqrt{2}$ and $\\sin(\\theta/2) = 1/\\sqrt{2}$, so $\\theta/2 = 45° \\implies \\theta = 90°$ (right on the equator!). The minus sign on $|1\\rangle$ means $e^{i\\phi} = -1 \\implies \\phi = 180°$ ($\\pi$).',
        },
        {
          label: 'Step 2 — Convert (θ=90°, φ=180°) to (x, y, z)',
          detail: '$x = \\sin(90°)\\cos(180°) = -1$, $y = \\sin(90°)\\sin(180°) = 0$, $z = \\cos(90°) = 0$. So $|{-}\\rangle$ sits at $(-1, 0, 0)$—directly opposite $|+\\rangle$ at $(+1, 0, 0)$!',
        },
        {
          label: 'Step 3 — Repeat for |i⟩',
          detail: 'Again $\\theta = 90°$ (equator), and $+i = e^{i\\pi/2}$ gives $\\phi = 90°$. So $(x, y, z) = (0, +1, 0)$—straight along the $+Y$ axis!',
        },
      ],
      takeaway:
        'Every time you see a qubit in $50/50$ superposition, it lives on the Equator; the only difference between $|+\\rangle$, $|{-}\\rangle$, $|i\\rangle$, and $|-i\\rangle$ is which compass point (E, W, N, S) it points to!',
    },
    misconception: {
      myth: '“A qubit at the equator is just a classical coin that is 50% heads and 50% tails.”',
      reality:
        'A classical 50/50 coin sits at the **center** of the sphere $(0, 0, 0)$—it has zero phase information. A pure quantum superposition sits on the **surface** at radius $1$ (like $(+1, 0, 0)$ for $|+\\rangle$). Applying a Hadamard gate to $|+\\rangle$ deterministically returns $|0\\rangle$ $100\\%$ of the time—something a random coin can never do!',
    },
  },

  'ch-05-single-gates': {
    prereqAnchor: '3D rotations (Euler angles) & $2\\times 2$ matrix multiplication',
    bridge: {
      fromWhatYouKnow:
        'In 3D graphics or robotics, any orientation of a rigid object can be reached by a sequence of three axis rotations (Euler angles, like Yaw–Pitch–Roll). Single-qubit quantum gates are the EXACT same idea: every $2\\times 2$ unitary gate is simply a rotation of the Bloch sphere around some 3D axis!',
      mentalModel:
        'The Pauli gates $X, Y, Z$ are $180°$ half-turns around the $x, y, z$ axes of the Bloch sphere. The $R_x(\\theta), R_y(\\theta), R_z(\\theta)$ gates let you turn smoothly by ANY angle $\\theta$. And the famous Hadamard gate $H$ is just a $180°$ flip around the $45°$ diagonal axis halfway between $X$ and $Z$—which swaps the North Pole ($|0\\rangle$) onto the Equator ($|+\\rangle$)!',
      whyNow:
        'Real quantum hardware doesn’t have 50 different physical gadgets for 50 gates—it just sends timed microwave/laser pulses implementing $R_x, R_y, R_z$ (or discrete $H$ + $T$ gates) to synthesize ANY single-qubit gate you want.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Don’t let the matrix exponential $e^{-i\\frac{\\theta}{2}X}$ scare you! Because $X^2 = I$ (just like $(-1)^2 = 1$ or $i^2 = -1$ in Euler’s formula), the Taylor series collapses cleanly into $\\cos(\\theta/2)I - i\\sin(\\theta/2)X$. Physically, $R_x(\\theta)$ just rotates your Bloch vector by angle $\\theta$ around the $x$-axis!',
        symbols: [
          { sym: 'R_x(\\theta), R_y(\\theta), R_z(\\theta)', reads: '“rotation about X, Y, or Z by theta”', meaning: 'Smoothly spins the qubit arrow by angle $\\theta$ around the chosen Bloch axis. Notice $\\theta = \\pi$ recovers $X, Y, Z$ (up to global phase).' },
          { sym: 'X, Y, Z', reads: '“Pauli X, Y, Z gates”', meaning: '$X$ = bit flip ($|0\\rangle \\leftrightarrow |1\\rangle$); $Z$ = phase flip ($|+\\rangle \\leftrightarrow |-\\rangle$); $Y$ = both at once.' },
        ],
      },
      {
        plainEnglish:
          'Just as any 3D airplane orientation can be written with three Euler angles, the $ZYZ$ theorem proves that ANY $2\\times 2$ unitary gate—no matter how complicated—can be built with at most three rotations ($R_z$, then $R_y$, then $R_z$). And if you only have discrete fault-tolerant gates, $H$ and $T$ alone can approximate any rotation to arbitrary precision!',
        symbols: [
          { sym: 'e^{i\\alpha}', reads: '“global phase prefactor”', meaning: 'An overall phase factor you can safely ignore on a single qubit (matters only if the gate becomes controlled!).' },
          { sym: 'T = \\mathrm{diag}(1, e^{i\\pi/4})', reads: '“the T gate (π/8 gate)”', meaning: 'A $45°$ rotation around the Z-axis. It is the crucial “non-Clifford” ingredient that unlocks universal quantum speedup.' },
        ],
      },
    ],
    workedExample: {
      title: 'Why H · Z · H = X (Phase Flip Becomes Bit Flip!)',
      setup:
        'Suppose you start at $|0\\rangle$ (North Pole) and run the 3-gate sandwich $H \\to Z \\to H$. Let’s trace it both visually on the Bloch sphere and algebraically.',
      steps: [
        {
          label: 'Step 1 — First Hadamard H',
          detail: '$H|0\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle + |1\\rangle) = |+\\rangle$. Visually: the arrow swings from the North Pole ($+Z$) down to the Equator at $+X$.',
        },
        {
          label: 'Step 2 — Pauli Z phase flip',
          detail: '$Z|+\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle - |1\\rangle) = |-\\rangle$. Visually: spinning $180°$ around the vertical $Z$-axis moves the arrow across the equator from $+X$ to $-X$.',
        },
        {
          label: 'Step 3 — Second Hadamard H',
          detail: '$H|-\\rangle = \\frac{1}{\\sqrt{2}}(H|0\\rangle - H|1\\rangle) = \\frac{1}{2}((|0\\rangle+|1\\rangle) - (|0\\rangle-|1\\rangle)) = |1\\rangle$! Visually: the $H$ flip maps $-X$ straight to the South Pole ($-Z$).',
        },
      ],
      takeaway:
        'A tiny relative phase flip in the middle ($+$ to $-$) completely flipped the final measurement outcome from $100\\%$ `0` to $100\\%$ `1`! That is quantum interference in action.',
    },
    misconception: {
      myth: '“$Z$ gate does nothing because it doesn’t change the probability of measuring 0 or 1.”',
      reality:
        'True ONLY if you measure immediately after $Z$! If another gate like $H$ runs afterward, the phase flip caused by $Z$ completely redirects interference—turning $100\\%$ `0` into $100\\%$ `1`, as we just proved.',
    },
  },

  'ch-06-measurement': {
    prereqAnchor: 'Orthogonal projections in linear algebra & basic probability',
    bridge: {
      fromWhatYouKnow:
        'Think of polarized sunglasses: light vibrating at $45°$ hits a vertical polarizer. It doesn’t come out “half vertical, half horizontal”—each individual photon either passes through ($\\cos^2 45° = 50\\%$ chance) and is now **purely vertical**, or gets blocked! Quantum measurement is that exact projection onto a chosen set of perpendicular axes.',
      mentalModel:
        'Before measurement, a qubit lives smoothly anywhere on the Bloch sphere. When you measure along an axis (say $Z$), nature forces the qubit to snap either to the North Pole (`0`) or South Pole (`1`), with probability equal to the squared shadow (projection) onto that pole. Crucially, the original state is irreversibly erased—and because measurement destroys superposition, you can never copy an unknown qubit!',
      whyNow:
        'Measurement is how we extract classical answers at the end of a circuit, AND the No-Cloning Theorem shapes everything from quantum cryptography to why quantum error correction can’t just “back up a qubit to three copies.”',
    },
    sectionGuides: [
      {
        plainEnglish:
          'A **projector** $P_m = |m\\rangle\\langle m|$ is just a linear-algebra shadow-caster: it keeps only the component of $|\\psi\\rangle$ pointing along outcome $|m\\rangle$ and zeros out everything else. Born’s rule says the probability of seeing outcome $m$ is the squared length of that shadow, and afterward the qubit snaps to the re-normalized shadow.',
        symbols: [
          { sym: 'P_m = |m\\rangle\\langle m|', reads: '“projector onto outcome m”', meaning: 'A matrix that extracts the $|m\\rangle$ slice of a state. Applying it twice does nothing extra: $P_m^2 = P_m$.' },
          { sym: 'p(m) = \\langle\\psi|P_m|\\psi\\rangle', reads: '“Born’s rule probability”', meaning: 'Simplifies directly to $|\\langle m|\\psi\\rangle|^2$—literally the squared overlap between your state and outcome $|m\\rangle$.' },
          { sym: '\\frac{P_m|\\psi\\rangle}{\\sqrt{p(m)}}', reads: '“post-measurement collapsed state”', meaning: 'Dividing by $\\sqrt{p(m)}$ simply rescales the projected arrow back to length $1$ so probabilities still sum to $100\\%$.' },
        ],
      },
      {
        plainEnglish:
          'Why can’t we build a quantum `Ctrl+C` copier? Because quantum gates are linear and preserve dot products! If a copier $U$ could clone both $|\\psi\\rangle$ and $|\\phi\\rangle$, the dot product before cloning ($\\langle\\phi|\\psi\\rangle$) would have to equal the dot product of the two cloned pairs ($\\langle\\phi|\\psi\\rangle^2$). The only numbers equal to their own square are $0$ and $1$—meaning you can ONLY clone states that are already orthogonal (like classical `0` and `1`), NEVER arbitrary superpositions!',
        symbols: [
          { sym: '\\langle\\phi|\\psi\\rangle = (\\langle\\phi|\\psi\\rangle)^2', reads: '“overlap equals overlap squared”', meaning: 'If $x = x^2$, then $x(x-1)=0$, forcing $x=0$ (orthogonal) or $x=1$ (identical). Any in-between overlap like $1/\\sqrt{2}$ gives a contradiction!' },
        ],
      },
    ],
    workedExample: {
      title: 'Measuring a Qubit in the Z-Basis vs. the X-Basis',
      setup:
        'Take the state $|\\psi\\rangle = \\frac{\\sqrt{3}}{2}|0\\rangle + \\frac{1}{2}|1\\rangle$. Notice $(\\frac{\\sqrt{3}}{2})^2 + (\\frac{1}{2})^2 = \\frac{3}{4} + \\frac{1}{4} = 1$. Let’s calculate outcomes in BOTH the standard $Z$-basis (`|0⟩, |1⟩`) and the rotated $X$-basis (`|+⟩, |−⟩`).',
      steps: [
        {
          label: 'Step 1 — Measure in the Z-basis',
          detail: '$P(0) = |\\langle 0|\\psi\\rangle|^2 = (\\frac{\\sqrt{3}}{2})^2 = 75\\%$. $P(1) = (\\frac{1}{2})^2 = 25\\%$. If you observe `0`, the qubit collapses permanently to $|0\\rangle$.',
        },
        {
          label: 'Step 2 — Instead, measure the SAME state in the X-basis (|+⟩, |−⟩)',
          detail: 'Compute the overlap with $|+\\rangle$: $\\langle +|\\psi\\rangle = \\frac{1}{\\sqrt{2}}(\\frac{\\sqrt{3}}{2} + \\frac{1}{2}) = \\frac{\\sqrt{3}+1}{2\\sqrt{2}} \\approx 0.966$.',
        },
        {
          label: 'Step 3 — Square to get the X-basis probabilities',
          detail: '$P(+) \\approx (0.966)^2 = 93.3\\%$, and $P(-) = 1 - 93.3\\% = 6.7\\%$. On hardware that only reads $Z$, you perform an $X$-basis measurement simply by applying a Hadamard $H$ right before measuring $Z$!',
        },
      ],
      takeaway:
        'A qubit doesn’t have a single fixed probability—its probabilities depend on WHICH basis (question) you choose to ask it.',
    },
    misconception: {
      myth: '“If I copy $|0\\rangle$ and $|1\\rangle$ with a CNOT gate (`CNOT|ψ⟩|0⟩`), doesn’t that clone $|\\psi\\rangle$?”',
      reality:
        'Try it on $|+\\rangle|0\\rangle = \\frac{1}{\\sqrt{2}}(|00\\rangle + |10\\rangle)$! CNOT turns it into $\\frac{1}{\\sqrt{2}}(|00\\rangle + |11\\rangle)$—an **entangled Bell state**, NOT two separate copies $|+\\rangle|+\\rangle = \\frac{1}{2}(|00\\rangle + |01\\rangle + |10\\rangle + |11\\rangle)$!',
    },
  },

  'ch-07-entanglement-bell': {
    prereqAnchor: 'Joint probability distributions vs. independent events; matrix trace',
    bridge: {
      fromWhatYouKnow:
        'In probability class, two dice are **independent** if $P(A, B) = P(A)P(B)$, and **correlated** if knowing $A$ tells you $B$. Quantum **entanglement** is a super-charged correlation where the *joint* 2-qubit state is 100% definite and known, yet each individual qubit on its own looks completely, maximally random!',
      mentalModel:
        'Imagine a pair of magical dice that always land on the EXACT same number—not just when you look at their top face (Z-basis), but even if you rotate both dice sideways (X-basis) and check their side faces! Neither die has a pre-decided value on its own; only the *relationship* between them is definite.',
      whyNow:
        'Without entanglement, a quantum computer is just $n$ separate tiny Bloch spheres that a laptop could simulate effortlessly. Entanglement is the glue that ties qubits into a single $2^n$-dimensional computational fabric.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'A 2-qubit state is **entangled** simply when you CANNOT factor it into `(Qubit A state) ⊗ (Qubit B state)`. The four **Bell states** are the four maximally entangled pairs: $|\\Phi^\\pm\\rangle$ guarantee both qubits always agree (`00` or `11`), while $|\\Psi^\\pm\\rangle$ guarantee they always disagree (`01` or `10`).',
        symbols: [
          { sym: '|\\Phi^+\\rangle = \\frac{|00\\rangle + |11\\rangle}{\\sqrt{2}}', reads: '“ket Phi-plus”', meaning: 'Created in 2 gates: Hadamard on Q0, then CNOT(Q0→Q1). Measuring either qubit gives 50/50, and instantly locks the other to the exact same bit.' },
          { sym: '|\\Psi^-\\rangle = \\frac{|01\\rangle - |10\\rangle}{\\sqrt{2}}', reads: '“the singlet state (Psi-minus)”', meaning: 'Always anti-correlated in EVERY measurement basis ($Z$, $X$, $Y$, or any angle!).' },
        ],
      },
      {
        plainEnglish:
          'What if Alice holds Qubit A of a Bell pair and Bob flies to Mars with Qubit B, and Alice wants to describe ONLY her local qubit? We take the **partial trace** $\\mathrm{Tr}_B$—which is the quantum equivalent of summing out (marginalizing) an unobserved variable $P(A) = \\sum_b P(A, B=b)$ in probability! Shockingly, Alice gets $\\rho_A = I/2$: a pure 50/50 coin flip with ZERO coherence!',
        symbols: [
          { sym: '\\rho_A = \\mathrm{Tr}_B(\\rho_{AB})', reads: '“reduced density matrix of A”', meaning: 'The complete local description of Alice’s qubit when ignoring Bob. Mathematically, you average over Bob’s basis states $|0\\rangle_B$ and $|1\\rangle_B$.' },
          { sym: 'I / 2', reads: '“maximally mixed state”', meaning: 'The $2\\times 2$ matrix $\\mathrm{diag}(0.5, 0.5)$—sits right at the dead center $(0,0,0)$ of Alice’s Bloch sphere! Zero local information, 100% shared information.' },
        ],
      },
    ],
    workedExample: {
      title: 'Proving |Φ⁺⟩ Cannot Factor & Tracing Out Bob’s Qubit',
      setup:
        'Let’s prove in 3 lines that $|\\Phi^+\\rangle = \\frac{1}{\\sqrt{2}}(|00\\rangle + |11\\rangle)$ is entangled, and compute Alice’s local state.',
      steps: [
        {
          label: 'Step 1 — Assume it factors and hit a contradiction',
          detail: 'Suppose $|\\Phi^+\\rangle = (a|0\\rangle + b|1\\rangle)\\otimes(c|0\\rangle + d|1\\rangle) = ac|00\\rangle + ad|01\\rangle + bc|10\\rangle + bd|11\\rangle$. Matching $|\\Phi^+\\rangle$ requires $ac = 1/\\sqrt{2}$ and $bd = 1/\\sqrt{2}$, so $a,b,c,d$ must ALL be non-zero—which makes $ad \\ne 0$, contradicting the $0$ coefficient of $|01\\rangle$! Hence entangled.',
        },
        {
          label: 'Step 2 — Write the outer product |Φ⁺⟩⟨Φ⁺|',
          detail: '$|\\Phi^+\\rangle\\langle\\Phi^+| = \\frac{1}{2}(|00\\rangle\\langle 00| + |00\\rangle\\langle 11| + |11\\rangle\\langle 00| + |11\\rangle\\langle 11|)$.',
        },
        {
          label: 'Step 3 — Trace out Bob (keep terms where Bob’s ket and bra match)',
          detail: 'In $|00\\rangle\\langle 11|$, Bob has $|0\\rangle\\langle 1|$ whose trace is $\\langle 1|0\\rangle = 0$—cross-terms VANISH! Only $|0\\rangle\\langle 0|$ and $|1\\rangle\\langle 1|$ survive, leaving $\\rho_A = \\frac{1}{2}|0\\rangle\\langle 0| + \\frac{1}{2}|1\\rangle\\langle 1| = \\frac{I}{2}$.',
        },
      ],
      takeaway:
        'Entanglement hides ALL the quantum phase information in the joint correlation between qubits; locally, each partner looks totally random.',
    },
    misconception: {
      myth: '“Measuring my entangled qubit lets me send an instant faster-than-light text message to Mars.”',
      reality:
        'Impossible! As Step 3 just proved, Bob’s local density matrix $\\rho_B = I/2$ NEVER changes no matter what gate or measurement Alice performs. Bob just sees random 50/50 bits until Alice sends him a regular light-speed classical message to compare notes.',
    },
  },

  'ch-08-bell-chsh': {
    prereqAnchor: 'Expected values (correlations $\\pm 1$) & basic algebra',
    bridge: {
      fromWhatYouKnow:
        'Suppose Alice and Bob play a cooperative quiz game in soundproof rooms with NO communication allowed. You might think: “Maybe entangled qubits are just like two envelopes containing matching colored cards prepared ahead of time!” John Bell (1964) turned that philosophical debate into a concrete math inequality that ANY pre-agreed card strategy MUST obey—and quantum entanglement beats it!',
      mentalModel:
        'Think of the CHSH game: a referee flips two secret coins $x, y \\in \\{0, 1\\}$ and asks Alice ($x$) and Bob ($y$) to output bits $a, b \\in \\{0, 1\\}$ satisfying $a \\oplus b = x \\cdot y$ (agree unless BOTH got `1`, in which case disagree!). Classically, the best pre-planned cheat sheet wins $3/4 = 75\\%$ of the time. Sharing an entangled Bell pair lets them win $\\cos^2(\\pi/8) \\approx 85.4\\%$ of the time!',
      whyNow:
        'CHSH is the ultimate litmus test proving quantum correlations are genuinely stronger than classical probability—and today it powers device-independent quantum cryptography.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'To test hidden pre-planned strategies, Alice chooses between two measurement settings ($a$ or $a\'$) and Bob chooses between ($b$ or $b\'$), recording $+1$ or $-1$. If their outcomes were secretly pre-written as definite numbers $A, A\', B, B\' \\in \\{-1, +1\\}$, then elementary algebra guarantees $A(B - B\') + A\'(B + B\')$ can NEVER exceed $2$!',
        symbols: [
          { sym: 'E(a, b)', reads: '“correlation between settings a and b”', meaning: 'Average value of $(\\text{Alice’s } \\pm 1) \\times (\\text{Bob’s } \\pm 1)$. Equals $+1$ if they always agree, $-1$ if they always disagree, $0$ if uncorrelated.' },
          { sym: 'S \\le 2', reads: '“Bell–CHSH classical ceiling”', meaning: 'The absolute speed limit for ANY local hidden-variable theory (no matter how clever the pre-agreed strategy is).' },
        ],
      },
      {
        plainEnglish:
          'When Alice and Bob share $|\\Phi^+\\rangle$ and tilt their polarizers at $22.5°$ ($\\pi/8$) intervals relative to each other, the quantum correlation between two axes at angle $\\theta$ is $E = \\cos(2\\theta)$ (or $\\cos\\theta$ on the Bloch sphere). Three of the four pairs sit at $45°$ apart ($\\cos 45° = +\\frac{1}{\\sqrt{2}}$), while the fourth sits at $135°$ ($\\cos 135° = -\\frac{1}{\\sqrt{2}}$)—stacking all four terms constructively!',
        symbols: [
          { sym: '2\\sqrt{2} \\approx 2.8284', reads: '“Tsirelson’s bound”', meaning: 'The maximum CHSH score allowed by quantum mechanics: $3 \\times \\frac{1}{\\sqrt{2}} - (-\\frac{1}{\\sqrt{2}}) = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$.' },
        ],
      },
    ],
    workedExample: {
      title: 'Why Any Classical Cheat Sheet Caps Out at S = 2',
      setup:
        'Suppose Alice and Bob carry hidden pre-determined values $A, A\', B, B\' \\in \\{-1, +1\\}$ in their pockets before entering their rooms.',
      steps: [
        {
          label: 'Step 1 — Factor the CHSH combination',
          detail: 'Group the four terms: $S_{\\text{trial}} = AB - AB\' + A\'B + A\'B\' = A(B - B\') + A\'(B + B\')$.',
        },
        {
          label: 'Step 2 — Test the two cases for B and B\'',
          detail: 'Since $B, B\' \\in \\{-1, +1\\}$, either $B = B\'$ (making $B - B\' = 0$ and $|B + B\'| = 2$) OR $B = -B\'$ (making $|B - B\'| = 2$ and $B + B\' = 0$). In EVERY single trial, one term is $0$ and the other is $\\pm 2$!',
        },
        {
          label: 'Step 3 — Compare against Quantum angles',
          detail: 'Choose Bloch angles: Alice uses $0°$ ($Z$) and $90°$ ($X$); Bob uses $45°$ and $135°$. Quantum correlations $E = \\cos(\\theta_A - \\theta_B)$ give $E(a,b)=+\\frac{1}{\\sqrt{2}}$, $E(a,b\')=-\\frac{1}{\\sqrt{2}}$, $E(a\',b)=+\\frac{1}{\\sqrt{2}}$, and $E(a\',b\')=+\\frac{1}{\\sqrt{2}}$, yielding $|\\frac{1}{\\sqrt{2}} - (-\\frac{1}{\\sqrt{2}}) + \\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{2}}| = 2\\sqrt{2} \\approx 2.828 > 2$!',
        },
      ],
      takeaway:
        'A 2-line high-school factoring proof rules out ALL local hidden-variable explanations of quantum mechanics—earning Aspect, Clauser, and Zeilinger the 2022 Nobel Prize in Physics.',
    },
    misconception: {
      myth: '“Bell’s theorem proves particles secretly send superluminal signals to each other.”',
      reality:
        'Not necessarily! Bell’s theorem proves you cannot keep ALL THREE assumptions simultaneously: locality (no FTL influence), realism (definite pre-existing values before measurement), and measurement independence. Quantum mechanics sacrifices naive pre-existing realism while preserving no-signaling.',
    },
  },

  'ch-09-teleportation-superdense': {
    prereqAnchor: 'Bitwise XOR, truth tables & 2-qubit tensor products',
    bridge: {
      fromWhatYouKnow:
        'In computer networking, you think in terms of **bandwidth tradeoffs** (e.g., compression, one-time pads). Superdense Coding and Quantum Teleportation are dual bandwidth protocols using a shared Bell pair (`1 ebit`) as a pre-shared resource: one trades a qubit for 2 classical bits; the other trades 2 classical bits to move an unknown qubit!',
      mentalModel:
        'In **Teleportation**, Alice doesn’t beam matter across space. Instead, she mixes her unknown qubit $|\\psi\\rangle$ with her half of an entangled Bell pair and measures BOTH. That measurement scrambles Bob’s distant qubit in one of 4 exact ways (nothing, bit-flip $X$, phase-flip $Z$, or both $XZ$). Alice sends Bob a regular 2-bit text message saying *which* scramble happened, and Bob applies the matching undo gate to recover the exact unknown $|\\psi\\rangle$!',
      whyNow:
        'Teleportation isn’t just sci-fi—it is the backbone of quantum repeaters (quantum internet) and **gate teleportation**, which fault-tolerant quantum computers use to execute hard gates like $T$ safely.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Normally, one qubit can only transmit 1 classical bit (Holevo’s bound). But if Alice and Bob ALREADY share an entangled pair $|\\Phi^+\\rangle$, Alice can apply one of 4 local Pauli gates ($I, X, Z, XZ$) to her single qubit to turn the shared pair into any of the 4 orthogonal Bell states—then mail her single qubit to Bob, who decodes BOTH bits!',
        symbols: [
          { sym: '1\\text{ ebit}', reads: '“one entangled bit”', meaning: 'One shared Bell pair $|\\Phi^+\\rangle$ distributed between Alice and Bob ahead of time.' },
          { sym: '\\succeq', reads: '“can simulate / achieve”', meaning: 'Resource inequality: consuming the resources on the left lets you accomplish the communication task on the right.' },
        ],
      },
      {
        plainEnglish:
          'This big 4-term identity looks intimidating, but it’s just **regrouping algebra** (like factoring $ax + ay + bx + by$)! Before any gate runs, the 3-qubit state $|\\psi\\rangle_0|\\Phi^+\\rangle_{12}$ can be rewritten so Alice’s two qubits (`0,1`) are grouped into the four Bell states. Look at what sits beside each Bell state on Bob’s qubit (`2`): it’s ALWAYS a slightly scrambled copy of $\\alpha|0\\rangle + \\beta|1\\rangle$!',
        symbols: [
          { sym: '|\\psi\\rangle_0 |\\Phi^+\\rangle_{12}', reads: '“unknown qubit 0 alongside Bell pair on 1 and 2”', meaning: 'Alice holds qubits $0$ and $1$; Bob holds qubit $2$ far away.' },
          { sym: '\\alpha|1\\rangle + \\beta|0\\rangle', reads: '“bit-flipped ψ”', meaning: 'Literally $X|\\psi\\rangle$! If Alice gets Bell outcome $|\\Psi^+\\rangle$, Bob just applies $X$ to undo it and gets exact $|\\psi\\rangle$.' },
        ],
      },
    ],
    workedExample: {
      title: 'Tracing Bob’s Recovery Table for Teleportation',
      setup:
        'Alice wants to teleport $|\\psi\\rangle = 0.6|0\\rangle + 0.8i|1\\rangle$ without even knowing the numbers $0.6$ and $0.8i$!',
      steps: [
        {
          label: 'Step 1 — Alice runs CNOT(0→1) then H(0) and measures',
          detail: 'Those two gates map the 4 Bell states onto the 4 classical bitstrings `00, 01, 10, 11`. Suppose Alice’s detector prints `11` (corresponding to $|\\Psi^-\\rangle$).',
        },
        {
          label: 'Step 2 — Check Bob’s state right after Alice measures `11`',
          detail: 'From the 4-term identity, Bob’s qubit instantaneously collapses to $\\alpha|1\\rangle - \\beta|0\\rangle = 0.6|1\\rangle - 0.8i|0\\rangle$. Notice the amplitudes swapped AND picked up a minus sign!',
        },
        {
          label: 'Step 3 — Bob receives Alice’s 2 classical bits `11` and corrects',
          detail: 'Rule: apply $X$ if the second bit is `1`, then $Z$ if the first bit is `1`. Applying $X$ swaps $|0\\rangle \\leftrightarrow |1\\rangle$ to give $0.6|0\\rangle - 0.8i|1\\rangle$; then applying $Z$ flips the sign of $|1\\rangle$ to $+0.8i|1\\rangle$, yielding $0.6|0\\rangle + 0.8i|1\\rangle = |\\psi\\rangle$! Exact recovery, and Alice’s original qubit was destroyed in Step 1 (No-Cloning respected!).',
        },
      ],
      takeaway:
        'Teleportation moves an infinite-precision continuous quantum state $(\\alpha, \\beta)$ using ONLY 2 classical bits—by spending 1 pre-shared Bell pair.',
    },
    misconception: {
      myth: '“Quantum teleportation sends qubits faster than light and violates No-Cloning.”',
      reality:
        'Neither! Until Alice’s 2 classical bits arrive (at or below light speed), Bob’s qubit is mathematically indistinguishable from $I/2$ random noise. And Alice’s original $|\\psi\\rangle$ is destroyed when she measures it—so it’s a *move* (`mv`), never a *copy* (`cp`).',
    },
  },
};
