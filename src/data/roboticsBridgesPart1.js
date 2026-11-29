/**
 * Knowledge Bridges, Symbol Decoders, Worked Numerical Examples & Misconception Busters
 * Humanoid Robotics Volume — Chapters 1 to 9 (Spatial Math, Kinematics, Dynamics & Control)
 * Written for learners with a standard university STEM/CS background.
 */

export const ROBOTICS_BRIDGES_PART_1 = {
  'rob-01-so3-quaternions': {
    prereqAnchor: '3D vectors, matrix multiplication & basic trigonometry',
    bridge: {
      fromWhatYouKnow:
        'In 3D video games (Unity/Unreal) or linear algebra, you represent the orientation of a camera or rigid body using a $3 \\times 3$ **rotation matrix** $R$ whose three columns are literally the object’s local X, Y, and Z axes written in world coordinates. Quaternions are simply a 4-number upgrade to 2D complex numbers $e^{i\\theta}$ that rotate 3D vectors without ever hitting gimbal lock.',
      mentalModel:
        'Imagine taping three colored pencils (Red = X, Green = Y, Blue = Z) to a humanoid’s torso. The 3 columns of $R$ just record where those three pencil tips point in the room! And a **unit quaternion** $q$ just packs “spin around axis $\\hat{\\omega}$ by angle $\\theta$” into four smooth numbers that never wrap or lock up at $\\pm 90^\\circ$ pitch.',
      whyNow:
        'Every joint, IMU sensor, camera, and foot on a humanoid lives in 3D orientation space. If you use Euler angles inside a humanoid’s torso controller, pitching straight up or down causes **gimbal lock**—which makes the robot violently twitch or fall.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Not just any $3 \\times 3$ matrix is a rigid rotation—most matrices stretch, squash, or mirror-flip space! The two rules $R^T R = I$ (every column has length 1 and is perpendicular to the others) and $\\det(R) = +1$ (no mirror reflections) carve out the exact set of valid 3D rigid rotations, called $\\mathrm{SO}(3)$. Bonus: undoing a rotation never needs expensive matrix inversion—just transpose $R^T$!',
        symbols: [
          { sym: 'SO(3)', reads: '“S-O-three (Special Orthogonal group in 3D)”', meaning: 'The mathematical name for the set of all rigid 3D rotations. “Orthogonal” = preserves lengths ($R^T R = I$); “Special” = no mirror flips ($\\det = +1$).' },
          { sym: 'R^T R = I', reads: '“R-transpose times R equals Identity”', meaning: 'Means $R^{-1} = R^T$: reversing a rotation costs zero division—just swap rows and columns!' },
        ],
      },
      {
        plainEnglish:
          'Why is there a half-angle $\\theta/2$ inside a unit quaternion $q$? Because rotating a 3D vector $v$ uses a two-sided sandwich product $v\' = q v q^{-1}$! Both $q$ and $q^{-1}$ contribute half of the rotation, adding up cleanly to the full angle $\\theta$. That same half-angle also means $+q$ and $-q$ represent the EXACT same 3D orientation (double cover).',
        symbols: [
          { sym: 'q = (w, x, y, z)', reads: '“unit quaternion”', meaning: 'Scalar part $w = \\cos(\\theta/2)$ plus 3D vector part $\\hat{\\omega}\\sin(\\theta/2)$, always normalized so $w^2 + x^2 + y^2 + z^2 = 1$.' },
          { sym: '\\hat{\\omega} = (\\omega_x, \\omega_y, \\omega_z)', reads: '“unit rotation axis”', meaning: 'A length-1 3D arrow pointing along the hinge/spin axis (using the right-hand rule).' },
        ],
      },
    ],
    workedExample: {
      title: 'Rotating a Hand Vector by 90° Around Z — Matrix vs. Quaternion',
      setup:
        'Suppose a robot’s arm points straight forward along $v = (1, 0, 0)^T$ (1 m along +X), and its torso yaws counterclockwise by $\\theta = 90^\\circ$ around the vertical Z-axis $\\hat{\\omega} = (0, 0, 1)$.',
      steps: [
        {
          label: 'Step 1 — Build the $3 \\times 3$ rotation matrix $R_z(90^\\circ)$',
          detail: 'Since $\\cos 90^\\circ = 0$ and $\\sin 90^\\circ = 1$, we get $R_z(90^\\circ) = \\begin{pmatrix} 0 & -1 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$. Multiplying $R_z v$ gives $(0, 1, 0)^T$ — now pointing 1 m along +Y!',
        },
        {
          label: 'Step 2 — Write the exact same rotation as a unit quaternion',
          detail: 'Use the half-angle $\\theta/2 = 45^\\circ$: $\\cos 45^\\circ = \\sin 45^\\circ = \\frac{\\sqrt{2}}{2} \\approx 0.707$. So $q = (w, x, y, z) = (0.707,\\; 0,\\; 0,\\; 0.707)$. Check length: $0.707^2 + 0.707^2 = 1.0$.',
        },
        {
          label: 'Step 3 — Verify no gimbal lock & check double cover',
          detail: 'Notice $-q = (-0.707, 0, 0, -0.707)$ gives the EXACT same rotated vector $(-q)v(-q)^{-1} = qvq^{-1}$! When interpolating between two poses (SLERP), always check the dot product $q_1 \\cdot q_2$ and negate $q_2$ if negative so the robot takes the short path instead of spinning 270° the wrong way!',
        },
      ],
      takeaway:
        'Use Euler angles (roll/pitch/yaw) ONLY for human dashboards and sliders; store and integrate robot orientations internally as unit quaternions or $\\mathrm{SO}(3)$ matrices.',
    },
    misconception: {
      myth: '“You can average two 3D orientations by averaging their roll, pitch, and yaw numbers—or add two angular velocities straight into Euler angles.”',
      reality:
        'False! 3D rotations do NOT commute ($R_x(90^\\circ) R_y(90^\\circ) \\ne R_y(90^\\circ) R_x(90^\\circ)$), and Euler angles warp wildly near $\\pm 90^\\circ$ pitch. Always compose rotations by multiplying matrices ($R_1 R_2$) or quaternions ($q_1 \\otimes q_2$), and interpolate with SLERP.',
    },
  },

  'rob-02-se3-transforms': {
    prereqAnchor: 'Matrix multiplication & 3D rotation matrices (Ch. 1)',
    bridge: {
      fromWhatYouKnow:
        'In computer graphics (OpenGL / Three.js), every 3D object has a $4 \\times 4$ **transformation matrix** that packs rotation AND position into a single matrix so you can chain parent-to-child transforms (`World → Pelvis → Torso → Shoulder → Hand`) by plain matrix multiplication!',
      mentalModel:
        'Think of a homogeneous transform $T_{ab}$ as an address converter: give it the 3D coordinates of a coffee mug measured from the robot’s hand (`p_hand`), multiply by $T_{\\text{world,hand}}$, and out pops the mug’s exact coordinates in the room (`p_world`). Putting `[0, 0, 0, 1]` on the bottom row is purely a clever bookkeeping trick so translation turns into matrix multiplication instead of separate addition!',
      whyNow:
        'A humanoid has 30+ rigid body frames moving simultaneously. $\\mathrm{SE}(3)$ turns messy nested trigonometry into clean, composable matrix chains.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why do we pad a 3D point $(x, y, z)^T$ with a trailing `1` to make $(x, y, z, 1)^T$? Watch what happens when you multiply $T_{ab} \\cdot (x, y, z, 1)^T$: the top 3 rows automatically compute $R_{ab} p + p_{ab}$ (rotate first, then translate!). And inverting $T_{ab}$ NEVER calls a slow $4 \\times 4$ numerical matrix inverse—you just transpose $R$ and rotate $-p$ back into frame B!',
        symbols: [
          { sym: 'T_{ab} \\in SE(3)', reads: '“transform from frame b into frame a”', meaning: 'Encodes both the orientation $R_{ab}$ and origin position $p_{ab}$ of frame $b$ as seen from frame $a$.' },
          { sym: 'T_{ab}^{-1}', reads: '“inverse rigid transform (= T_ba)”', meaning: 'Closed-form inverse: top-left is $R^T$, top-right is $-R^T p$ (NOT $-p$! You must rotate the offset into the new axes).' },
        ],
      },
      {
        plainEnglish:
          'Matrix multiplication order is the #1 bug in robotics code! Remember the **subscript cancellation rule**: $T_{a,b} \\cdot T_{b,c} = T_{a,c}$ (the inner `b`s cancel like fractions!). Multiplying on the **left** moves an object relative to the fixed **world** frame; multiplying on the **right** moves it relative to the object’s own **local** body axes (e.g., “walk forward along whichever way the robot is currently facing”).',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Chaining Pelvis → Shoulder → Hand in 2D/3D Using SE(3)',
      setup:
        'A humanoid’s torso is at world position $(0, 0, 1.0)\\,\\text{m}$ facing straight ahead ($R = I$). Its right shoulder sits $0.3\\,\\text{m}$ above the torso and is pitched forward $90^\\circ$ around Y so its arm points straight ahead (+X). The hand is $0.5\\,\\text{m}$ down the arm’s local -Z axis: $p_{\\text{hand}}^{\\text{shoulder}} = (0, 0, -0.5)^T$. Where is the hand in world coordinates?',
      steps: [
        {
          label: 'Step 1 — Write $T_{\\text{world,shoulder}}$',
          detail: 'Origin sits at $(0, 0, 1.3)\\,\\text{m}$. Pitching $-90^\\circ$ around Y (right-hand rule) swings the hanging $-Z$ arm forward onto $+X$: $R_y(-90^\\circ) = \\begin{pmatrix} 0 & 0 & -1 \\\\ 0 & 1 & 0 \\\\ 1 & 0 & 0 \\end{pmatrix}$, so $R_y(-90^\\circ)(0, 0, -0.5)^T = (+0.5, 0, 0)^T$.',
        },
        {
          label: 'Step 2 — Add the shoulder’s world translation inside $T \\cdot \\tilde{p}$',
          detail: 'Multiplying the $4 \\times 4$ matrix adds $(0, 0, 1.3)^T$, putting the hand at $p_{\\text{hand}}^{\\text{world}} = (0.5,\\; 0,\\; 1.3)\\,\\text{m}$ — half a meter in front of the chest at shoulder height!',
        },
        {
          label: 'Step 3 — Compute the exact inverse $T_{\\text{shoulder,world}}$',
          detail: 'Don’t just negate $(0, 0, 1.3)$! Compute $-R^T p = -R_y(+90^\\circ)(0, 0, 1.3)^T = (-1.3, 0, 0)^T$. Physically: from the forward-pointing arm’s perspective, the world floor sits 1.3 m *behind* its local X-axis!',
        },
      ],
      takeaway:
        'Always name your variables explicitly as `T_world_hand` or `T_A_B` in Python/C++—when `T_world_torso @ T_torso_hand` has matching middle names, your frame math is guaranteed right.',
    },
    misconception: {
      myth: '“The inverse of a transform with translation $p$ just has translation $-p$.”',
      reality:
        'Only if there is NO rotation ($R = I$)! Whenever frame B is rotated relative to frame A, the inverse translation is $-R^T p$, because the displacement vector must be re-expressed along frame B’s rotated axes.',
    },
  },

  'rob-03-twists-screws': {
    prereqAnchor: 'Linear algebra, cross products ($\\omega \\times r$) & matrix exponentials',
    bridge: {
      fromWhatYouKnow:
        'In introductory physics, you learned linear velocity $v$ and angular velocity $\\omega$ separately, and force $f$ and torque $\\tau = r \\times f$ separately. Modern robotics (Lynch & Park’s *Modern Robotics*) bundles them into 6D vectors: a **twist** $\\mathcal{V} = (\\omega, v)$ for 6D motion, and a **wrench** $\\mathcal{F} = (m, f)$ for 6D force—so rigid-body kinematics and statics work identically to 1D physics!',
      mentalModel:
        'Picture opening a jar lid: you twist and lift along the same axis at the same time (a **screw motion**). Chasles’ theorem proves ANY rigid 3D movement—no matter how complicated—is equivalent to a single screw motion! And the transpose law $\\tau = J^T \\mathcal{F}$ is simply conservation of mechanical power: force times velocity at the hand MUST equal torque times angular speed at the motors!',
      whyNow:
        'Product of Exponentials (PoE) eliminates error-prone Denavit–Hartenberg frame conventions, and $\\tau = J^T \\mathcal{F}$ is the single most-used equation in force control, balancing, and grasping.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Instead of gluing awkward local frames to every single elbow and wrist link (the old DH method), the **Product of Exponentials** formula only asks for TWO intuitive things measured in the robot’s neutral zero pose: (1) where the hand starts ($M$), and (2) the 6D screw axis $\\mathcal{S}_i$ of each joint hinge! Then each joint simply applies its exponential rotation $e^{[\\mathcal{S}_i]\\theta_i}$ in sequence.',
        symbols: [
          { sym: 'M \\in SE(3)', reads: '“home pose matrix”', meaning: 'The hand’s $4 \\times 4$ pose when all joint angles are $\\theta_1 = \\dots = \\theta_n = 0$.' },
          { sym: 'e^{[\\mathcal{S}_i]\\theta_i}', reads: '“matrix exponential of screw S-i by angle theta-i”', meaning: 'Rodrigues’ formula in 4×4 form: moves the distal links rigidly around joint $i$’s hinge axis by angle $\\theta_i$.' },
        ],
      },
      {
        plainEnglish:
          'Look at the breathtaking symmetry between velocities and forces: the Jacobian $J(q)$ maps joint speeds $\\dot{q}$ forward to hand velocity $\\mathcal{V} = J\\dot{q}$. Simply **transposing** that exact same matrix ($J^T$) maps a force/wrench $\\mathcal{F}$ at the hand backward into the exact motor torques $\\tau = J^T \\mathcal{F}$ needed to push back! No dynamics or masses required for static pushing!',
        symbols: [
          { sym: '\\mathcal{V} = (\\omega, v)', reads: '“6D spatial twist”', meaning: 'Stacks 3D angular velocity $\\omega$ (rad/s) and 3D linear velocity $v$ (m/s) into one 6-element vector.' },
          { sym: '\\mathcal{F} = (m, f)', reads: '“6D spatial wrench”', meaning: 'Stacks 3D moment/torque $m$ (N·m) and 3D force $f$ (N) so power is simply the dot product $\\mathcal{F}^T \\mathcal{V}$.' },
          { sym: '\\tau = J(q)^T \\mathcal{F}', reads: '“static torque duality”', meaning: 'Instant recipe for compliant force control: want the hand to push a door with 20 N? Compute $J^T F$ and send those torques directly to the motors!' },
        ],
      },
    ],
    workedExample: {
      title: 'Deriving τ = JᵀF From Power Conservation & Computing Motor Torques',
      setup:
        'A straight horizontal robot arm of length $L = 0.6\\,\\text{m}$ holds a 5 kg toolbox ($F_z = -49\\,\\text{N}$ downward; to hold it up, the hand exerts $F_z = +49\\,\\text{N}$ upward). Its vertical Jacobian at horizontal pose ($\\theta = 0^\\circ$) is $J = \\partial z / \\partial \\theta = L\\cos(0^\\circ) = 0.6\\,\\text{m/rad}$.',
      steps: [
        {
          label: 'Step 1 — Prove $\\tau = J^T F$ in 2 lines via conservation of power',
          detail: 'Mechanical power at the motors ($\\tau^T \\dot{q}$) must equal mechanical power at the hand ($F^T \\dot{x}$) for every tiny virtual motion $\\dot{q}$. Substitute $\\dot{x} = J\\dot{q}$: $\\tau^T \\dot{q} = F^T (J\\dot{q}) = (J^T F)^T \\dot{q} \\implies \\tau = J^T F$!',
        },
        {
          label: 'Step 2 — Plug in the toolbox force',
          detail: 'Shoulder torque needed is $\\tau = J^T F_z = (0.6\\,\\text{m})(49\\,\\text{N}) = 29.4\\,\\text{N}\\cdot\\text{m}$. That matches high-school lever arm $L \\times F$ identically!',
        },
        {
          label: 'Step 3 — Watch what happens when the arm lifts to $60^\\circ$',
          detail: 'Now $J = L\\cos(60^\\circ) = 0.3\\,\\text{m}$, so motor torque drops in half to $\\tau = 0.3 \\times 49 = 14.7\\,\\text{N}\\cdot\\text{m}$. At $90^\\circ$ straight up, $J = 0$ and the bone/structure carries the entire load with 0 N·m motor torque!',
        },
      ],
      takeaway:
        'Whenever you need to turn a desired hand force (or ground contact force!) into motor torques, reach straight for $\\tau = J^T F$—it is exact for any number of joints.',
    },
    misconception: {
      myth: '“$J$ maps forces forward from joints to the hand, so $F = J\\tau$.”',
      reality:
        'Backwards! $J$ maps **velocities** forward ($\\dot{x} = J\\dot{q}$), whereas $J^T$ maps **forces** *backward* from the hand to the joints ($\\tau = J^T F$). That opposite direction is why a high-leverage pose (small hand motion per radian) multiplies force!',
    },
  },

  'rob-04-fk-humanoid-tree': {
    prereqAnchor: 'Tree data structures (CS), weighted averages & SE(3) transforms (Ch. 2)',
    bridge: {
      fromWhatYouKnow:
        'In computer science, a robot’s skeleton is literally a **tree** (DAG) stored in a URDF or MuJoCo XML file: the **pelvis** is the root node, and five branches grow out of it (Left Leg, Right Leg, Torso→Head, Left Arm, Right Arm). Forward Kinematics (FK) is just a depth-first traversal (DFS) multiplying each child’s local joint transform onto its parent’s world transform!',
      mentalModel:
        'A factory robot arm is bolted to a concrete table. A humanoid is **NOT bolted to anything**—its pelvis floats freely in 3D space with 6 unactuated degrees of freedom (`x, y, z` + 3D orientation)! That means a humanoid with 29 motors actually has $6 + 29 = 35$ velocity degrees of freedom, and its balance depends completely on where its mass-weighted average point—the **Center of Mass (CoM)**—sits over its feet.',
      whyNow:
        'Every simulator (MuJoCo, Isaac Lab, Pinocchio) represents a humanoid using this exact floating-base vector $q$ and computes FK + CoM at 1,000+ Hz inside every control loop.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Count the entries in the generalized state vector $q$: 3 numbers for pelvis position $(x, y, z)$, **4** numbers for the pelvis unit quaternion $(w, x, y, z)$, plus $n$ joint encoder angles! Notice why velocity $\\dot{q}$ has ONE fewer entry than position $q$: orientation uses 4 quaternion numbers to avoid gimbal lock, while 3D angular velocity $\\omega$ only needs 3 numbers (`nx = nq - 1` in MuJoCo/Pinocchio!).',
        symbols: [
          { sym: 'q = (p_{\\text{base}}, q_{\\text{quat}}, q_{\\text{joints}})', reads: '“generalized configuration vector”', meaning: 'Complete snapshot of where the humanoid is in the room AND every single joint angle (`nq = 7 + n_joints`).' },
          { sym: 'p_{\\text{CoM}}(q)', reads: '“whole-body Center of Mass”', meaning: 'Mass-weighted average 3D position of all rigid body links: $\\frac{\\sum m_i p_i}{\\sum m_i}$.' },
        ],
      },
      {
        plainEnglish:
          'When you load a humanoid URDF or MuJoCo MJCF file in Python, each `<link>` defines mass, Center of Mass offset, and $3 \\times 3$ inertia tensor, while each `<joint>` defines the parent link, child link, hinge axis, and torque/angle limits. Forward kinematics walks that tree from pelvis to fingertips in microseconds!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Computing Whole-Body CoM of a 3-Segment Humanoid Model',
      setup:
        'Simplify a 62 kg humanoid into 3 major mass blocks (standing with ankle at $x = 0$): Legs (20.5 kg) at $(x, z) = (0.02,\\; 0.45)\\,\\text{m}$, Torso+Head (34.5 kg) at $(0.00,\\; 1.15)\\,\\text{m}$, and Outstretched Arms (7.0 kg) reaching forward to $(0.35,\\; 1.25)\\,\\text{m}$.',
      steps: [
        {
          label: 'Step 1 — Compute total mass $M$',
          detail: '$M = 20.5 + 34.5 + 7.0 = 62.0\\,\\text{kg}$.',
        },
        {
          label: 'Step 2 — Take the mass-weighted average for horizontal $x_{\\text{CoM}}$',
          detail: '$x_{\\text{CoM}} = \\frac{20.5(0.02) + 34.5(0.00) + 7.0(0.35)}{62.0} = \\frac{0.41 + 0 + 2.45}{62.0} = \\frac{2.86}{62.0} = +0.046\\,\\text{m}$ (+4.6 cm ahead of the ankle!).',
        },
        {
          label: 'Step 3 — Compute vertical height $z_{\\text{CoM}}$',
          detail: '$z_{\\text{CoM}} = \\frac{20.5(0.45) + 34.5(1.15) + 7.0(1.25)}{62.0} = \\frac{9.23 + 39.68 + 8.75}{62.0} = 0.93\\,\\text{m}$. Since the foot spans $[-8\\,\\text{cm}, +16\\,\\text{cm}]$, $+4.6\\,\\text{cm}$ sits safely inside the foot!',
        },
      ],
      takeaway:
        'Notice how reaching just 7 kg of arms forward by 35 cm pulled the ENTIRE 62 kg humanoid’s CoM forward by nearly 4 cm—that’s why humanoids subtly pitch their hips backward whenever they reach for an object!',
    },
    misconception: {
      myth: '“In MuJoCo or Pinocchio, `q` (positions) and `v` (velocities) always have the same array length.”',
      reality:
        'Gotcha! Because floating-base orientation is stored as a 4-number unit quaternion (`nq = 7 + n_joints`) while 3D angular velocity is a 3-number vector (`nv = 6 + n_joints`), `len(q) = len(v) + 1`! Never do `q += v * dt` directly—always use Lie-group integration (`pin.integrate(model, q, v * dt)`).',
    },
  },

  'rob-05-ik-jacobian': {
    prereqAnchor: 'Multivariable calculus (partial derivatives / Jacobian matrix) & linear systems',
    bridge: {
      fromWhatYouKnow:
        'In multivariable calculus, the **Jacobian matrix** $J = \\partial x / \\partial q$ is the multi-variable version of the derivative $f\'(x)$—it gives the best linear approximation $\\Delta x \\approx J \\Delta q$. **Inverse Kinematics (IK)** is literally Newton’s root-finding method ($x_{k+1} = x_k - f(x_k)/f\'(x_k)$) upgraded to 3D vectors so a robot’s hand chases a target coordinate $x^*$!',
      mentalModel:
        'Forward Kinematics asks: “Given my joint angles, where is my hand?” (Easy—one pass of sines and cosines!) Inverse Kinematics asks the hard reverse question: “I want my hand on that doorknob—what joint angles put it there?” Instead of solving nasty nonlinear trig equations, **Damped Least-Squares (DLS)** takes small, smooth linear steps downhill using $J$, adding a tiny safety damper $\\lambda^2 I$ so the robot NEVER explodes when its arm stretches fully straight!',
      whyNow:
        'Every time a humanoid reaches for a mug, places a foot on a stair tread, or tracks VR teleoperation hands, an iterative Jacobian IK solver is running under the hood.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why can’t we just invert $J$ (`Δq = J⁻¹ e`)? Two reasons: (1) a 7-DoF humanoid arm has MORE joints than 6D task variables, so $J$ isn’t even square; (2) when the arm stretches straight (a **singularity**), $J J^T$ has a zero eigenvalue—so inverting it commands infinite joint velocities! Adding $+\\lambda^2 I$ (Levenberg–Marquardt damping, identical to Ridge Regression in ML!) keeps the inverse rock-solid everywhere.',
        symbols: [
          { sym: 'J(q) = \\frac{\\partial x}{\\partial q}', reads: '“the Geometric Jacobian”', meaning: 'Column $i$ literally tells you which direction the hand moves if you wiggle ONLY joint $i$ by 1 rad/s.' },
          { sym: '\\lambda', reads: '“lambda (singularity damping factor)”', meaning: 'Small positive safety knob (e.g., 0.05). Bigger $\\lambda$ = smoother near straight-arm singularities; smaller $\\lambda$ = tighter tracking.' },
          { sym: 'x^* - x(q)', reads: '“task-space tracking error”', meaning: 'Vector pointing from the hand’s current position $x(q)$ straight toward your desired target $x^*$.' },
        ],
      },
      {
        plainEnglish:
          'Yoshikawa’s **manipulability** $w = \\sqrt{\\det(J J^T)}$ measures the volume of the velocity ellipsoid at the hand: big $w$ means the hand can dart effortlessly in EVERY direction; $w \\to 0$ warns you that the knee or elbow is locking straight into a singularity! That’s why walking humanoids keep their knees slightly bent (~10°–20°) rather than locked completely straight.',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'One Exact Damped Least-Squares IK Step on a 2-Link Arm',
      setup:
        'Take a 1-axis simplified case near a singularity: suppose $J = [0.10,\\; 0.00]$ (arm nearly stretched straight), target error is $e = +0.20\\,\\text{m}$. Let’s compare naive pseudoinverse ($\\lambda = 0$) vs. DLS ($\\lambda = 0.15$).',
      steps: [
        {
          label: 'Step 1 — Try naive undamped pseudoinverse ($\\lambda = 0$)',
          detail: '$J J^T = 0.10^2 = 0.01$. Naive step gives $\\Delta q_1 = \\frac{0.10}{0.01}(0.20) = 2.0\\,\\text{rad}$ ($115^\\circ$ in a single tick!!)—violent motor snap!',
        },
        {
          label: 'Step 2 — Add DLS damping $\\lambda = 0.15$ ($\\lambda^2 = 0.0225$)',
          detail: 'Now $J J^T + \\lambda^2 = 0.01 + 0.0225 = 0.0325$. The damped step is $\\Delta q_1 = \\frac{0.10}{0.0325}(0.20) = 0.615\\,\\text{rad}$—smooth, bounded, and safe!',
        },
        {
          label: 'Step 3 — Repeat 10–30 tiny iterations',
          detail: 'Recomputing $J(q)$ after each small step converges cleanly to $< 0.1\\,\\text{mm}$ error inside the reachable circle—and gracefully stops pointing straight at the target if you drag the target outside arm’s reach!',
        },
      ],
      takeaway:
        'DLS IK is literally Ridge Regression (`(J Jᵀ + λ² I)⁻¹`) applied to robot geometry—tiny damping sacrifices almost zero accuracy in normal poses while saving your hardware at singularities.',
    },
    misconception: {
      myth: '“Every target inside the arm’s reach has a single unique IK solution.”',
      reality:
        'False! Even a simple 2-link arm has TWO solutions (“elbow up” vs. “elbow down”), and a 7-DoF human arm has an **infinite** circle of valid elbow positions for the exact same hand pose—which brings us directly to Chapter 6 (Null-Space Redundancy)!',
    },
  },

  'rob-06-redundancy-hands': {
    prereqAnchor: 'Linear algebra null spaces ($Ax = 0$), orthogonal projections & Jacobian IK (Ch. 5)',
    bridge: {
      fromWhatYouKnow:
        'In linear algebra, when a matrix $J$ has MORE columns (joints, say 7) than rows (hand constraints, say 6), the equation $J\\dot{q} = 0$ has non-zero solutions called the **null space**. Physically, you can feel your own arm’s null space right now: plant your palm flat on your desk and swivel your elbow up and down—your hand doesn’t move a millimeter!',
      mentalModel:
        'The **null-space projector** $N = I - J^+ J$ is a genius traffic filter: it lets you feed in a secondary preference $\\dot{q}_{\\text{posture}}$ (like “keep elbow away from the doorframe” or “keep joints comfortable”) and strips away ONLY the pieces that would disturb your hand, letting the rest glide freely in the background!',
      whyNow:
        'A full humanoid has 30+ joints serving simultaneous tasks (feet planted, CoM balanced, head looking at object, hands grasping). Null-space hierarchy lets high-priority safety tasks NEVER get corrupted by lower-priority gestures.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Look at the two terms of $\\dot{q} = J^+ \\dot{x}_{\\text{hand}} + (I - J^+ J)\\dot{q}_{\\text{posture}}$. Multiply the entire equation on the left by $J$: since $J J^+ = I$, the second term becomes $(J - J J^+ J)\\dot{q}_{\\text{posture}} = (J - J)\\dot{q}_{\\text{posture}} = 0$! That means ANY secondary posture motion inside $(I - J^+ J)$ is **mathematically guaranteed** to produce ZERO interference with the primary hand velocity!',
        symbols: [
          { sym: 'J^+ = J^T(J J^T)^{-1}', reads: '“Moore–Penrose pseudoinverse of J”', meaning: 'Finds the smallest-energy joint velocities that achieve your primary hand target $\\dot{x}_{\\text{hand}}$.' },
          { sym: 'I - J^+ J', reads: '“null-space projection matrix”', meaning: 'Filters any secondary joint command $\\dot{q}_{\\text{posture}}$ so it moves ONLY inside the zero-hand-motion subspace.' },
        ],
      },
      {
        plainEnglish:
          'For **dexterous multi-fingered hands** (16–22 DoF), grasping isn’t just closing claws—it’s ensuring **force closure**: positioning fingertip friction cones so their combined wrenches can cancel ANY external tug or twist (gravity, inertia, bumping a table) without letting the object slip.',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Projecting a Posture Command Into a 2-Joint Null Space',
      setup:
        'Suppose a tiny redundant system has 2 joints controlling 1 horizontal coordinate: $J = [1,\\; 1]$ (meaning $\\dot{x} = \\dot{q}_1 + \\dot{q}_2$). We want the hand held dead still ($\\dot{x}_{\\text{hand}} = 0$) while pushing Joint 1 toward a safer posture: $\\dot{q}_{\\text{posture}} = [2,\\; 0]^T$.',
      steps: [
        {
          label: 'Step 1 — Compute the pseudoinverse $J^+ = J^T (J J^T)^{-1}$',
          detail: '$J J^T = 1^2 + 1^2 = 2$, so $J^+ = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 0.5 \\\\ 0.5 \\end{pmatrix}$.',
        },
        {
          label: 'Step 2 — Build the null-space projector $N = I - J^+ J$',
          detail: '$J^+ J = \\begin{pmatrix} 0.5 & 0.5 \\\\ 0.5 & 0.5 \\end{pmatrix}$, so $N = I - J^+ J = \\begin{pmatrix} 0.5 & -0.5 \\\\ -0.5 & 0.5 \\end{pmatrix}$.',
        },
        {
          label: 'Step 3 — Filter $\\dot{q}_{\\text{posture}} = [2, 0]^T$ through $N$',
          detail: '$\\dot{q} = N \\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} +1 \\\\ -1 \\end{pmatrix}$! Check hand velocity: $\\dot{x} = J\\dot{q} = (+1) + (-1) = 0$! Joint 1 moved toward its desired posture while Joint 2 automatically counter-rotated by -1 to keep the hand frozen in place!',
        },
      ],
      takeaway:
        'Null-space projection lets a humanoid self-reconfigure its torso, elbows, and joint limits cleanly *while* holding a full cup of coffee perfectly level.',
    },
    misconception: {
      myth: '“Extra (redundant) joints just add unnecessary weight and complexity—6 joints per arm is always better than 7.”',
      reality:
        'Wrong! A 6-DoF arm has ZERO freedom to dodge obstacles or avoid joint limits once the wrist pose is fixed. The 7th joint (just like the human arm!) gives a full 1D null-space circle for obstacle avoidance, singularity dodging, and natural humanlike motion.',
    },
  },

  'rob-07-euler-lagrange': {
    prereqAnchor: 'Newton’s $F = ma$, kinetic/potential energy & multivariable calculus',
    bridge: {
      fromWhatYouKnow:
        'In 1st-year physics, Newton’s law $F = ma$ works great for a single sliding block, but trying to draw free-body diagrams with internal hinge forces for a 35-link humanoid skeleton is an algebra nightmare. **Euler–Lagrange mechanics** skips all internal hinge forces completely: just write total kinetic energy $T$ minus potential energy $V$ ($\\mathcal{L} = T - V$), take derivatives, and out pops the exact **manipulator equation**!',
      mentalModel:
        'Read $M(q)\\ddot{q} + C(q, \\dot{q})\\dot{q} + g(q) = S^T \\tau + J_c(q)^T f_c$ as nothing more than a souped-up $m a = F_{\\text{net}}$ for a whole skeleton! Left side = mass-matrix times acceleration ($M\\ddot{q}$), plus spinning/whipping inertia forces ($C\\dot{q}$), plus gravity ($g$). Right side = motor torques ($S^T\\tau$) PLUS the floor pushing back on your shoes ($J_c^T f_c$)!',
      whyNow:
        'This single equation is the “Schrödinger equation” of humanoid robotics: it sits inside every physics simulator (MuJoCo/Isaac) AND inside every Whole-Body Controller (Ch. 12) and MPC planner (Ch. 15).',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Look closely at the selection matrix $S^T$ on the right-hand side—that tiny symbol captures the entire magic (and headache!) of bipedal humanoids! Because the first 6 rows correspond to the unactuated floating pelvis (there are no jetpacks bolted to the robot’s waist!), $S^T$ puts ZEROS in those top 6 rows. Result: **the ONLY way a humanoid can accelerate its torso forward or stay upright is by pushing off the ground via $J_c^T f_c$!**',
        symbols: [
          { sym: 'M(q)', reads: '“mass / inertia matrix”', meaning: 'Symmetric positive-definite matrix generalizing mass $m$ to coupled multi-link joints (moving your arm kicks your torso!).' },
          { sym: 'C(q, \\dot{q})\\dot{q}', reads: '“Coriolis and centrifugal forces”', meaning: 'Velocity-dependent whipping forces (like an ice skater pulling arms in to spin faster).' },
          { sym: 'S^T \\tau', reads: '“actuated motor torque vector”', meaning: 'Maps the $n$ joint motors $\\tau$ into the $(6+n)$ dynamics equations, leaving 6 zeros on the unactuated floating pelvis.' },
          { sym: 'J_c(q)^T f_c', reads: '“ground reaction force torques”', meaning: 'Using Ch. 3’s duality ($\\tau = J^T F$), converts ground contact forces $f_c$ under the feet into equivalent joint & pelvis wrenches!' },
        ],
      },
      {
        plainEnglish:
          'Why don’t robots compute symbolic $35 \\times 35$ formulas for $M(q)$ and $C(q, \\dot{q})$ at runtime? Because symbolic expressions blow up to megabytes of trig! Instead, Featherstone’s **RNEA** (two fast tree sweeps: root→leaves for velocities/accelerations, leaves→root for forces/torques) computes exact inverse dynamics in $O(n)$ time (~15 microseconds in C++ Pinocchio)!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Reading the Top 6 Floating-Base Rows on a Jumping Humanoid',
      setup:
        'Consider a 60 kg humanoid standing still and pushing straight down with its legs so both feet exert a combined upward ground reaction force $f_{c,z} = 780\\,\\text{N}$ (about 1.3× body weight).',
      steps: [
        {
          label: 'Step 1 — Inspect the vertical floating-base row (row 3 of $M\\ddot{q} + g = S^T\\tau + J_c^T f_c$)',
          detail: 'Because $S^T\\tau$ is **zero** on the floating-base rows, the vertical row simplifies cleanly to $m\\ddot{z}_{\\text{CoM}} + mg = f_{c,z}$.',
        },
        {
          label: 'Step 2 — Plug in $m = 60\\,\\text{kg}$, $g = 9.81\\,\\text{m/s}^2$, $f_{c,z} = 780\\,\\text{N}$',
          detail: 'Gravity weight is $mg = 60 \\times 9.81 = 588.6\\,\\text{N}$. Net upward force is $780 - 588.6 = 191.4\\,\\text{N}$, so CoM accelerates upward at $\\ddot{z}_{\\text{CoM}} = 191.4 / 60 = +3.19\\,\\text{m/s}^2$!',
        },
        {
          label: 'Step 3 — What happens the instant the feet leave the ground ($f_c = 0$)?',
          detail: 'In midair, $f_c = 0$, so $m\\ddot{z}_{\\text{CoM}} = -mg \\implies \\ddot{z}_{\\text{CoM}} = -9.81\\,\\text{m/s}^2$. No matter how violently the motors flail ($\\tau \\ne 0$), the robot’s Center of Mass follows an unchangeable parabola until a foot touches down again!',
        },
      ],
      takeaway:
        'Joint motors $\\tau$ can only change internal body shape; accelerating the whole humanoid through the world requires leveraging contact forces $f_c$ against the floor!',
    },
    misconception: {
      myth: '“Each joint’s inertia is constant—moving the knee doesn’t affect the hip or torso.”',
      reality:
        'False! The mass matrix $M(q)$ has big off-diagonal coupling terms AND changes continuously with posture: kicking a heavy shank forward exerts a huge backward reaction torque on the pelvis that the hip and trunk must actively absorb.',
    },
  },

  'rob-08-actuators': {
    prereqAnchor: 'Rotational inertia ($\\tau = I\\alpha$), gear ratios & basic electricity ($P = I^2 R$)',
    bridge: {
      fromWhatYouKnow:
        'Think of riding a 21-speed bicycle: in a super-high gear, spinning the wheel backward by hand feels almost locked solid, whereas in a low gear, the wheel spins freely and absorbs bumps easily. Electric motors on robots face the exact same physics—except gear ratio $N$ magnifies the rotor’s effective inertia by **$N^2$** (squared!!), which completely transformed modern humanoid hardware design!',
      mentalModel:
        'Old humanoids (ASIMO, early HRP) used 100:1 harmonic drives: strong and super precise, but with **$100^2 = 10{,}000\\times$ reflected rotor inertia**, their legs behaved like rigid steel battering rams that shattered gear teeth on a sudden drop! Modern humanoids (Unitree G1/H1, MIT Cheetah, Agility Digit) use wide, flat pancake motors with low **6:1 to 10:1 Quasi-Direct Drives (QDD)**—making the legs naturally backdrivable, impact-proof, and able to sense foot forces directly from motor current!',
      whyNow:
        'Software cannot fix bad hardware physics. Understanding reflected inertia $N^2 I_{\\text{rotor}}$ and torque density explains why modern dynamic humanoids suddenly started doing backflips and surviving kicks.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why does reflected inertia scale with $N^2$ instead of $N$? Follow the chain twice: accelerating the output leg by $\\ddot{q}$ forces the motor rotor to accelerate $N$ times faster ($\\ddot{\\theta}_m = N\\ddot{q}$), requiring rotor torque $I_{\\text{rotor}}(N\\ddot{q})$. Then the gearbox multiplies THAT torque BACK up by ANOTHER factor of $N$ at the output shaft—giving $\\tau = N \\cdot I_{\\text{rotor}}(N\\ddot{q}) = (N^2 I_{\\text{rotor}})\\ddot{q}$!',
        symbols: [
          { sym: 'N', reads: '“gear reduction ratio”', meaning: 'How many motor turns produce 1 joint turn (e.g., $N = 8$ for a QDD leg vs. $N = 100$ for a harmonic factory arm).' },
          { sym: 'I_{\\text{reflected}} = N^2 I_{\\text{rotor}}', reads: '“reflected rotor inertia”', meaning: 'How heavy the motor’s spinning magnets feel when an external impact hits the foot or hand!' },
          { sym: '\\eta', reads: '“eta (gearbox efficiency)”', meaning: 'Fraction of power surviving friction (typically 92%–97% for single-stage planetary QDD vs. 70%–85% for high-ratio drives).' },
        ],
      },
      {
        plainEnglish:
          'While QDD rotary motors excel at hips and shoulders (fast, backdrivable, impact-safe), knees and ankles carry huge continuous static loads when squatting or climbing stairs. That’s why Tesla Optimus and Figure use **linear planetary roller-screw actuators** in legs and forearms—packaging huge force inside slender calf muscles via four-bar linkages!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Comparing a 100:1 Harmonic Drive vs. an 8:1 QDD on a Sudden Foot Impact',
      setup:
        'Take a compact brushless motor with rotor inertia $I_{\\text{rotor}} = 1.0 \\times 10^{-4}\\,\\text{kg}\\cdot\\text{m}^2$ driving a 3 kg humanoid lower leg whose own physical link inertia is $I_{\\text{link}} = 0.08\\,\\text{kg}\\cdot\\text{m}^2$.',
      steps: [
        {
          label: 'Step 1 — Compute reflected inertia for a 100:1 Harmonic Drive',
          detail: '$I_{\\text{reflected}} = 100^2 \\times 10^{-4} = 1.00\\,\\text{kg}\\cdot\\text{m}^2$. Look at that: the tiny rotor feels **12.5× heavier than the entire physical leg** (1.00 vs. 0.08)! Stepping onto an unseen brick generates an instant shockwave that can strip the gears.',
        },
        {
          label: 'Step 2 — Compute reflected inertia for an 8:1 QDD actuator',
          detail: '$I_{\\text{reflected}} = 8^2 \\times 10^{-4} = 0.0064\\,\\text{kg}\\cdot\\text{m}^2$—less than **8% of the leg’s own inertia**! The leg feels nearly transparent and cushions impacts cleanly.',
        },
        {
          label: 'Step 3 — Check torque trade-off',
          detail: 'To match output torque at 8:1 instead of 100:1, the QDD uses a wider-radius “pancake” stator (since motor torque scales with $r^2 L$, doubling stator radius quadruples torque for the same copper!).',
        },
      ],
      takeaway:
        'Low gear ratio ($N \\approx 6\\text{–}12$) + wide high-torque pancake motor = **Quasi-Direct Drive (QDD)**, the hardware breakthrough powering today’s agile humanoids.',
    },
    misconception: {
      myth: '“A higher gear ratio always makes a humanoid stronger and better at walking.”',
      reality:
        'No! While high gear ratios boost static stall torque, $N^2$ reflected inertia destroys backdrivability, slows down swing-leg speed, adds friction that ruins current-based torque sensing, and makes feet shatter gear teeth on unmodeled ground impacts.',
    },
  },

  'rob-09-pid-impedance': {
    prereqAnchor: 'Mass-spring-damper ODEs ($m\\ddot{x} + b\\dot{x} + kx = F$) & basic calculus',
    bridge: {
      fromWhatYouKnow:
        'In 1st-year physics or differential equations, you solved the **damped harmonic oscillator** (a mass on a spring with a shock absorber). A **PD joint controller** literally programs a *virtual software spring* ($K_p$) and a *virtual shock absorber* ($K_d$) into an electric motor—letting you dial whether a humanoid’s arm feels like a stiff steel beam or a gentle human hug!',
      mentalModel:
        'Look at $\\tau = K_p(q^* - q) - K_d\\dot{q} + g(q)$: the first term pulls the joint toward target $q^*$ like a rubber band of stiffness $K_p$; the second term opposes motion like moving through honey ($K_d$) to stop ringing; and $+g(q)$ proactively pre-cancels the arm’s own weight so the rubber band doesn’t have to sag under gravity!',
      whyNow:
        'Even the most advanced Deep RL walking policy (Ch. 16) outputs target angles $q^*$ at 50 Hz that are tracked by this exact PD spring-damper law running at 1,000 Hz on the motor drivers!',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Tuning $K_p$ and $K_d$ isn’t guesswork—it’s the exact damping ratio $\\zeta$ from sophomore ODEs! If $\\zeta < 1$ (too little $K_d$), the limb overshoots and rings like a plucked guitar string; if $\\zeta > 1$ (too much $K_d$), it oozes sluggishly; right at **critical damping** ($\\zeta = 1$, i.e. $K_d \\approx 2\\sqrt{K_p I}$), the joint snaps crisply to target in minimum time with zero overshoot!',
        symbols: [
          { sym: 'K_p', reads: '“proportional gain (virtual stiffness)”', meaning: 'Spring constant in $\\text{N}\\cdot\\text{m}/\\text{rad}$. High $K_p$ = rigid position tracking; low $K_p$ = compliant, safe interaction.' },
          { sym: 'K_d', reads: '“derivative gain (virtual damping)”', meaning: 'Shock absorber in $\\text{N}\\cdot\\text{m}\\cdot\\text{s}/\\text{rad}$. Dissipates kinetic energy to prevent ringing.' },
          { sym: 'g(q)', reads: '“gravity compensation feedforward”', meaning: 'Exact torque needed to hold the arm’s weight at current pose $q$—eliminates steady-state gravity sag without needing a slow integral $K_i$ term!' },
          { sym: '\\zeta', reads: '“zeta (damping ratio)”', meaning: 'Dimensionless stability dial: $\\zeta < 1$ oscillates, $\\zeta = 1$ critically damped (sweet spot), $\\zeta > 1$ sluggish.' },
        ],
      },
      {
        plainEnglish:
          'Sometimes you don’t care about individual shoulder/elbow angles—you want the *hand itself* to feel like a soft 3D spring in Cartesian room coordinates (e.g., wiping a window without smashing through the glass!). **Operational-Space Control (OSC)** simply writes a Cartesian spring-damper $F = K_x(x^* - x) - D_x\\dot{x}$ at the hand and maps it cleanly to motor torques via $\\tau = J^T F + g(q)$!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Calculating Gravity Sag Without g(q) & Tuning Critical Damping',
      setup:
        'A horizontal humanoid shoulder holds an arm requiring gravity torque $g(q) = 20\\,\\text{N}\\cdot\\text{m}$, with effective inertia $I = 0.25\\,\\text{kg}\\cdot\\text{m}^2$ and stiffness $K_p = 100\\,\\text{N}\\cdot\\text{m/rad}$.',
      steps: [
        {
          label: 'Step 1 — Find the steady-state sag WITHOUT gravity compensation $g(q)$',
          detail: 'At rest ($\\dot{q} = 0$), the virtual spring must carry gravity alone: $K_p(q^* - q) = 20 \\implies e_{\\text{ss}} = 20 / 100 = 0.20\\,\\text{rad} \\approx 11.5^\\circ$ of ugly downward droop! Adding $+g(q)$ drops sag instantaneously to $0.0^\\circ$.',
        },
        {
          label: 'Step 2 — Compute the exact critically damped gain $K_d$ ($\\zeta = 1$)',
          detail: 'Ignoring tiny natural friction ($b \\approx 0$), set $\\zeta = \\frac{K_d}{2\\sqrt{K_p I}} = 1 \\implies K_d = 2\\sqrt{100 \\times 0.25} = 2\\sqrt{25} = 10\\,\\text{N}\\cdot\\text{m}\\cdot\\text{s/rad}$.',
        },
        {
          label: 'Step 3 — Test what happens if someone bumps the arm',
          detail: 'With $K_p = 100$ and $K_d = 10$, a 10 N push at a 0.5 m lever ($5\\,\\text{N}\\cdot\\text{m}$) gently deflects the arm by $5/100 = 0.05\\,\\text{rad}$ ($2.9^\\circ$) and smoothly returns without oscillation!',
        },
      ],
      takeaway:
        'Never crank $K_p$ to infinity to fight gravity—add $+g(q)$ feedforward and set $K_d = 2\\sqrt{K_p I}$ for crisp, compliant, rock-solid control.',
    },
    misconception: {
      myth: '“Making a humanoid’s joints as stiff as possible (huge $K_p$) always makes it walk and manipulate better.”',
      reality:
        'Dangerous myth! Ultra-stiff joints slam violently into uneven floors (bouncing the robot off balance!), shatter fragile objects on contact, and amplify encoder noise into high-frequency motor buzz. Compliant **impedance control** is why humans (and modern RL policies) walk gracefully over gravel.',
    },
  },
};
