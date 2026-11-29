/**
 * Humanoid Robotics Curriculum — Parts I to III (Spatial Math, Kinematics, Dynamics & Control)
 */

export const ROBOTICS_TRACKS_PART_1 = [
  {
    id: 'rob-part-1',
    numeral: 'I',
    title: 'Spatial Mathematics & Rigid Bodies',
    level: 'Scratch',
    subtitle: '3D rotations, unit quaternions, homogeneous transforms SE(3), and screw theory from first principles.',
    chapters: [
      {
        id: 'rob-01-so3-quaternions',
        number: 1,
        title: '3D Rotations, SO(3) & Quaternions',
        subtitle: 'Why Euler angles hit gimbal lock—and how unit quaternions represent smooth 3D torso and limb orientations.',
        duration: '20 min',
        difficulty: 'Scratch',
        prerequisites: [],
        widget: 'rob-rotation',
        labMode: 'balance',
        objectives: [
          'Verify the orthogonality and right-handedness conditions of rotation matrices $R \\in SO(3)$.',
          'Explain why Euler roll-pitch-yaw angles suffer gimbal lock at $\\pm 90^\\circ$ pitch.',
          'Represent 3D rotations with singularity-free unit quaternions $q = \\cos(\\theta/2) + \\hat{\\omega}\\sin(\\theta/2)$.',
        ],
        sections: [
          {
            heading: 'Rotation Matrices on SO(3)',
            paragraphs: [
              'Every rigid link of a humanoid—pelvis, thigh, shin, forearm—has a local coordinate frame attached to it. To express a vector measured in the robot’s torso frame inside the world frame, we multiply by a $3 \\times 3$ rotation matrix $R$ belonging to the Special Orthogonal group $SO(3)$:',
            ],
            equation: 'SO(3) = \\big\\{ R \\in \\mathbb{R}^{3\\times 3} \\;:\\; R^T R = I, \\;\\det(R) = +1 \\big\\}',
            aside: {
              label: 'Columns Are Axes',
              text: 'The three columns of R are literally the unit X, Y, Z axes of the limb frame written in world coordinates. Because R is orthogonal, inverting a rotation costs zero matrix inversion—just transpose: R⁻¹ = Rᵀ!',
            },
          },
          {
            heading: 'Gimbal Lock & Unit Quaternions',
            paragraphs: [
              'Euler angles (Roll–Pitch–Yaw) pack a 3D rotation into 3 intuitive numbers, but when pitch reaches $\\pm 90^\\circ$, the roll and yaw axes align collinearly—costing a full degree of freedom (**gimbal lock**) and causing wild joint spikes during acrobatic or overhead motions.',
              'Modern humanoid flight/balance controllers (Atlas, Figure, Unitree, Tesla Optimus) instead store floating-base orientation as a **unit quaternion** $q = (w, x, y, z)$ with $\\|q\\| = 1$ (notice the same half-angle $\\theta/2$ geometry as a qubit on the Bloch sphere!):',
            ],
            equation: 'q = \\cos\\!\\left(\\frac{\\theta}{2}\\right) + \\sin\\!\\left(\\frac{\\theta}{2}\\right)\\big(\\omega_x i + \\omega_y j + \\omega_z k\\big), \\qquad \\|q\\|^2 = 1',
          },
        ],
        checks: [
          {
            id: 'rq1-1',
            prompt: 'Why is the inverse of any 3D rotation matrix R ∈ SO(3) computationally trivial?',
            options: [
              'Because R is diagonal.',
              'Because R is orthogonal (RᵀR = I), so R⁻¹ = Rᵀ.',
              'Because det(R) = 0.',
              'Because rotations commute.',
            ],
            answerIndex: 1,
            explanation: 'Orthogonality RᵀR = I guarantees R⁻¹ = Rᵀ—meaning inverting a frame orientation is simply transposing 9 numbers.',
          },
          {
            id: 'rq1-2',
            prompt: 'What happens during Euler-angle gimbal lock when a humanoid’s pitch hits 90°?',
            options: [
              'The actuators run out of battery.',
              'Roll and yaw axes align, losing one rotational degree of freedom.',
              'The determinant becomes −1.',
              'Quaternions lose unit norm.',
            ],
            answerIndex: 1,
            explanation: 'At ±90° pitch, the first and third rotation axes become parallel, collapsing 3D rotational control into a 2D plane.',
          },
        ],
        flashcards: [
          {
            front: 'What two equations define the rotation group SO(3)?',
            back: 'RᵀR = I (preserves lengths/angles) and det(R) = +1 (right-handed, excludes mirror reflections).',
          },
          {
            front: 'How do unit quaternions q and −q relate in 3D space?',
            back: 'They represent the exact same 3D orientation (SU(2) / S³ is a double cover of SO(3)).',
          },
        ],
      },
      {
        id: 'rob-02-se3-transforms',
        number: 2,
        title: 'Homogeneous Transforms SE(3) & Chains',
        subtitle: 'Combining 3D rotation and translation into a single 4×4 matrix to chain frames from foot to fingertips.',
        duration: '20 min',
        difficulty: 'Scratch',
        prerequisites: ['rob-01-so3-quaternions'],
        labMode: 'balance',
        objectives: [
          'Construct $4\\times 4$ homogeneous transformation matrices $T \\in SE(3)$.',
          'Chain transforms along a serial limb $T_{0n} = T_{01} T_{12} \\cdots T_{n-1,n}$.',
          'Compute the analytical inverse $T^{-1}$ without generic $4\\times 4$ Gaussian elimination.',
        ],
        sections: [
          {
            heading: 'Unifying Rotation and Translation on SE(3)',
            paragraphs: [
              'A rigid link both rotates ($R \\in SO(3)$) and translates ($p \\in \\mathbb{R}^3$). Embedding both inside a $4 \\times 4$ **homogeneous transformation matrix** $T \\in SE(3)$ turns repeated frame shifts into clean matrix multiplication:',
            ],
            equation: 'T_{ab} = \\begin{pmatrix} R_{ab} & p_{ab} \\\\ 0 & 1 \\end{pmatrix} \\in SE(3), \\qquad T_{ab}^{-1} = \\begin{pmatrix} R_{ab}^T & -R_{ab}^T p_{ab} \\\\ 0 & 1 \\end{pmatrix}',
            aside: {
              label: 'Subscript Cancellation Rule',
              text: 'Write transforms with explicit frame subscripts: $T_{\\text{world,hand}} = T_{\\text{world,pelvis}} \\cdot T_{\\text{pelvis,torso}} \\cdot T_{\\text{torso,shoulder}} \\cdot T_{\\text{shoulder,hand}}$. Adjacent matching subscripts cancel visually like fractions!',
            },
          },
          {
            heading: 'Frame Composition Order Matters',
            paragraphs: [
              'Because 3D rigid-body motions do NOT commute ($T_1 T_2 \\neq T_2 T_1$), multiplying on the **right** applies a motion expressed in the moving *body frame*, whereas multiplying on the **left** applies a motion in the fixed *world frame*. Getting this convention right eliminates 90% of bugs in kinematics and perception pipelines.',
            ],
          },
        ],
        checks: [
          {
            id: 'rq2-1',
            prompt: 'Given T = [R, p; 0, 1] ∈ SE(3), what is the translation component of T⁻¹?',
            options: ['−p', 'Rᵀp', '−Rᵀp', 'Rp'],
            answerIndex: 2,
            explanation: 'Multiplying [R, p; 0, 1] by [Rᵀ, −Rᵀp; 0, 1] gives [R Rᵀ, −R Rᵀ p + p; 0, 1] = I₄.',
          },
          {
            id: 'rq2-2',
            prompt: 'To apply a rotation defined in the robot hand’s own local body frame, on which side of T_world,hand do you multiply?',
            options: ['On the right', 'On the left', 'Either side (they commute)', 'By transposing T'],
            answerIndex: 0,
            explanation: 'Post-multiplication (right) expresses the incremental motion in the current local body frame; pre-multiplication (left) acts in the fixed world frame.',
          },
        ],
        flashcards: [
          {
            front: 'Write the analytical inverse of T = [R, p; 0, 1] ∈ SE(3).',
            back: 'T⁻¹ = [Rᵀ, −Rᵀp; 0, 1].',
          },
          {
            front: 'Left-multiply vs. right-multiply in SE(3)?',
            back: 'Left-multiply applies a transform in the fixed world frame; right-multiply applies it in the moving local body frame.',
          },
        ],
      },
      {
        id: 'rob-03-twists-screws',
        number: 3,
        title: 'Twists, Wrenches & Screw Theory',
        subtitle: 'Product of Exponentials (PoE): describing every humanoid joint with a single geometric screw axis.',
        duration: '22 min',
        difficulty: 'Foundations',
        prerequisites: ['rob-02-se3-transforms'],
        labMode: 'ik',
        objectives: [
          'Combine angular and linear velocity into a 6D spatial twist $\\mathcal{V} = (\\omega, v) \\in \\mathbb{R}^6$.',
          'Apply the Product of Exponentials (PoE) forward kinematics formula.',
          'Relate spatial wrenches $\\mathcal{F} = (m, f)$ to joint torques via virtual work $\\tau = J^T \\mathcal{F}$.',
        ],
        sections: [
          {
            heading: 'Chasles’ Theorem & Product of Exponentials',
            paragraphs: [
              'Every rigid-body motion can be achieved by rotating and translating along a single screw axis $\\mathcal{S} = (\\omega, v) \\in \\mathbb{R}^6$. Instead of error-prone Denavit–Hartenberg link-frame conventions, modern robotics libraries (Pinocchio, Drake, MuJoCo) use Brockett’s **Product of Exponentials (PoE)** formula:',
            ],
            equation: 'T(\\theta) = e^{[\\mathcal{S}_1]\\theta_1} e^{[\\mathcal{S}_2]\\theta_2} \\cdots e^{[\\mathcal{S}_n]\\theta_n} M',
            aside: {
              label: 'Zero Frame Ambiguity',
              text: 'PoE needs ONLY the home pose M (when all joint angles θ = 0) and each joint’s screw axis Sᵢ in the base frame—making humanoid kinematic trees dramatically cleaner than classical DH tables.',
            },
          },
          {
            heading: 'Wrenches & The Duality of Forces and Velocities',
            paragraphs: [
              'Just as angular and linear velocities pair into a 6D **twist** $\\mathcal{V} = (\\omega, v)$, 3D torque and force pair into a 6D **wrench** $\\mathcal{F} = (m, f)$. Conservation of mechanical power $\\mathcal{F}^T \\mathcal{V} = \\tau^T \\dot{q}$ yields the most famous static duality equation in all of robotics:',
            ],
            equation: '\\mathcal{V} = J(q)\\dot{q} \\quad \\Longleftrightarrow \\quad \\tau = J(q)^T \\mathcal{F}',
          },
        ],
        checks: [
          {
            id: 'rq3-1',
            prompt: 'If a humanoid hand pushes against a door with spatial wrench ℱ, what joint torques τ are required to sustain it statically?',
            options: ['τ = J ℱ', 'τ = J⁻¹ ℱ', 'τ = Jᵀ ℱ', 'τ = (Jᵀ)⁻¹ ℱ'],
            answerIndex: 2,
            explanation: 'By conservation of virtual work (τᵀ δq = ℱᵀ δx = ℱᵀ J δq), static joint torques satisfy τ = Jᵀ ℱ.',
          },
          {
            id: 'rq3-2',
            prompt: 'In the Product of Exponentials formula $T(\\theta) = e^{[\\mathcal{S}_1]\\theta_1} \\cdots e^{[\\mathcal{S}_n]\\theta_n} M$, what does $M$ represent?',
            options: [
              'The joint mass matrix',
              'The end-effector pose SE(3) when all joint angles are zero',
              'The motor gear ratio',
              'The friction cone',
            ],
            answerIndex: 1,
            explanation: 'Setting θ₁ = ⋯ = θₙ = 0 reduces every matrix exponential to I₄, leaving T(0) = M (the home configuration).',
          },
        ],
        flashcards: [
          {
            front: 'Write the velocity-torque Jacobian duality.',
            back: 'End-effector velocity: 𝒱 = J(q) q̇. Required static joint torque for wrench ℱ: τ = J(q)ᵀ ℱ.',
          },
          {
            front: 'What are the 6 components of a spatial twist 𝒱 and a spatial wrench ℱ?',
            back: 'Twist 𝒱 = (ω, v) [angular & linear velocity]; Wrench ℱ = (m, f) [moment/torque & linear force].',
          },
        ],
      },
    ],
  },
  {
    id: 'rob-part-2',
    numeral: 'II',
    title: 'Kinematics & Manipulation',
    level: 'Foundations',
    subtitle: 'Floating-base humanoid trees, Jacobian inverse kinematics, singularities, and dexterous hands.',
    chapters: [
      {
        id: 'rob-04-fk-humanoid-tree',
        number: 4,
        title: 'Forward Kinematics & Humanoid Joint Trees',
        subtitle: 'How a 35-DoF floating-base URDF/MJCF tree represents pelvis, legs, torso, arms, and hands.',
        duration: '20 min',
        difficulty: 'Foundations',
        prerequisites: ['rob-03-twists-screws'],
        labMode: 'balance',
        objectives: [
          'Distinguish a fixed-base industrial arm from a floating-base humanoid ($6 + n_a$ DoF).',
          'Map a standard 6-DoF humanoid leg (3-DoF hip, 1-DoF knee, 2-DoF ankle) and 7-DoF arm.',
          'Compute whole-body Center of Mass $p_{\\text{CoM}} = \\frac{1}{M}\\sum_i m_i p_i(q)$.',
        ],
        sections: [
          {
            heading: 'The Floating Base: Why Humanoids Are Underactuated',
            paragraphs: [
              'Unlike a factory robot bolted to concrete, a humanoid’s pelvis floats freely in 3D space with **6 unactuated degrees of freedom** (3 position + 3 orientation). Its generalized coordinate vector $q$ combines the floating base $q_b \\in SE(3)$ with $n_a$ actuated motor joints (typically 28–40 DoF):',
            ],
            equation: 'q = \\begin{pmatrix} p_{\\text{base}} \\\\ q_{\\text{quat}} \\\\ q_{\\text{joints}} \\end{pmatrix}, \\qquad p_{\\text{CoM}}(q) = \\frac{1}{M} \\sum_{i=1}^{N_{\\text{links}}} m_i\\, p_i(q)',
            aside: {
              label: 'Anatomy of a 6-DoF Leg',
              text: 'Every modern bipedal leg needs at least 6 DoF (Hip Yaw–Roll–Pitch, Knee Pitch, Ankle Pitch–Roll) so the foot can achieve an arbitrary 3D position AND 3D orientation on sloped or uneven terrain.',
            },
          },
          {
            heading: 'URDF & MuJoCo Kinematic Trees',
            paragraphs: [
              'In robotics simulators (MuJoCo MJCF, Isaac Lab USD, ROS URDF), the humanoid is stored as a directed tree rooted at the pelvis. Traversing from root to leaves computes every link pose, Center of Mass, and contact foot frame in microseconds—enabling 1,000 Hz whole-body control loops.',
            ],
          },
        ],
        checks: [
          {
            id: 'rq4-1',
            prompt: 'Why does a humanoid leg typically require at least 6 actuated degrees of freedom?',
            options: [
              'To double battery life.',
              'To position AND orient the foot freely in all 6 spatial dimensions (SE(3)) relative to the pelvis.',
              'Because knees have 3 DoF.',
              'To avoid using an IMU.',
            ],
            answerIndex: 1,
            explanation: 'Arbitrary foot placement on uneven or sloped ground requires 3 positional + 3 orientational DoF = 6 DoF per leg.',
          },
          {
            id: 'rq4-2',
            prompt: 'How many unactuated degrees of freedom does a humanoid’s floating pelvis have in 3D space?',
            options: ['2', '3', '6', '12'],
            answerIndex: 2,
            explanation: 'A free rigid body in 3D has 3 translational + 3 rotational = 6 unactuated floating-base DoF; the robot can only control them indirectly via ground contact forces.',
          },
        ],
        flashcards: [
          {
            front: 'List the 6 standard joints of a humanoid leg.',
            back: 'Hip Yaw, Hip Roll, Hip Pitch, Knee Pitch, Ankle Pitch, Ankle Roll.',
          },
          {
            front: 'Write the whole-body Center of Mass formula.',
            back: '$p_{\\text{CoM}}(q) = \\frac{1}{M} \\sum_i m_i p_i(q)$, where $M = \\sum m_i$ is total robot mass.',
          },
        ],
      },
      {
        id: 'rob-05-ik-jacobian',
        number: 5,
        title: 'Inverse Kinematics & The Geometric Jacobian',
        subtitle: 'Solving for joint angles that place a hand or foot on target—without exploding at singularities.',
        duration: '25 min',
        difficulty: 'Foundations',
        prerequisites: ['rob-04-fk-humanoid-tree'],
        widget: 'rob-ik',
        labMode: 'ik',
        objectives: [
          'Construct the geometric Jacobian $J(q) = \\partial x / \\partial q$ mapping joint rates to hand velocity.',
          'Implement Damped Least-Squares (Levenberg–Marquardt) numerical Inverse Kinematics.',
          'Diagnose kinematic singularities via Yoshikawa’s manipulability index $w = \\sqrt{\\det(J J^T)}$.',
        ],
        sections: [
          {
            heading: 'Damped Least-Squares (DLS) Inverse Kinematics',
            paragraphs: [
              'Forward kinematics asks: *given joint angles $q$, where is the hand $x$?* **Inverse Kinematics (IK)** asks the harder reverse question: *what joint angles $q$ put the hand at target $x^*$?* Because trigonometry is nonlinear and humanoid limbs are redundant, we linearize iteratively using the Jacobian $J(q)$:',
            ],
            equation: '\\Delta q = J^T \\big(J J^T + \\lambda^2 I\\big)^{-1} (x^* - x(q))',
            aside: {
              label: 'Why the Damping Term λ² I Saves Real Hardware',
              text: 'When an arm stretches completely straight (a kinematic singularity), J Jᵀ becomes singular and plain J⁺ blows up to infinite motor speeds! Adding λ² I keeps velocities smooth and bounded near singularities.',
            },
          },
          {
            heading: 'Manipulability & Workspace Boundaries',
            paragraphs: [
              'Yoshikawa’s **manipulability measure** $w(q) = \\sqrt{\\det(J(q) J(q)^T)}$ measures how easily the end-effector can move in every direction from its current posture. When $w \\to 0$ (fully extended knee or elbow), the limb loses velocity authority along the radial direction—which is why walking humanoids keep their knees slightly bent!',
            ],
          },
        ],
        checks: [
          {
            id: 'rq5-1',
            prompt: 'Why do walking humanoids keep a slight bend in their knees instead of walking with completely straight legs?',
            options: [
              'Straight knees use too much ankle torque.',
              'A fully straight knee is a kinematic singularity where vertical velocity authority vanishes and Jacobian IK blows up.',
              'Bent knees eliminate gravity.',
              'Sensors stop working at 0°.',
            ],
            answerIndex: 1,
            explanation: 'At full knee extension (q_knee = 0), the leg sits on a kinematic singularity where manipulability drops toward zero and small vertical CoM commands demand huge knee speeds.',
          },
          {
            id: 'rq5-2',
            prompt: 'What does the damping parameter λ > 0 in Damped Least-Squares IK Jᵀ(JJᵀ + λ²I)⁻¹e accomplish?',
            options: [
              'It speeds up forward kinematics.',
              'It prevents infinite joint velocity spikes near kinematic singularities.',
              'It removes the need for joint limits.',
              'It doubles link lengths.',
            ],
            answerIndex: 1,
            explanation: 'Adding λ²I ensures the inverted matrix stays strictly positive definite even when singular values of J approach zero.',
          },
        ],
        flashcards: [
          {
            front: 'Write the Damped Least-Squares (Levenberg–Marquardt) IK update step.',
            back: 'Δq = Jᵀ (J Jᵀ + λ² I)⁻¹ (x* − x(q)).',
          },
          {
            front: 'What is Yoshikawa’s manipulability index w(q)?',
            back: 'w(q) = √det(J(q) J(q)ᵀ); it vanishes at kinematic singularities.',
          },
        ],
      },
      {
        id: 'rob-06-redundancy-hands',
        number: 6,
        title: 'Redundancy, Null-Space & Dexterous Hands',
        subtitle: 'Exploiting extra degrees of freedom in 7-DoF arms and designing human-scale multi-fingered hands.',
        duration: '22 min',
        difficulty: 'Foundations',
        prerequisites: ['rob-05-ik-jacobian'],
        labMode: 'ik',
        objectives: [
          'Use null-space projection $(I - J^+ J)$ to optimize posture and avoid obstacles without moving the hand.',
          'Contrast parallel grippers vs. underactuated tendon-driven vs. linkage-driven dexterous hands.',
          'Analyze force closure and tactile sensing requirements for in-hand manipulation.',
        ],
        sections: [
          {
            heading: 'Null-Space Projection for Secondary Tasks',
            paragraphs: [
              'A 7-DoF humanoid arm has 1 extra degree of freedom beyond the 6-DoF hand pose—allowing the elbow to swivel freely while the hand stays locked on a coffee mug! Mathematically, any joint velocity projected onto the **null space** of $J$ produces zero end-effector motion ($J(I - J^+J) = 0$):',
            ],
            equation: '\\dot{q} = J^+ \\dot{x}_{\\text{hand}} + \\big(I - J^+ J\\big)\\dot{q}_{\\text{posture}}',
            aside: {
              label: 'Task Hierarchy',
              text: 'Null-space projection lets a humanoid simultaneously track a hand target (priority 1), keep joints away from mechanical stops (priority 2), and avoid colliding its elbow with a doorway (priority 3).',
            },
          },
          {
            heading: 'Dexterous Manipulation & Force Closure',
            paragraphs: [
              'Human hands pack ~27 DoF powered by forearm muscles via tendons. Humanoid hands (Shadow, Tesollo, Figure, Optimus Gen-2/3) typically pack 11–22 DoF into a compact palm using miniature tendons or four-bar linkages paired with fingertip tactile arrays (optical GelSight or piezoresistive taxels) to detect slip before an object drops.',
            ],
          },
        ],
        checks: [
          {
            id: 'rq6-1',
            prompt: 'For a 7-DoF humanoid arm holding a fixed 6-DoF hand pose, what does applying (I − J⁺J) q̇₀ do?',
            options: [
              'Moves the hand straight toward the target.',
              'Reconfigures the elbow/posture while causing zero motion of the hand.',
              'Locks all 7 motors.',
              'Eliminates gravity torque.',
            ],
            answerIndex: 1,
            explanation: 'Since J(I − J⁺J) = J − J = 0, any vector in the null space executes internal self-motion (like elbow swivel) without disturbing the primary hand task.',
          },
          {
            id: 'rq6-2',
            prompt: 'Why is tactile slip sensing critical for humanoid dexterous manipulation?',
            options: [
              'Cameras cannot see fingers.',
              'Vision alone cannot measure contact micro-forces or incipient slip inside occluded grasps.',
              'It replaces inverse kinematics.',
              'It eliminates wrist motors.',
            ],
            answerIndex: 1,
            explanation: 'During grasping, fingers occlude the contact patch; high-rate tactile/force feedback lets the controller modulate grip force before objects slip or crush.',
          },
        ],
        flashcards: [
          {
            front: 'Write the null-space projection operator for Jacobian J.',
            back: 'N = I − J⁺J, satisfying J · N = 0.',
          },
          {
            front: 'Why do humanoid arms use 7 DoF instead of 6 DoF?',
            back: 'The 7th DoF provides a 1D self-motion manifold (elbow swivel) to dodge obstacles and avoid joint limits while keeping the hand pose fixed.',
          },
        ],
      },
    ],
  },
  {
    id: 'rob-part-3',
    numeral: 'III',
    title: 'Dynamics, Actuation & Control',
    level: 'Core',
    subtitle: 'Euler–Lagrange equations, quasi-direct drive actuators, PID compliance, and operational-space control.',
    chapters: [
      {
        id: 'rob-07-euler-lagrange',
        number: 7,
        title: 'Euler–Lagrange & Floating-Base Dynamics',
        subtitle: 'The manipulator equation connecting inertia, Coriolis forces, gravity, motor torques, and ground contacts.',
        duration: '26 min',
        difficulty: 'Core',
        prerequisites: ['rob-06-redundancy-hands'],
        labMode: 'balance',
        objectives: [
          'Derive the rigid-body manipulator equation from the Lagrangian $\\mathcal{L} = T - V$.',
          'Interpret each term of $M(q)\\ddot{q} + C(q,\\dot{q})\\dot{q} + g(q) = S^T\\tau + J_c^T f_c$.',
          'Contrast $O(n)$ Recursive Newton–Euler (RNEA) inverse dynamics with Articulated Body (ABA) forward dynamics.',
        ],
        sections: [
          {
            heading: 'The Master Equation of Humanoid Dynamics',
            paragraphs: [
              'Applying the Euler–Lagrange principle $\\frac{d}{dt}\\frac{\\partial\\mathcal{L}}{\\partial\\dot{q}} - \\frac{\\partial\\mathcal{L}}{\\partial q} = Q$ to kinetic energy $T = \\frac{1}{2}\\dot{q}^T M(q)\\dot{q}$ minus potential energy $V(q)$ produces the universal floating-base equation of motion:',
            ],
            equation: 'M(q)\\ddot{q} + C(q,\\dot{q})\\dot{q} + g(q) = S^T \\tau + J_c(q)^T f_c',
            aside: {
              label: 'Selection Matrix Sᵀ',
              text: 'Because the first 6 floating-base rows have NO motors attached, $S = [0_{n \\times 6},\\; I_n]$ maps motor torques $\\tau$ only onto the actuated joints—meaning the torso can ONLY accelerate by pushing against the ground via $J_c^T f_c$!',
            },
          },
          {
            heading: 'Fast O(n) Dynamics Algorithms (RNEA & ABA)',
            paragraphs: [
              'Naively assembling $M(q)$ symbolically for a 35-DoF humanoid is far too slow for 1 kHz control. Featherstone’s **Recursive Newton–Euler Algorithm (RNEA)** computes inverse dynamics $\\tau = \\mathrm{RNEA}(q, \\dot{q}, \\ddot{q})$ in $O(n)$ operations (~15 microseconds in C++ Pinocchio), while the **Articulated Body Algorithm (ABA)** computes forward accelerations $\\ddot{q}$ in $O(n)$ for physics simulation.',
            ],
          },
        ],
        checks: [
          {
            id: 'rq7-1',
            prompt: 'In the floating-base dynamics equation M q̈ + C q̇ + g = Sᵀτ + J_cᵀ f_c, why is the selection matrix Sᵀ present?',
            options: [
              'To scale torques into watts.',
              'Because the 6 floating-base pelvis coordinates are unactuated—motors act only on internal joints.',
              'To add viscous friction.',
              'To invert M(q).',
            ],
            answerIndex: 1,
            explanation: 'Sᵀ places zeros in the 6 unactuated floating-base rows; net linear and angular momentum can change only via external contact wrenches f_c.',
          },
          {
            id: 'rq7-2',
            prompt: 'What is the time complexity of Featherstone’s RNEA inverse-dynamics algorithm for an n-DoF humanoid?',
            options: ['O(1)', 'O(n)', 'O(n³)', 'O(2ⁿ)'],
            answerIndex: 1,
            explanation: 'RNEA performs one outward velocity/acceleration pass and one inward force/torque pass along the kinematic tree, scaling strictly linearly as O(n).',
          },
        ],
        flashcards: [
          {
            front: 'Write the floating-base humanoid equation of motion.',
            back: 'M(q)q̈ + C(q,q̇)q̇ + g(q) = Sᵀτ + J_c(q)ᵀf_c.',
          },
          {
            front: 'RNEA vs. ABA: what does each compute?',
            back: 'RNEA solves inverse dynamics (q, q̇, q̈ → τ); ABA solves forward dynamics (q, q̇, τ → q̈), both in O(n).',
          },
        ],
      },
      {
        id: 'rob-08-actuators',
        number: 8,
        title: 'Actuators: QDD, Harmonic & Linear Drives',
        subtitle: 'Reflected inertia N²I_m, backdrivability, torque density—why modern humanoids run on Quasi-Direct Drives.',
        duration: '22 min',
        difficulty: 'Core',
        prerequisites: ['rob-07-euler-lagrange'],
        labMode: 'balance',
        objectives: [
          'Calculate output torque $\\tau = N \\eta \\tau_m$ and reflected rotor inertia $I_{\\text{ref}} = N^2 I_m$.',
          'Explain why low-ratio Quasi-Direct Drives (QDD, $N \\approx 6\\text{–}12$) survive impacts better than 100:1 harmonic drives.',
          'Compare rotary planetary QDDs vs. inverted roller-screw linear actuators (used in Tesla Optimus & Atlas).',
        ],
        sections: [
          {
            heading: 'The N² Reflected Inertia Trap',
            paragraphs: [
              'An electric motor spins fast with modest torque, so gearboxes multiply torque by gear ratio $N$: $\\tau_{\\text{out}} = N \\tau_m$. However, kinetic energy of the spinning rotor scales with $\\dot{\\theta}_m^2 = (N\\dot{q})^2$, so the rotor’s **reflected inertia** seen at the joint explodes quadratically:',
            ],
            equation: '\\tau_{\\text{out}} = N \\eta \\tau_m, \\qquad I_{\\text{reflected}} = N^2 I_{\\text{rotor}}',
            aside: {
              label: 'The QDD Revolution',
              text: 'A 100:1 harmonic drive amplifies rotor inertia by 10,000×—turning the joint into a rigid brick that shatters gear teeth on footstep impacts! A 9:1 Quasi-Direct Drive amplifies inertia by only 81×, enabling natural shock absorption and proprioceptive torque sensing via motor current.',
            },
          },
          {
            heading: 'Rotary QDD vs. Linear Roller-Screw Actuators',
            paragraphs: [
              'Modern humanoids blend two actuation styles: **Quasi-Direct Drives** (large-diameter pancake BLDC motors + single-stage planetary gears, e.g., Unitree G1/H1) excel in dynamic agility, backdrivability, and low cost; **Planetary Roller-Screw Linear Actuators** (push-rods acting like biological muscles across knees and ankles, e.g., Optimus & Agility Digit) deliver huge holding force density while packing heavy motor mass higher up the thigh to minimize distal leg inertia.',
            ],
          },
        ],
        checks: [
          {
            id: 'rq8-1',
            prompt: 'If you increase a joint’s gearbox ratio N by a factor of 10×, by how much does its reflected rotor inertia increase?',
            options: ['10×', '20×', '100×', '1000×'],
            answerIndex: 2,
            explanation: 'Reflected inertia scales quadratically as N² I_rotor, so 10× higher gear ratio increases reflected inertia by 10² = 100×.',
          },
          {
            id: 'rq8-2',
            prompt: 'Why do humanoid designers place heavy knee/ankle actuator mass high up in the thigh or hip?',
            options: [
              'To keep wiring shorter.',
              'To minimize distal leg inertia so the swing leg can accelerate rapidly for fast walking and push recovery.',
              'Motors overheat near the floor.',
              'To maximize reflected inertia.',
            ],
            answerIndex: 1,
            explanation: 'Lighter lower legs reduce rotational inertia (∑ m r²), dramatically cutting swing-leg torque demand and impact impulse at heel strike.',
          },
        ],
        flashcards: [
          {
            front: 'Write the formula for reflected rotor inertia across gear ratio N.',
            back: '$I_{\\text{reflected}} = N^2 I_{\\text{rotor}}$.',
          },
          {
            front: 'What makes a Quasi-Direct Drive (QDD) backdrivable?',
            back: 'A high-torque-density pancake BLDC motor paired with a low gear ratio (N ≈ 6–12) keeps reflected inertia and gearbox friction tiny, letting external forces turn the motor smoothly.',
          },
        ],
      },
      {
        id: 'rob-09-pid-impedance',
        number: 9,
        title: 'PID, Impedance & Operational-Space Control',
        subtitle: 'Making stiff metal joints behave like compliant virtual springs and dampers during contact.',
        duration: '24 min',
        difficulty: 'Core',
        prerequisites: ['rob-08-actuators'],
        widget: 'rob-pid',
        labMode: 'balance',
        objectives: [
          'Tune proportional ($K_p$), derivative ($K_d$), and integral ($K_i$) gains for critically damped response.',
          'Add gravity compensation $\\tau = K_p(q^* - q) - K_d\\dot{q} + g(q)$ to eliminate steady-state sag.',
          'Contrast stiff position control with compliant Cartesian impedance control during human interaction.',
        ],
        sections: [
          {
            heading: 'PD + Gravity Compensation & Impedance Control',
            paragraphs: [
              'Pure position control tries to crush anything in its way—dangerous around humans and fragile objects. Hogan’s **impedance control** instead commands motor torque to mimic a programmable virtual spring-damper in joint space or task space:',
            ],
            equation: '\\tau = K_p(q^* - q) - K_d \\dot{q} + g(q), \\qquad \\zeta = \\frac{K_d + b}{2\\sqrt{K_p I}}',
            aside: {
              label: 'Critical Damping (ζ = 1)',
              text: 'Too little K_d (ζ < 1) causes ringing and overshoot; too much K_d (ζ > 1) makes the limb sluggish; ζ ≈ 1 gives the fastest snap to target with zero oscillation.',
            },
          },
          {
            heading: 'Operational-Space Control (OSC)',
            paragraphs: [
              'Instead of tuning springs at individual joints, Khatib’s **Operational-Space Control** shapes compliance directly at the hand or foot in Cartesian space ($\\tau = J^T(K_x(x^* - x) - D_x\\dot{x}) + g(q)$)—allowing a humanoid to stay rock-stiff downward while wiping a table yet soft sideways to conform to curved surfaces.',
            ],
          },
        ],
        checks: [
          {
            id: 'rq9-1',
            prompt: 'In a PD joint controller τ = K_p(q* − q) − K_d q̇, why does a horizontal humanoid arm sag slightly below q* without g(q) or K_i?',
            options: [
              'Derivative gain pulls it down.',
              'A nonzero steady-state position error (q* − q) is needed to generate the static torque balancing gravity.',
              'Encoders drift every second.',
              'K_p cannot exceed 10.',
            ],
            answerIndex: 1,
            explanation: 'At rest (q̇ = 0), τ = K_p(q* − q) must equal gravity torque g(q), forcing steady sag e_ss = g(q)/K_p unless gravity feedforward g(q) or integral action is added.',
          },
          {
            id: 'rq9-2',
            prompt: 'Increasing derivative gain K_d in a ringing underdamped joint primarily:',
            options: [
              'Increases oscillation overshoot.',
              'Adds virtual damping that suppresses overshoot and stabilizes motion.',
              'Reduces steady-state gravity torque.',
              'Changes the target angle.',
            ],
            answerIndex: 1,
            explanation: 'K_d acts like a viscous shock absorber opposing velocity q̇, raising the damping ratio ζ.',
          },
        ],
        flashcards: [
          {
            front: 'Write the PD + gravity compensation control law.',
            back: 'τ = K_p(q* − q) − K_d q̇ + g(q).',
          },
          {
            front: 'What is the core idea of Cartesian impedance control?',
            back: 'Rather than enforcing rigid positions, regulate the dynamic spring-damper relationship between contact force and displacement at the end-effector.',
          },
        ],
      },
    ],
  },
];
