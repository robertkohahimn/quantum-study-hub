/**
 * Humanoid Robotics Curriculum — Parts IV to VI (Bipedal Locomotion, Perception/MPC, Embodied AI)
 */

export const ROBOTICS_TRACKS_PART_2 = [
  {
    id: 'rob-part-4',
    numeral: 'IV',
    title: 'Bipedal Balance & Locomotion',
    level: 'Locomotion',
    subtitle: 'Linear Inverted Pendulum dynamics, Zero-Moment Point, Capture Point recovery, and Whole-Body QP control.',
    chapters: [
      {
        id: 'rob-10-lipm-zmp',
        number: 10,
        title: 'The Linear Inverted Pendulum (LIPM) & ZMP',
        subtitle: 'Reducing a 35-DoF walking humanoid to an elegant analytical pendulum governed by the Zero-Moment Point.',
        duration: '26 min',
        difficulty: 'Locomotion',
        prerequisites: ['rob-09-pid-impedance'],
        widget: 'rob-zmp',
        labMode: 'balance',
        objectives: [
          'Derive the Linear Inverted Pendulum (LIPM) equation $\\ddot{x} = \\frac{g}{z_c}(x - p_{\\text{ZMP}})$.',
          'Compute the Zero-Moment Point (ZMP) and verify the foot support-polygon stability criterion.',
          'Explain why a humanoid can accelerate forward only by shifting its ZMP behind its Center of Mass.',
        ],
        sections: [
          {
            heading: 'LIPM Dynamics & The Zero-Moment Point',
            paragraphs: [
              'If a walking humanoid keeps its Center of Mass at roughly constant height $z_c$ with zero centroidal angular momentum, its complex 35-DoF body simplifies into Kajita’s **Linear Inverted Pendulum Model (LIPM)**—an inverted broomstick balanced atop the **Zero-Moment Point (ZMP)** (equivalent to the Center of Pressure while the foot stays flat):',
            ],
            equation: '\\ddot{x} = \\omega_0^2 \\big(x - p_{\\text{ZMP}}\\big), \\qquad \\omega_0 = \\sqrt{\\frac{g}{z_c}}, \\qquad p_{\\text{ZMP}} = x - \\frac{z_c}{g}\\ddot{x}',
            aside: {
              label: 'The Support Polygon Rule',
              text: 'Because the foot cannot pull down on the floor (unilateral contact), the ZMP MUST stay strictly inside the convex hull of the supporting feet! If required $p_{\\text{ZMP}}$ leaves the toe edge, the foot rolls and the robot tips.',
            },
          },
          {
            heading: 'Counter-Intuitive Walking Physics',
            paragraphs: [
              'Notice the minus sign in $p_{\\text{ZMP}} = x - \\frac{z_c}{g}\\ddot{x}$: to accelerate **forward** ($\\ddot{x} > 0$), you must push the Center of Pressure **backward** toward your heel—essentially letting yourself fall forward! Walking is literally controlled falling caught repeatedly by timely footsteps.',
            ],
          },
        ],
        checks: [
          {
            id: 'rq10-1',
            prompt: 'To accelerate its Center of Mass forward (ẍ > 0) from a standing stance, where must a humanoid shift its ZMP relative to x_CoM?',
            options: [
              'Ahead of x_CoM (toward the toes)',
              'Behind x_CoM (toward the heel)',
              'Directly under x_CoM',
              'Upward toward the hip',
            ],
            answerIndex: 1,
            explanation: 'Since ẍ = ω₀²(x − p_ZMP), positive forward acceleration requires x > p_ZMP, so the ZMP must shift behind the CoM toward the heel.',
          },
          {
            id: 'rq10-2',
            prompt: 'What happens if a controller demands a ZMP location outside the foot’s physical support polygon?',
            options: [
              'The floor pulls downward to stabilize the robot.',
              'The foot cannot generate that wrench—it tilts around its edge and begins to tip.',
              'The knee locks automatically.',
              'ω₀ becomes zero.',
            ],
            answerIndex: 1,
            explanation: 'Ground contact is unilateral (can only push upward). Once ZMP reaches the foot edge, the robot rotates about that edge and must swing a leg or hip to recover.',
          },
        ],
        flashcards: [
          {
            front: 'Write the Linear Inverted Pendulum (LIPM) differential equation and natural frequency ω₀.',
            back: 'ẍ = ω₀²(x − p_ZMP), where ω₀ = √(g / z_c).',
          },
          {
            front: 'What is the ZMP stability criterion for flat-foot stance?',
            back: 'p_ZMP must lie strictly inside the convex hull of ground contact points (the support polygon).',
          },
        ],
      },
      {
        id: 'rob-11-capture-point',
        number: 11,
        title: 'Capture Point (DCM) & Push Recovery',
        subtitle: 'Exactly where a humanoid must place its next footstep to come to a dead stop after a shove.',
        duration: '24 min',
        difficulty: 'Locomotion',
        prerequisites: ['rob-10-lipm-zmp'],
        labMode: 'gait',
        objectives: [
          'Factor LIPM into a stable mode and the unstable Divergent Component of Motion (DCM / Capture Point) $\\xi = x + \\dot{x}/\\omega_0$.',
          'Use the Capture Point to compute exact reactive footstep locations under push disturbances.',
          'Contrast the three human/humanoid recovery strategies: Ankle, Hip (angular momentum), and Stepping.',
        ],
        sections: [
          {
            heading: 'The Instantaneous Capture Point (DCM)',
            paragraphs: [
              'Second-order LIPM dynamics $\\ddot{x} = \\omega_0^2(x - p)$ split cleanly into two first-order systems by introducing Pratt & Englsberger’s **Capture Point** (also called the **Divergent Component of Motion**, $\\xi$):',
            ],
            equation: '\\xi = x + \\frac{\\dot{x}}{\\omega_0}, \\qquad \\dot{x} = \\omega_0(\\xi - x), \\qquad \\dot{\\xi} = \\omega_0(\\xi - p_{\\text{ZMP}})',
            aside: {
              label: 'Physical Meaning of ξ',
              text: 'The Capture Point ξ is the EXACT spot on the floor where you must step (setting $p_{\\text{ZMP}} = \\xi$) so that the robot coasts exponentially to a complete, balanced stop directly over that foot!',
            },
          },
          {
            heading: 'Ankle, Hip & Stepping Push Recovery',
            paragraphs: [
              'When shoved, a humanoid escalates through three tiers: (1) **Ankle strategy** shifts $p_{\\text{ZMP}}$ inside the current foot if $\\xi$ remains inside the sole; (2) **Hip/Lunging strategy** windmills the torso and arms to generate centroidal angular momentum $\\dot{L}_y$, expanding the effective capture region by ~10–15 cm; (3) **Stepping strategy** rapidly swings the foot out to land right on $\\xi$ (test this live in the **Robotics Lab → LIPM Gait** tab!).',
            ],
          },
        ],
        checks: [
          {
            id: 'rq11-1',
            prompt: 'For a humanoid with CoM height z_c = 0.98 m (ω₀ ≈ √10 ≈ 3.16 s⁻¹) moving forward at 1.0 m/s from x = 0, approximately where is its Instantaneous Capture Point ξ?',
            options: ['0.00 m', '0.32 m ahead', '1.00 m ahead', '3.16 m ahead'],
            answerIndex: 1,
            explanation: 'ξ = x + ẋ/ω₀ = 0 + 1.0 / 3.16 ≈ 0.316 m ahead of the current CoM.',
          },
          {
            id: 'rq11-2',
            prompt: 'In the DCM dynamics ξ̇ = ω₀(ξ − p_ZMP), what happens if the robot places its ZMP directly onto ξ?',
            options: [
              'ξ accelerates exponentially.',
              'ξ̇ = 0 so the Capture Point halts, and CoM x converges exponentially to rest over the foot.',
              'The robot jumps vertically.',
              'Gravity reverses.',
            ],
            answerIndex: 1,
            explanation: 'When p_ZMP = ξ, ξ̇ = 0 locks the capture point in place while ẋ = ω₀(ξ − x) pulls the CoM smoothly to rest at x = ξ.',
          },
        ],
        flashcards: [
          {
            front: 'Write the Instantaneous Capture Point (DCM) formula.',
            back: 'ξ = x + ẋ / ω₀, where ω₀ = √(g / z_c).',
          },
          {
            front: 'Name the three escalating push-recovery strategies of a biped.',
            back: '(1) Ankle torque / ZMP shift, (2) Hip/arm angular momentum windmilling, (3) Reactive footstep onto the Capture Point.',
          },
        ],
      },
      {
        id: 'rob-12-wbc-qp',
        number: 12,
        title: 'Whole-Body Control (WBC) & Quadratic Programming',
        subtitle: 'Solving a 1,000 Hz convex optimization problem that coordinates 35 joints, friction cones, and torque limits.',
        duration: '26 min',
        difficulty: 'Locomotion',
        prerequisites: ['rob-11-capture-point'],
        labMode: 'balance',
        objectives: [
          'Formulate Whole-Body Control as a convex Quadratic Program (QP) over $(\\ddot{q}, \\tau, f_c)$.',
          'Enforce physical constraints: full dynamics, linearized friction pyramids $|f_x|, |f_y| \\le \\mu f_z$, and actuator limits.',
          'Coordinate multiple competing tasks (CoM, torso posture, swing foot, hand manipulation) via weighted or hierarchical QPs.',
        ],
        sections: [
          {
            heading: 'Convex QP Whole-Body Control at 1 kHz',
            paragraphs: [
              'How does a humanoid balance on one foot, keep its torso level, swing its other foot cleanly over a curb, AND hold a tray without slipping? Rather than writing fragile if-else heuristics, **Whole-Body Control (WBC)** solves a small convex **Quadratic Program (QP)** every single millisecond:',
            ],
            equation: '\\min_{\\ddot{q},\\, f_c} \\; \\sum_k w_k \\big\\| J_k \\ddot{q} + \\dot{J}_k \\dot{q} - \\ddot{x}_k^{\\text{des}} \\big\\|^2 \\quad \\text{s.t.} \\quad M\\ddot{q} + h = S^T\\tau + J_c^T f_c, \\;\\; |f_{x,y}| \\le \\mu f_z, \\;\\; f_z \\ge 0',
            aside: {
              label: 'Why Linearized Friction Pyramids?',
              text: 'The exact Coulomb friction cone $\\sqrt{f_x^2 + f_y^2} \\le \\mu f_z$ is quadratic, whereas the inscribed 4-sided pyramid $|f_x| \\le \\frac{\\mu}{\\sqrt{2}} f_z$, $|f_y| \\le \\frac{\\mu}{\\sqrt{2}} f_z$ is strictly linear—letting solvers like OSQP or ProxQP solve in < 0.3 milliseconds!',
            },
          },
        ],
        checks: [
          {
            id: 'rq12-1',
            prompt: 'Why does Whole-Body QP Control enforce |f_x| ≤ μ f_z and f_z ≥ 0 on ground contact forces?',
            options: [
              'To minimize battery current.',
              'To guarantee the foot neither pulls on the ground nor slips sideways.',
              'To disable knee flexion.',
              'Because Jacobians are square.',
            ],
            answerIndex: 1,
            explanation: 'Unilateral contact forbids pulling (f_z ≥ 0), and Coulomb friction forbids tangential forces exceeding μ f_z.',
          },
          {
            id: 'rq12-2',
            prompt: 'What makes a Whole-Body Control QP solvable reliably at 1,000 Hz on an onboard CPU?',
            options: [
              'It ignores gravity.',
              'Quadratic cost + linear equality/inequality constraints make it strictly convex with a unique global optimum.',
              'It only controls 2 joints.',
              'It runs offline overnight.',
            ],
            answerIndex: 1,
            explanation: 'Convex QPs have no spurious local minima and solve deterministically in sub-millisecond time using active-set or ADMM solvers.',
          },
        ],
        flashcards: [
          {
            front: 'What are the primary constraints inside a Humanoid Whole-Body QP?',
            back: '(1) Floating-base dynamics, (2) Zero acceleration at stance feet, (3) Friction pyramid & f_z ≥ 0, (4) ZMP inside foot bounds, (5) Joint torque limits.',
          },
          {
            front: 'How does task-space acceleration relate to joint acceleration q̈?',
            back: 'ẍ = J(q) q̈ + J̇(q) q̇.',
          },
        ],
      },
    ],
  },
  {
    id: 'rob-part-5',
    numeral: 'V',
    title: 'Perception, Estimation & MPC',
    level: 'Advanced',
    subtitle: 'IMU/contact state estimation, 3D SLAM elevation mapping, and Centroidal Model Predictive Control.',
    chapters: [
      {
        id: 'rob-13-state-estimation',
        number: 13,
        title: 'Proprioception, IMU Fusion & Contact EKF',
        subtitle: 'Estimating pelvis orientation, velocity, and height at 1 kHz despite gyro drift and footstep impact shock.',
        duration: '24 min',
        difficulty: 'Advanced',
        prerequisites: ['rob-12-wbc-qp'],
        widget: 'rob-imu',
        labMode: 'gait',
        objectives: [
          'Combine high-rate gyroscopes (short-term precision, long-term drift) with accelerometers (long-term gravity reference, noisy impacts).',
          'Fuse IMU measurements with leg kinematics and foot contact switches in a Contact-Aided Extended Kalman Filter (EKF).',
          'Explain why Invariant EKF (InEKF) on matrix Lie groups improves convergence under large orientation errors.',
        ],
        sections: [
          {
            heading: 'Complementary & Kalman Sensor Fusion',
            paragraphs: [
              'No single sensor tells a humanoid its true body tilt and velocity. Integrating a gyroscope gives silky-smooth pitch over milliseconds but drifts away over seconds due to bias. An accelerometer measures true gravity downward on average, but explodes during every heel-strike impact! Blending both—via a complementary filter or an **Extended Kalman Filter (EKF)**—captures the best of each:',
            ],
            equation: '\\hat{\\theta}_k = \\alpha\\big(\\hat{\\theta}_{k-1} + \\omega_{\\text{gyro}} \\Delta t\\big) + (1 - \\alpha)\\theta_{\\text{accel}}',
            aside: {
              label: 'Leg Odometry Contact Trick',
              text: 'Whenever a foot is firmly planted on the floor ($v_{\\text{foot}} = 0$), forward kinematics from that stationary foot directly measures pelvis velocity $v_{\\text{base}} = -J_{\\text{foot}} \\dot{q}$—anchoring the EKF without needing GPS or external motion capture!',
            },
          },
        ],
        checks: [
          {
            id: 'rq13-1',
            prompt: 'Why can’t a humanoid rely solely on integrating its gyroscope to track torso pitch?',
            options: [
              'Gyroscopes only work indoors.',
              'Tiny constant gyro biases integrate over time into unbounded orientation drift.',
              'Gyroscopes are too slow.',
              'Gyroscopes measure linear acceleration.',
            ],
            answerIndex: 1,
            explanation: 'Integrating even a 0.1°/s bias causes 6° of error every minute; fusing gravity direction from the accelerometer removes long-term drift.',
          },
          {
            id: 'rq13-2',
            prompt: 'How do leg joint encoders help estimate the floating pelvis velocity in a Contact-Aided EKF?',
            options: [
              'By measuring wind speed.',
              'A planted stance foot has zero world velocity, so leg kinematics gives pelvis velocity directly.',
              'Encoders detect magnetic north.',
              'They replace the gyroscope.',
            ],
            answerIndex: 1,
            explanation: 'Knowing v_foot = 0 in the world frame turns stance-leg kinematics into a direct high-rate linear velocity sensor for the floating base.',
          },
        ],
        flashcards: [
          {
            front: 'Complementary strengths of a Gyroscope vs. Accelerometer?',
            back: 'Gyro: low high-frequency noise, suffers low-frequency drift. Accelerometer: accurate long-term gravity reference, suffers high-frequency impact shock.',
          },
          {
            front: 'Why is Invariant EKF (InEKF) popular on modern humanoids?',
            back: 'Formulating state error directly on the matrix Lie group $\\mathrm{SE}_K(3)$ makes error dynamics independent of the current state estimate, improving stability.',
          },
        ],
      },
      {
        id: 'rob-14-perception-slam',
        number: 14,
        title: '3D Perception, SLAM & Elevation Mapping',
        subtitle: 'Turning RGB-D cameras and LiDAR into real-time terrain heightmaps and collision-free footholds.',
        duration: '22 min',
        difficulty: 'Advanced',
        prerequisites: ['rob-13-state-estimation'],
        labMode: 'gait',
        objectives: [
          'Distinguish Visual-Inertial Odometry (VIO), LiDAR SLAM, and local robot-centric elevation mapping.',
          'Compute traversable footholds on stairs and stepping stones from 2.5D heightmaps.',
          'Manage sensor latency and blind spots around the robot’s own feet.',
        ],
        sections: [
          {
            heading: 'Robot-Centric Elevation Maps for Foothold Planning',
            paragraphs: [
              'To climb stairs or step over rubble, a humanoid maintains a rolling **2.5D elevation map** $h(x, y)$ centered around its pelvis, fused from head-mounted RGB-D cameras or mid-torso solid-state LiDAR at 20–60 Hz. By projecting candidate footsteps onto convex planar regions with low surface slope and safe edge clearance, the planner avoids ankle rolls on stair nosings.',
            ],
            equation: '\\nabla h(x, y) = \\begin{pmatrix} \\partial h / \\partial x \\\\ \\partial h / \\partial y \\end{pmatrix}, \\qquad \\cos\\phi_{\\text{slope}} = \\frac{1}{\\sqrt{1 + \\|\\nabla h\\|^2}}',
            aside: {
              label: 'The Self-Occlusion Challenge',
              text: 'A humanoid’s chest and knees often block its head camera from seeing directly beneath its own feet—so elevation maps rely on accurate state estimation to remember terrain seen 1 second earlier!',
            },
          },
        ],
        checks: [
          {
            id: 'rq14-1',
            prompt: 'Why is accurate proprioceptive state estimation essential for a head-mounted elevation map?',
            options: [
              'Cameras cannot measure color without encoders.',
              'The robot must transform past depth frames forward into the current frame as its body moves over terrain now occluded beneath its feet.',
              'LiDAR only works at 0 m/s.',
              'It increases camera resolution.',
            ],
            answerIndex: 1,
            explanation: 'Because the chest and thighs occlude the ground directly under the feet, the robot walks on terrain observed steps earlier, requiring drift-free odometry to register the map.',
          },
          {
            id: 'rq14-2',
            prompt: 'What geometric property of an elevation map h(x, y) identifies a flat, safe foothold?',
            options: [
              'Maximum gradient ‖∇h‖',
              'Small local surface gradient ‖∇h‖ with sufficient convex planar margin around the foot sole',
              'Zero elevation h = 0',
              'High camera exposure',
            ],
            answerIndex: 1,
            explanation: 'Flat regions have small gradient ‖∇h‖ and low curvature across the entire foot footprint, preventing edge slips.',
          },
        ],
        flashcards: [
          {
            front: 'What is a 2.5D elevation map?',
            back: 'A robot-centric 2D grid storing estimated terrain height h(x, y) and uncertainty variance σ²(x, y) at each cell.',
          },
          {
            front: 'Why combine Visual-Inertial Odometry (VIO) with leg odometry?',
            back: 'Leg odometry drifts slightly on slippery floors, while VIO anchors drift visually; fusing both delivers robust localization across textured and featureless terrain.',
          },
        ],
      },
      {
        id: 'rob-15-mpc-trajopt',
        number: 15,
        title: 'Model Predictive Control (MPC) & TrajOpt',
        subtitle: 'Looking ahead over a receding horizon to synthesize dynamic running, jumping, and whole-body motions.',
        duration: '26 min',
        difficulty: 'Advanced',
        prerequisites: ['rob-14-perception-slam'],
        labMode: 'gait',
        objectives: [
          'Formulate Centroidal Dynamics MPC optimizing future ground reaction forces over horizon $H$.',
          'Understand the receding-horizon principle: plan $H$ steps, execute 1, re-plan at 50–100 Hz.',
          'Contrast direct collocation, shooting (DDP/iLQR), and contact-implicit trajectory optimization.',
        ],
        sections: [
          {
            heading: 'Centroidal Dynamics & Receding-Horizon MPC',
            paragraphs: [
              'LIPM assumes constant CoM height and zero angular momentum—too restrictive for jumping, squatting, or dynamic parkour. **Centroidal Dynamics MPC** tracks exact 6D net linear and angular momentum $(l, k)$ driven by future foot contact forces $f_i(t)$ over a 0.5–1.0 s lookahead window:',
            ],
            equation: '\\dot{l} = \\sum_i f_i + m g, \\qquad \\dot{k} = \\sum_i (p_i - p_{\\text{CoM}}) \\times f_i + \\tau_i',
            aside: {
              label: 'MPC + WBC Architecture',
              text: 'Classic high-performance humanoids run a two-layer stack: Centroidal MPC plans optimal future forces & footsteps at ~50 Hz, and a 1,000 Hz Whole-Body QP tracks those forces across all 35 joints!',
            },
          },
        ],
        checks: [
          {
            id: 'rq15-1',
            prompt: 'How does Model Predictive Control (MPC) stay robust to unexpected disturbances?',
            options: [
              'It executes a fixed open-loop tape from start to finish.',
              'It solves a lookahead optimization over horizon H, executes only the immediate step, and re-plans from fresh state feedback at 50–100 Hz.',
              'It disables feedback sensors.',
              'It uses infinite horizon.',
            ],
            answerIndex: 1,
            explanation: 'Receding-horizon re-planning turns open-loop trajectory optimization into a fast, constraint-aware closed-loop feedback controller.',
          },
          {
            id: 'rq15-2',
            prompt: 'What physical advantage does Centroidal Dynamics MPC have over the Linear Inverted Pendulum (LIPM)?',
            options: [
              'It requires no foot contacts.',
              'It captures varying CoM height and centroidal angular momentum for jumping, crouching, and agile torso recovery.',
              'It eliminates gravity.',
              'It has zero constraints.',
            ],
            answerIndex: 1,
            explanation: 'Centroidal dynamics models full 3D linear + angular momentum without restricting the CoM to a flat horizontal plane.',
          },
        ],
        flashcards: [
          {
            front: 'Write the Centroidal linear and angular momentum equations.',
            back: 'l̇ = ∑ fᵢ + mg;  k̇ = ∑ (pᵢ − p_CoM) × fᵢ + τᵢ.',
          },
          {
            front: 'Typical update rates for the MPC + WBC control stack?',
            back: 'Centroidal MPC at ~50–100 Hz; Whole-Body QP Controller at ~500–1,000 Hz.',
          },
        ],
      },
    ],
  },
  {
    id: 'rob-part-6',
    numeral: 'VI',
    title: 'Embodied AI & Humanoid Frontiers',
    level: 'Expert',
    subtitle: 'Massively parallel RL (PPO) & sim-to-real, Diffusion/ACT imitation learning, and generalist VLA models.',
    chapters: [
      {
        id: 'rob-16-rl-sim2real',
        number: 16,
        title: 'Deep RL Locomotion (PPO) & Sim-to-Real',
        subtitle: 'Training 4,096 virtual humanoids in GPU simulation and transferring walking policies cleanly to real metal.',
        duration: '28 min',
        difficulty: 'Expert',
        prerequisites: ['rob-15-mpc-trajopt'],
        widget: 'rob-rl',
        labMode: 'gait',
        objectives: [
          'Design reward functions balancing velocity tracking, foot clearance, energy efficiency, and action smoothness.',
          'Bridge the sim-to-real gap using Domain Randomization (friction, mass, motor strength, latency) and asymmetric actor-critic training.',
          'Explain why RL policies output target joint positions $q^*$ tracked by low-level PD loops at 50 Hz.',
        ],
        sections: [
          {
            heading: 'GPU-Parallel PPO & Asymmetric Actor-Critic',
            paragraphs: [
              'Today’s most agile bipedal controllers (Unitree, Boston Dynamics, Sanctuary, Figure) replace hand-tuned gait state machines with neural policies trained via **Proximal Policy Optimization (PPO)** across 4,096+ parallel environments in Isaac Lab or MuJoCo MJX—accumulating years of walking experience in minutes:',
            ],
            equation: 'L^{\\text{CLIP}}(\\theta) = \\mathbb{E}_t\\!\\Big[\\min\\!\\big(r_t(\\theta)\\hat{A}_t,\\; \\mathrm{clip}(r_t(\\theta), 1-\\epsilon, 1+\\epsilon)\\hat{A}_t\\big)\\Big]',
            aside: {
              label: 'Asymmetric Actor-Critic',
              text: 'During training in simulation, the Critic sees privileged ground truth (exact ground friction, push forces, true CoM velocity), while the Actor sees ONLY real-world onboard sensors (IMU + joint encoders + action history)—yielding zero-shot sim-to-real transfer!',
            },
          },
          {
            heading: 'Closing the Sim-to-Real Gap',
            paragraphs: [
              'A policy trained in a single idealized simulator immediately falls on real hardware. **Domain Randomization** continuously varies floor friction ($\\mu \\in [0.2, 1.2]$), link masses ($\\pm 15\\%$), actuator latency (10–30 ms), and random torso pushes during training—forcing the neural network to implicitly adapt to physical uncertainty online.',
            ],
          },
        ],
        checks: [
          {
            id: 'rq16-1',
            prompt: 'In Asymmetric Actor-Critic training for humanoid locomotion, why does the Critic receive privileged simulation data that the Actor does not?',
            options: [
              'To make the deployed robot slower.',
              'Privileged info gives accurate low-variance value estimates during training, while the Actor learns to act solely from real onboard sensors.',
              'The Critic runs on the physical robot.',
              'To eliminate reward functions.',
            ],
            answerIndex: 1,
            explanation: 'Only the Actor is deployed on real hardware; giving the Critic ground-truth physics accelerates and stabilizes PPO training without needing extra sensors at test time.',
          },
          {
            id: 'rq16-2',
            prompt: 'What is the primary purpose of Domain Randomization (varying friction, payload mass, and latency in sim)?',
            options: [
              'To make graphics look photorealistic.',
              'To train a robust policy that generalizes zero-shot across the sim-to-real modeling gap.',
              'To reduce GPU utilization.',
              'To remove joint PD controllers.',
            ],
            answerIndex: 1,
            explanation: 'If the real world falls inside the randomized distribution of simulated physics, a policy robust across the distribution transfers directly without real-world fine-tuning.',
          },
        ],
        flashcards: [
          {
            front: 'Why do most RL locomotion policies output target joint positions q* rather than raw motor torques?',
            back: 'Wrapping a high-rate PD loop around 50 Hz RL position targets provides built-in mechanical stability, smoother exploration, and safer hardware limits.',
          },
          {
            front: 'What four physical parameters are most critical to randomize for sim-to-real walking?',
            back: 'Ground friction, link mass/CoM offset, actuator gain/torque scaling, and control-loop latency.',
          },
        ],
      },
      {
        id: 'rob-17-imitation-diffusion',
        number: 17,
        title: 'Teleoperation, ACT & Diffusion Policies',
        subtitle: 'Teaching bimanual humanoid dexterity from human demonstrations without collapsing multimodal actions.',
        duration: '26 min',
        difficulty: 'Expert',
        prerequisites: ['rob-16-rl-sim2real'],
        labMode: 'ik',
        objectives: [
          'Explain why naive MSE behavioral cloning fails on multimodal manipulation tasks ("averaging around an obstacle").',
          'Understand Action Chunking with Transformers (ACT) and temporal ensembling to cure compounding errors.',
          'Derive how **Diffusion Policies** sample smooth, multimodal action trajectories via iterative score denoising.',
        ],
        sections: [
          {
            heading: 'Action Chunking & Multimodal Diffusion Policies',
            paragraphs: [
              'Reward-shaping RL works brilliantly for walking, but writing a reward function for folding a shirt or loading a dishwasher is nearly impossible. Instead, engineers collect bimanual demonstrations via VR/exoskeleton teleoperation and train generative visuomotor policies.',
              'Standard regression averages two equally valid paths (going left OR right around an obstacle → crashing straight into the middle!). **Diffusion Policies** solve this by modeling the conditional action distribution $p(A_t | O_t)$ through iterative denoising of an action chunk $A_t = (a_t, \\dots, a_{t+H})$:',
            ],
            equation: 'A_t^{k-1} = \\alpha\\!\\left(A_t^k - \\gamma\\,\\varepsilon_\\theta(O_t, A_t^k, k)\\right) + \\sigma z, \\qquad z \\sim \\mathcal{N}(0, I)',
            aside: {
              label: 'Why Action Chunking Beats Single-Step Prediction',
              text: 'Predicting a full horizon of H = 16–50 future actions at once eliminates jerky compounding errors and captures smooth human pauses and bimanual coordination.',
            },
          },
        ],
        checks: [
          {
            id: 'rq17-1',
            prompt: 'Why does naive L2/MSE behavioral cloning often fail when human demonstrators sometimes go left and sometimes go right around an obstacle?',
            options: [
              'MSE cannot process camera images.',
              'Minimizing MSE outputs the mean of the two modes—driving straight into the obstacle.',
              'It runs too slowly.',
              'It requires LiDAR.',
            ],
            answerIndex: 1,
            explanation: 'A unimodal L2 loss predicts the expected value of a bimodal distribution, which can lie in an invalid collision region; Diffusion Policies sample cleanly from a single mode.',
          },
          {
            id: 'rq17-2',
            prompt: 'How does predicting "action chunks" (a sequence of H future actions) help imitation learning?',
            options: [
              'It reduces the effective decision horizon, curbing compounding covariate-shift errors and producing smooth motion.',
              'It removes the need for cameras.',
              'It makes the robot walk faster.',
              'It eliminates joint limits.',
            ],
            answerIndex: 0,
            explanation: 'Chunking shrinks the number of sequential predictions by H× and ensures temporally coherent trajectories.',
          },
        ],
        flashcards: [
          {
            front: 'What key problem do Diffusion Policies solve over standard MSE Behavioral Cloning?',
            back: 'Representing multimodal action distributions cleanly without averaging incompatible trajectories together.',
          },
          {
            front: 'What is kinematics retargeting in humanoid teleoperation?',
            back: 'Mapping a human operator’s VR/motion-capture hand and body poses onto the humanoid’s different link proportions and joint limits via real-time IK.',
          },
        ],
      },
      {
        id: 'rob-18-vla-deployment',
        number: 18,
        title: 'Vision-Language-Action (VLA) & Deployment',
        subtitle: 'Dual-rate System 2 / System 1 humanoid foundation models, hardware safety, and real-world fleet scaling.',
        duration: '28 min',
        difficulty: 'Expert',
        prerequisites: ['rob-17-imitation-diffusion'],
        labMode: 'balance',
        objectives: [
          'Design a dual-rate VLA architecture: slow semantic VLM reasoning (System 2, 5–10 Hz) guiding fast motor policies (System 1, 50–200 Hz).',
          'Integrate whole-body balance safety shields (Control Barrier Functions / torque & speed limits) around learned policies.',
          'Evaluate real-world deployment bottlenecks: battery energy density, thermal throttling, MTBF, and fleet data flywheels.',
        ],
        sections: [
          {
            heading: 'System 2 / System 1 Humanoid Foundation Architectures',
            paragraphs: [
              'The frontier of humanoid robotics unites internet-scale **Vision-Language Models (VLMs)** with high-rate physical control in a hierarchical **Vision-Language-Action (VLA)** stack (e.g., Helix, π₀, GR00T, Gemini Robotics):',
              'A large multimodal **System 2** backbone runs at 5–10 Hz to parse natural language (*"put the fragile mug on the top shelf"*), reason about affordances, and emit continuous latent conditioning tokens. A lightweight **System 1** diffusion/flow-matching motor head runs at 50–200 Hz on onboard GPUs to output smooth whole-body joint targets, wrapped inside a deterministic **1,000 Hz safety & balance layer**.',
            ],
            equation: '\\underbrace{\\text{VLM (Sys 2, } 7\\text{ Hz)}}_{\\text{Language + Reasoning}} \\;\\longrightarrow\\; \\underbrace{\\text{Flow / Diffusion (Sys 1, } 100\\text{ Hz)}}_{\\text{Whole-Body Actions}} \\;\\longrightarrow\\; \\underbrace{\\text{PD / CBF Shield (} 1\\text{ kHz)}}_{\\text{Torque \\& ISO Safety}}',
            aside: {
              label: 'Control Barrier Functions (CBFs)',
              text: 'Because neural policies can occasionally hallucinate unsafe accelerations, safety-critical deployments filter actions through a fast QP Control Barrier Function guaranteeing h(x) ≥ 0 (collision avoidance, joint limits, and human contact force caps).',
            },
          },
        ],
        checks: [
          {
            id: 'rq18-1',
            prompt: 'Why do modern humanoid VLA systems split into a slow System 2 VLM (5–10 Hz) and a fast System 1 motor policy (50–200 Hz)?',
            options: [
              'VLMs cannot read English.',
              'Billion-parameter VLMs are too slow for reflexive 100 Hz balance and contact control, while fast motor heads lack broad semantic reasoning.',
              'To save hard drive space.',
              'Because GPUs cannot run neural networks.',
            ],
            answerIndex: 1,
            explanation: 'Decoupling semantic reasoning rate from reflexive visuomotor rate achieves both open-ended language generalization and responsive physical dexterity.',
          },
          {
            id: 'rq18-2',
            prompt: 'What role does a Control Barrier Function (CBF) safety filter play beneath a learned VLA policy?',
            options: [
              'It generates training videos.',
              'It minimally modifies proposed actions in real time to provably maintain safety constraints (joint limits, self-collision, contact force caps).',
              'It increases battery capacity.',
              'It replaces cameras.',
            ],
            answerIndex: 1,
            explanation: 'A CBF-QP acts as a mathematically certified runtime shield keeping the physical robot inside a safe invariant set even if the learned policy errs.',
          },
        ],
        flashcards: [
          {
            front: 'Describe the 3 frequency tiers of a frontier humanoid VLA stack.',
            back: 'System 2 VLM (~5–10 Hz semantic planning) → System 1 visuomotor policy (~50–200 Hz continuous action chunks) → Low-level PD/WBC/CBF safety shield (~1,000 Hz).',
          },
          {
            front: 'What are the top physical bottlenecks in real-world humanoid deployment today?',
            back: 'Battery runtime (~2–4 hrs), actuator thermal throttling under sustained loads, hand durability/MTBF, and safe operation alongside humans.',
          },
        ],
      },
    ],
  },
];
