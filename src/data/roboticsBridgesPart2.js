/**
 * Knowledge Bridges, Symbol Decoders, Worked Numerical Examples & Misconception Busters
 * Humanoid Robotics Volume — Chapters 10 to 18 (Locomotion, Perception/MPC, Embodied AI)
 * Written for learners with a standard university STEM/CS background.
 */

export const ROBOTICS_BRIDGES_PART_2 = {
  'rob-10-lipm-zmp': {
    prereqAnchor: 'Intro physics (inverted pendulum, torque balance & center of pressure)',
    bridge: {
      fromWhatYouKnow:
        'You have balanced a broomstick upside-down on your palm—you instinctively know that to keep it from falling forward, you have to slide your palm slightly *ahead* of the stick’s top! Now shrink a 35-joint humanoid into a single point-mass torso balanced atop a massless telescoping leg: that’s the **Linear Inverted Pendulum Model (LIPM)**!',
      mentalModel:
        'The **Zero-Moment Point (ZMP)** is the exact spot on the sole of the robot’s shoe where all ground pressure balances out (identical to the Center of Pressure while the foot stays flat). Because your shoe cannot glue itself to the floor and pull *down*, the ZMP MUST stay strictly inside the outline of your shoes (the **support polygon**) or your ankle rolls and you tip over!',
      whyNow:
        'LIPM turns an intractable 35-DoF nonlinear walking problem into a single 1-line linear differential equation that you can solve in closed form—forming the foundation of bipedal walking theory.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why is it called a *Linear* inverted pendulum? Normally a pendulum has $\\sin\\theta$ (nonlinear!). By keeping the humanoid’s pelvis at roughly constant height $z_c$, the vertical force cancels gravity ($f_z = mg$) and the horizontal acceleration becomes strictly linear in $(x - p_{\\text{ZMP}})$—with a single natural frequency $\\omega_0 = \\sqrt{g / z_c} \\approx 3.2\\,\\text{rad/s}$ for an adult-sized humanoid!',
        symbols: [
          { sym: 'z_c', reads: '“constant CoM height”', meaning: 'Height of the humanoid’s Center of Mass above the floor (typically ~0.85–0.98 m for a 1.7 m adult humanoid).' },
          { sym: '\\omega_0 = \\sqrt{g / z_c}', reads: '“omega-naught (LIPM natural frequency)”', meaning: 'Sets how fast the robot falls when off-balance: taller robots (bigger $z_c$) fall slightly slower; shorter robots fall faster!' },
          { sym: 'p_{\\text{ZMP}} = x - \\frac{z_c}{g}\\ddot{x}', reads: '“Zero-Moment Point position”', meaning: 'Where ground pressure acts on the floor. Notice when standing still ($\\ddot{x} = 0$), $p_{\\text{ZMP}} = x$ (right under the CoM).' },
        ],
      },
      {
        plainEnglish:
          'Try this physically right now while standing up: to start walking forward ($\\ddot{x} > 0$), you do NOT push your toes forward first—you actually shift pressure slightly backward toward your heels so $p_{\\text{ZMP}} < x$, letting gravity tip you forward into your first step! Walking is literally controlled falling caught repeatedly by well-timed footsteps.',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'How Hard Can a Standing Humanoid Accelerate Forward Before Tipping?',
      setup:
        'Take an adult humanoid with CoM height $z_c = 0.98\\,\\text{m}$ standing with its CoM centered over the ankle ($x = 0\\,\\text{cm}$). Its shoe extends from the heel at $-8\\,\\text{cm}$ to the toe at $+16\\,\\text{cm}$.',
      steps: [
        {
          label: 'Step 1 — Compute the LIPM natural frequency $\\omega_0$',
          detail: '$\\omega_0 = \\sqrt{9.81 / 0.98} \\approx \\sqrt{10} \\approx 3.16\\,\\text{rad/s}$ (so $\\omega_0^2 = g/z_c \\approx 10\\,\\text{s}^{-2}$).',
        },
        {
          label: 'Step 2 — Check ZMP at forward acceleration $\\ddot{x} = +1.0\\,\\text{m/s}^2$',
          detail: 'Plug into $p_{\\text{ZMP}} = x - (z_c / g)\\ddot{x} = 0 - (0.10)(1.0) = -0.10\\,\\text{m} = -10\\,\\text{cm}$! Wait—the heel ends at $-8\\,\\text{cm}$!',
        },
        {
          label: 'Step 3 — Find the maximum non-tipping forward acceleration from flat feet',
          detail: 'At the heel boundary $p_{\\text{ZMP}} = -0.08\\,\\text{m}$, $\\ddot{x}_{\\max} = \\omega_0^2 (0 - (-0.08)) = 10 \\times 0.08 = +0.80\\,\\text{m/s}^2$. Beyond $0.8\\,\\text{m/s}^2$, the toes lift off and the humanoid MUST take a step (or lean its CoM ahead first)!',
        },
      ],
      takeaway:
        'Flat-foot ZMP stability caps static acceleration tightly—which is why dynamic running humanoids intentionally let their feet roll off the toes and stabilize over *multiple* footsteps using Capture Point (Ch. 11)!',
    },
    misconception: {
      myth: '“A humanoid falls over immediately if its Center of Mass moves outside its feet.”',
      reality:
        'Only when standing *still*! While walking or running dynamically, your CoM spends most of the stride outside your stance foot—balance only requires your **ZMP** to stay inside the foot during flat stance, OR your next footstep to land on the **Capture Point**!',
    },
  },

  'rob-11-capture-point': {
    prereqAnchor: '1st-order ODEs ($\\dot{y} = \\lambda y$), eigenvalues & LIPM (Ch. 10)',
    bridge: {
      fromWhatYouKnow:
        'In differential equations, a 2nd-order unstable ODE like $\\ddot{x} = \\omega_0^2 x$ splits into two 1st-order modes: one that **shrinks** exponentially ($e^{-\\omega_0 t}$, stable!) and one that **blows up** exponentially ($e^{+\\omega_0 t}$, unstable!). Jerry Pratt and Johannes Englsberger noticed that the unstable half—called the **Capture Point** or **Divergent Component of Motion (DCM)** $\\xi = x + \\dot{x}/\\omega_0$—is a real physical point on the floor!',
      mentalModel:
        'If someone shoves you hard from behind while you’re standing in a hallway, you don’t freeze and try to stiffen your ankles—you immediately shoot one leg forward to catch yourself! Where on the floor does your foot have to land so you come to a dead stop right over it? **Literally on $\\xi = x + \\dot{x}/\\omega_0$!** It adds your current position $x$ plus a velocity-scaled “braking distance” $\\dot{x}/\\omega_0$.',
      whyNow:
        'Capture Point / DCM is the gold-standard push-recovery formula inside almost every model-based humanoid controller (Atlas, Valkyrie, Talos, Digit)—giving exact footstep targets in 3 lines of arithmetic!',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Look at the two coupled 1st-order equations: $\\dot{x} = \\omega_0(\\xi - x)$ says the CoM **automatically chases $\\xi$ exponentially** like a magnet! Meanwhile, $\\dot{\\xi} = \\omega_0(\\xi - p_{\\text{ZMP}})$ says $\\xi$ is **pushed away from the foot $p_{\\text{ZMP}}$**! Therefore, the instant you step your foot directly ONTO $\\xi$ (setting $p_{\\text{ZMP}} = \\xi$), $\\dot{\\xi}$ drops to 0—locking $\\xi$ in place while your body glides smoothly to a balanced stop right on top of your shoe!',
        symbols: [
          { sym: '\\xi = x + \\frac{\\dot{x}}{\\omega_0}', reads: '“xi (Instantaneous Capture Point / DCM)”', meaning: 'Exact 2D floor target where stepping brings the humanoid to a complete balanced stop.' },
          { sym: '\\dot{x} = \\omega_0(\\xi - x)', reads: '“stable CoM tracking mode”', meaning: 'Always stable! The CoM naturally converges toward $\\xi$ with time constant $1/\\omega_0 \\approx 0.3\\,\\text{s}$.' },
          { sym: '\\dot{\\xi} = \\omega_0(\\xi - p_{\\text{ZMP}})', reads: '“unstable DCM dynamics”', meaning: 'If your foot lags behind $\\xi$, $\\xi$ races away exponentially ($e^{\\omega_0 t}$)—so you must step fast before $\\xi$ outruns your leg length!' },
        ],
      },
      {
        plainEnglish:
          'Humans and humanoids automatically escalate through three push-recovery gears: **(1) Ankle strategy** (tiny shove: shift pressure inside your current shoe); **(2) Hip/Arm windmill strategy** (medium shove: swing your torso and arms to generate angular momentum, buying an extra 10–15 cm of capture margin); **(3) Stepping strategy** (big shove: launch the swing foot straight onto $\\xi$!).',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Computing Exact Recovery Footstep Distance After a 0.95 m/s Shove',
      setup:
        'A standing humanoid ($z_c = 0.98\\,\\text{m}$, so $\\omega_0 = 3.16\\,\\text{s}^{-1}$) is at $x = 0$ when someone shoves its chest backward-to-forward, imparting an instant velocity $\\dot{x} = +0.95\\,\\text{m/s}$.',
      steps: [
        {
          label: 'Step 1 — Compute the Instantaneous Capture Point $\\xi$',
          detail: '$\\xi = x + \\frac{\\dot{x}}{\\omega_0} = 0 + \\frac{0.95}{3.16} = +0.30\\,\\text{m}$ (+30 cm ahead of the ankle!).',
        },
        {
          label: 'Step 2 — Check if ankle torque alone can save it',
          detail: 'The toe ends at $+16\\,\\text{cm}$, and $+30\\,\\text{cm} > +16\\,\\text{cm}$—so the Capture Point is 14 cm OUTSIDE the shoe! Ankle torque alone is physically impossible; the robot MUST step!',
        },
        {
          label: 'Step 3 — See what happens if the robot delays stepping by 0.20 s',
          detail: 'Keeping $p_{\\text{ZMP}} = +0.16\\,\\text{m}$ at the toe edge during a 0.20 s delay lets $\\xi$ grow exponentially: $\\xi(0.2) = 0.16 + (0.30 - 0.16)e^{3.16 \\times 0.20} = 0.16 + 0.14(1.88) = +0.42\\,\\text{m}$! Every 100 ms of hesitation makes the required recovery stride dramatically longer!',
        },
      ],
      takeaway:
        'Because $\\xi$ diverges exponentially as $e^{\\omega_0 t}$, fast low-latency reflexes (swinging a light QDD leg in < 250 ms) matter far more than sheer leg strength for push recovery!',
    },
    misconception: {
      myth: '“To keep walking forward smoothly, you want to step directly onto $\\xi$ every single step.”',
      reality:
        'Stepping directly ONTO $\\xi$ stops you dead in your tracks! To keep walking forward at speed $v$, you deliberately step slightly *behind* $\\xi$ so the unstable DCM keeps drifting forward at your desired walking velocity.',
    },
  },

  'rob-12-wbc-qp': {
    prereqAnchor: 'Linear algebra least-squares ($\\min \\|Ax - b\\|^2$) & linear inequalities',
    bridge: {
      fromWhatYouKnow:
        'In data science or optimization, linear least-squares minimizes $\\|Ax - b\\|^2$. A **Quadratic Program (QP)** is literally least-squares PLUS linear inequality guardrails (`Ax <= b`)—and because QPs are strictly **convex** (a smooth single-bowl valley with zero local minima!), fast C++ solvers (`OSQP`, `ProxQP`) solve them globally in under 0.3 milliseconds!',
      mentalModel:
        'Picture a humanoid juggling 5 competing goals simultaneously at 1,000 Hz: keep the torso upright, hold the cup level, swing the right foot to the next step, don’t slip on the floor, and don’t blow past motor torque limits. **Whole-Body QP Control** puts all desired goals into a weighted bowl (`objective`) and enforces physics + friction + torque limits as hard unbreakable walls (`constraints`)—spitting out the optimal joint accelerations $\\ddot{q}$ and ground forces $f_c$ every millisecond!',
      whyNow:
        'WBC-QP is the universal low-level tracking layer that converts high-level footstep plans (Ch. 11/15) into exact, physically valid motor torques across all 30+ joints simultaneously.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Don’t let the giant optimization block intimidate you—read it in TWO halves! The left half (`min ∑ w_k || ... ||²`) is simply a weighted wishlist of desired accelerations (hand, CoM, swing foot, torso), written using the derivative of $\\dot{x} = J\\dot{q}$ (namely $\\ddot{x} = J\\ddot{q} + \\dot{J}\\dot{q}$). The right half (`s.t. ...`) is the list of hard physical laws the solver is FORBIDDEN to violate: Newton’s dynamics, no pulling on the floor ($f_z \\ge 0$), and no slipping ($|f_{x,y}| \\le \\mu f_z$)!',
        symbols: [
          { sym: 'w_k', reads: '“task priority weight”', meaning: 'Big weight (e.g., $w_{\\text{CoM}} = 100$) = top priority; small weight (e.g., $w_{\\text{posture}} = 1$) = nice-to-have tie-breaker.' },
          { sym: 'J_k \\ddot{q} + \\dot{J}_k \\dot{q}', reads: '“actual task-space acceleration”', meaning: 'Product-rule derivative of $\\dot{x}_k = J_k(q)\\dot{q}$—strictly **linear** in the decision variable $\\ddot{q}$!' },
          { sym: '|f_{x,y}| \\le \\mu f_z,\\; f_z \\ge 0', reads: '“linearized friction pyramid & unilateral contact”', meaning: 'Prevents the robot’s shoe from sliding sideways or trying to suck upward on the floor (which is physically impossible).' },
        ],
      },
    ],
    workedExample: {
      title: 'Checking Friction-Cone Feasibility Inside a Whole-Body QP',
      setup:
        'A 60 kg humanoid stands on one foot on a hardwood floor with friction coefficient $\\mu = 0.6$, supporting full body weight $f_z = 588.6\\,\\text{N}$. A planner asks for a sudden horizontal push of $f_x = 400\\,\\text{N}$ forward and $f_y = 0$.',
      steps: [
        {
          label: 'Step 1 — Compute the maximum allowable tangential friction force',
          detail: 'Coulomb’s law caps horizontal push at $\\mu f_z = 0.6 \\times 588.6 = 353.2\\,\\text{N}$ (and a conservative inscribed 4-sided linear pyramid caps $|f_x| \\le \\frac{\\mu}{\\sqrt{2}} f_z = 249.7\\,\\text{N}$!).',
        },
        {
          label: 'Step 2 — Watch the QP constraint save the robot from slipping',
          detail: 'Because $400\\,\\text{N} > 353.2\\,\\text{N}$, a naive controller without constraints would command $400\\,\\text{N}$—causing the shoe to violently slip out backward! The QP automatically clamps $f_x$ inside the friction pyramid and adjusts $\\ddot{q}$ (e.g., pitching the torso slightly) to stay as close to the goal as physics allows.',
        },
        {
          label: 'Step 3 — Recover exact motor torques $\\tau$ in 15 microseconds',
          detail: 'Once the QP hands back optimal $(\\ddot{q}^*, f_c^*)$, plug them into the actuated rows of $M\\ddot{q}^* + h - J_c^T f_c^* = S^T \\tau$ to get the exact torque command for every motor at 1,000 Hz!',
        },
      ],
      takeaway:
        'A Whole-Body QP is an instantaneous physics-aware translator: it turns human-readable motion wishlists into slip-free, torque-safe motor commands every 1 millisecond.',
    },
    misconception: {
      myth: '“Whole-Body QP plans footsteps several seconds into the future.”',
      reality:
        'No! A standard WBC-QP is **myopic**—it solves only for the *current instant* (1 ms). Planning footsteps and momentum arcs 0.5–1.5 seconds ahead is the job of **Model Predictive Control (MPC)** (Ch. 15), which then feeds targets down to the 1 kHz WBC-QP!',
    },
  },

  'rob-13-state-estimation': {
    prereqAnchor: 'Weighted averages, derivatives/integrals & basic Gaussian probability',
    bridge: {
      fromWhatYouKnow:
        'Every smartphone has an **IMU** (gyroscope + accelerometer) that knows which way is “down” to rotate your screen. A humanoid’s torso has the exact same chip—plus leg joint encoders! Why can’t you trust just ONE sensor? Because a gyroscope is silky smooth in the short term but **drifts away** over seconds, while an accelerometer never drifts over long time but goes haywire every time the robot’s foot slams onto the concrete!',
      mentalModel:
        'The **Complementary Filter** is the ultimate sensor-fusion handshake: take **96% of the smooth gyroscope step** (high-pass filter—great at fast motion, ignores footstep shock!) plus **4% of the gravity-anchored accelerometer** (low-pass filter—gently pulls drift back to true vertical!). Upgrading that idea with covariance math and stationary-foot leg kinematics gives the **Contact-Aided Extended Kalman Filter (EKF)**.',
      whyNow:
        'Without GPS indoors, state estimation is the humanoid’s inner ear: if the pitch estimate drifts by even 3°, every balance controller thinks the robot is falling and throws it onto the floor.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Read $\\hat{\\theta}_k = \\alpha(\\hat{\\theta}_{k-1} + \\omega_{\\text{gyro}}\\Delta t) + (1 - \\alpha)\\theta_{\\text{accel}}$ as a simple weighted average (exponential moving average!) between TWO competing guesses of torso tilt: the gyroscope’s dead-reckoning update and the accelerometer’s noisy gravity angle. Setting $\\alpha = 0.96$ trusts the gyro over milliseconds while letting gravity gently correct slow bias drift over seconds!',
        symbols: [
          { sym: '\\hat{\\theta}_k', reads: '“theta-hat at step k”', meaning: 'Our best fused estimate of torso tilt angle right now.' },
          { sym: '\\alpha \\in (0, 1)', reads: '“alpha (trust weight, e.g. 0.96–0.99)”', meaning: 'Higher $\\alpha$ rejects impact spikes better; lower $\\alpha$ snaps back from gyro drift faster.' },
          { sym: '\\omega_{\\text{gyro}} \\Delta t', reads: '“gyro angular increment”', meaning: 'Gyroscope angular rate (rad/s) times control tick $\\Delta t$ (e.g., 0.001 s at 1 kHz).' },
        ],
      },
    ],
    workedExample: {
      title: 'Fusing a Drifting Gyro + Spiky Accelerometer on a Footstep Impact',
      setup:
        'At tick $k-1$, true torso pitch and estimate both equal $\\hat{\\theta}_{k-1} = 0.100\\,\\text{rad}$. Over $\\Delta t = 0.01\\,\\text{s}$, the gyro reads $\\omega = +0.50\\,\\text{rad/s}$ (true rate +0.40 + bias +0.10), while a harsh heel-strike shocks the accelerometer to a crazy spike $\\theta_{\\text{accel}} = +0.600\\,\\text{rad}$! Let’s apply $\\alpha = 0.96$.',
      steps: [
        {
          label: 'Step 1 — Predict using the gyroscope alone',
          detail: '$\\theta_{\\text{gyro-pred}} = 0.100 + (0.50)(0.01) = 0.105\\,\\text{rad}$ (true angle is $0.104\\,\\text{rad}$—only 0.001 rad error!).',
        },
        {
          label: 'Step 2 — Blend with the noisy accelerometer spike using $\\alpha = 0.96$',
          detail: '$\\hat{\\theta}_k = 0.96(0.105) + 0.04(0.600) = 0.1008 + 0.0240 = 0.1248\\,\\text{rad}$. The massive +0.50 rad heel-strike spike was crushed down by **25×** to just +0.02 rad!',
        },
        {
          label: 'Step 3 — Anchor horizontal velocity via stance-foot kinematics',
          detail: 'While a foot is firmly planted on the floor ($v_{\\text{foot}} = 0$), leg encoders give exact pelvis velocity $v_{\\text{base}} = -J_{\\text{foot}}\\dot{q}$—eliminating accelerometer double-integration drift completely!',
        },
      ],
      takeaway:
        'Sensor fusion wins by pairing complementary weaknesses: gyroscopes own high-frequency motion, accelerometers own long-term verticality, and planted feet anchor linear velocity!',
    },
    misconception: {
      myth: '“You can get a humanoid’s 3D position in a room simply by integrating the IMU accelerometer twice.”',
      reality:
        'Catastrophic in practice! Even a tiny $0.05\\,\\text{m/s}^2$ accelerometer bias integrates via $\\frac{1}{2}at^2$ into **2.5 meters of error in 10 seconds** and **90 meters in 1 minute**! That’s why humanoids fuse leg-kinematic contact velocity + Visual-Inertial Odometry (SLAM).',
    },
  },

  'rob-14-perception-slam': {
    prereqAnchor: '2D height grids (images), partial derivatives (gradients) & dot products',
    bridge: {
      fromWhatYouKnow:
        'Think of a topographic hiking map (or a 2D grayscale image where pixel brightness = elevation height $h(x, y)$ in meters!). Instead of feeding millions of raw messy LiDAR/depth-camera 3D points directly into a footstep planner, modern humanoids project depth frames into a sleek **2.5D robot-centric Elevation Map** scrolling smoothly beneath the robot’s feet!',
      mentalModel:
        'Imagine a glowing $4\\,\\text{m} \\times 4\\,\\text{m}$ digital grid carpet moving along the floor centered on the humanoid. Every 2 cm square stores the floor height $h(x, y)$ AND a confidence variance. Taking the 2D gradient $\\nabla h$ instantly tells the planner: “Watch out—this tile has a $32^\\circ$ slope or a 15 cm stair drop-off; place the shoe on the flat green plateau 10 cm ahead!”',
      whyNow:
        'Blind locomotion works on flat lab floors, but climbing stairs, stepping over rubble, and navigating cluttered homes require real-time geometric terrain understanding.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Remember the surface normal vector from multivariable calculus? For a height surface $z = h(x, y)$, the upward surface normal vector is literally $(-\\partial h/\\partial x,\\; -\\partial h/\\partial y,\\; 1)$! Taking its dot product with straight-up $(0, 0, 1)$ gives $\\cos\\phi_{\\text{slope}} = \\frac{1}{\\sqrt{1 + \\|\\nabla h\\|^2}}$—an instant, pixel-by-pixel slope detector!',
        symbols: [
          { sym: '\\nabla h(x, y)', reads: '“gradient of height map h”', meaning: '2D vector $(\\partial h/\\partial x,\\; \\partial h/\\partial y)$ pointing uphill; its length $\\|\\nabla h\\|$ equals $\\tan(\\phi_{\\text{slope}})$.' },
          { sym: '\\phi_{\\text{slope}}', reads: '“terrain tilt angle”', meaning: 'Angle between the ground surface and horizontal. If $\\tan\\phi_{\\text{slope}} > \\mu$ (friction coefficient), the humanoid’s shoe WILL slip!' },
        ],
      },
    ],
    workedExample: {
      title: 'Evaluating Foothold Slope & Slip Safety on a Ramp',
      setup:
        'A depth camera measures three adjacent 5 cm elevation cells along X: $h = 0.10\\,\\text{m}$ at $x = 0$, $h = 0.13\\,\\text{m}$ at $x = 0.05\\,\\text{m}$ (flat along Y: $\\partial h/\\partial y = 0$). The robot’s rubber sole has friction $\\mu = 0.50$. Is this ramp safe to step on?',
      steps: [
        {
          label: 'Step 1 — Estimate the height gradient $\\nabla h$',
          detail: '$\\frac{\\partial h}{\\partial x} \\approx \\frac{0.13 - 0.10}{0.05} = 0.60$, and $\\frac{\\partial h}{\\partial y} = 0$, so $\\|\\nabla h\\| = 0.60$.',
        },
        {
          label: 'Step 2 — Compute the terrain slope angle $\\phi_{\\text{slope}}$',
          detail: '$\\cos\\phi_{\\text{slope}} = \\frac{1}{\\sqrt{1 + 0.60^2}} = \\frac{1}{\\sqrt{1.36}} = 0.857 \\implies \\phi_{\\text{slope}} = \\arccos(0.857) \\approx 31.0^\\circ$!',
        },
        {
          label: 'Step 3 — Check Coulomb slip threshold ($\\tan\\phi_{\\text{slope}} \\le \\mu$)',
          detail: 'The ramp requires $\\tan(31^\\circ) = 0.60 > \\mu = 0.50$! The traversability map immediately flags this cell **RED (unsteppable)** so the planner routes around it!',
        },
      ],
      takeaway:
        'A single multivariable calculus formula (`1 / √(1 + ||∇h||²)`) turns noisy depth pixels into an instant slip-safety filter at 30+ Hz on a GPU!',
    },
    misconception: {
      myth: '“A 2.5D elevation map can represent every 3D obstacle like overhanging tables or doorway ceilings.”',
      reality:
        'Watch out! A pure 2.5D grid stores only ONE height $h(x, y)$ per $(x, y)$ cell, so overhangs (like walking under a low tree branch or reaching under a table) get flattened unless you combine it with 3D voxels / TSDF / neural occupancy fields for upper-body collision checking!',
    },
  },

  'rob-15-mpc-trajopt': {
    prereqAnchor: 'Linear/angular momentum ($\\dot{l} = \\sum F$, $\\dot{k} = \\sum r \\times F$) & QP (Ch. 12)',
    bridge: {
      fromWhatYouKnow:
        'Think of playing chess (or driving a car on a winding mountain road): you don’t just stare 1 inch in front of your bumper—you look **1 second ahead**, plan an entire smooth arc around the next turn, execute ONLY the first tiny millisecond of steering, and then immediately **re-plan** 1 second ahead using fresh sensor feedback! That “plan ahead, take 1 step, re-plan” loop is **Model Predictive Control (MPC)**!',
      mentalModel:
        'Planning full 35-joint nonlinear dynamics 1 second ahead takes too long for real-time control, while LIPM (Ch. 10) is too simplistic for jumping or turning sharply. **Centroidal Dynamics** is the exact Goldilocks sweet spot: collapse the whole humanoid into a single 6D momentum brick (linear momentum $l$ + angular momentum $k$) pushed around by the foot forces $f_i$! MPC plans optimal foot forces over the next ~1 second at 50–100 Hz, and hands them to the 1 kHz Whole-Body QP!',
      whyNow:
        'Centroidal MPC + 1 kHz WBC is the classic Boston Dynamics / ETH Zurich architecture behind parkour, dynamic trotting, and stair-climbing before (and often paired alongside!) deep RL.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'These two Newton–Euler equations are **100% exact** for ANY 35-DoF humanoid—no constant-height LIPM assumption needed! The first equation ($\\dot{l} = \\sum f_i + mg$) says total linear momentum changes solely from ground forces plus gravity; the second ($\\dot{k} = \\sum (p_i - p_{\\text{CoM}}) \\times f_i + \\tau_i$) says total spin around the CoM changes solely from the lever-arm cross products of those exact same ground forces!',
        symbols: [
          { sym: '\\dot{l}', reads: '“rate of change of linear momentum”', meaning: 'Equals $m\\ddot{p}_{\\text{CoM}}$—controls where the humanoid’s whole-body Center of Mass accelerates (including jumping and crouching!).' },
          { sym: '\\dot{k}', reads: '“rate of change of centroidal angular momentum”', meaning: 'Controls whole-body pitch/roll/yaw spin (e.g., windmilling arms or twisting into a backflip!).' },
          { sym: '(p_i - p_{\\text{CoM}}) \\times f_i', reads: '“contact lever-arm torque”', meaning: 'Foot $i$ pushing with force $f_i$ at offset $(p_i - p_{\\text{CoM}})$ creates a rotational twist on the whole robot.' },
        ],
      },
    ],
    workedExample: {
      title: 'Computing Pitching Moment Generated by a Foot Push in Centroidal MPC',
      setup:
        'A 60 kg humanoid ($p_{\\text{CoM}} = (0, 0, 0.90)\\,\\text{m}$) has its stance foot planted 20 cm *behind* the CoM at $p_1 = (-0.20, 0, 0)\\,\\text{m}$ and pushes off forward/upward with ground force $f_1 = (+150, 0, +650)\\,\\text{N}$ (and zero foot sole torque $\\tau_1 = 0$).',
      steps: [
        {
          label: 'Step 1 — Compute net linear acceleration from $\\dot{l} = f_1 + mg$',
          detail: 'Horizontal: $\\ddot{x} = 150 / 60 = +2.50\\,\\text{m/s}^2$ forward! Vertical: $\\ddot{z} = (650 - 588.6) / 60 = +1.02\\,\\text{m/s}^2$ upward (a dynamic springy push-off!).',
        },
        {
          label: 'Step 2 — Compute the lever arm $r = p_1 - p_{\\text{CoM}}$',
          detail: '$r = (-0.20,\\; 0,\\; -0.90)\\,\\text{m}$.',
        },
        {
          label: 'Step 3 — Compute pitching torque $\\dot{k}_y = r_z f_x - r_x f_z$',
          detail: '$\\dot{k}_y = (-0.90)(150) - (-0.20)(650) = -135 + 130 = -5.0\\,\\text{N}\\cdot\\text{m}$! Notice how the upward push from behind (+130) and the forward shear from below (-135) nearly cancel each other—keeping the torso almost perfectly upright during a hard sprint push-off!',
        },
      ],
      takeaway:
        'Aiming the ground reaction force vector straight through the CoM produces zero unwanted tumble—and deliberately aiming slightly off-center lets Centroidal MPC command controlled flips and torso leans!',
    },
    misconception: {
      myth: '“MPC runs a plan once at the start of the walk and follows it blindly to the end.”',
      reality:
        'That’s open-loop trajectory optimization! The “Model Predictive” magic is **receding-horizon closed-loop replanning**: throwing away the tail of the plan and re-solving from the robot’s fresh live state 50–100 times every second, which automatically absorbs pushes and slips!',
    },
  },

  'rob-16-rl-sim2real': {
    prereqAnchor: 'Deep learning basics (PyTorch neural nets, loss gradients & expectations)',
    bridge: {
      fromWhatYouKnow:
        'If you’ve ever trained an ML model with PyTorch, you know gradient descent minimizes a loss over batches of data. In **Deep Reinforcement Learning (PPO)** for humanoids, instead of hand-coding 5,000 lines of footstep and MPC rules, you spawn **4,096 virtual humanoids simultaneously on ONE GPU** (Isaac Lab / MJX), give them a simple reward (“walk forward at $v_{\\text{cmd}}$, stay upright, save energy”), and simulate **10 years of walking experience in 20 minutes**!',
      mentalModel:
        'How does a policy trained purely in a video game walk onto real concrete stairs on its very first try (**zero-shot sim-to-real**)? Through **Domain Randomization** and **Asymmetric Actor-Critic**: during training, we secretly randomize floor friction, link masses, motor delays, and random shoves on every episode so the policy learns to be paranoid and adaptable—while the **Critic** cheats during training by seeing exact hidden terrain/friction to grade the **Actor**, which ONLY sees real onboard sensors (IMU + joint encoders)!',
      whyNow:
        'GPU-parallel PPO is the exact paradigm powering Unitree G1/H1, Tesla Optimus locomotion, Figure, and Berkeley Humanoid—delivering astonishing robustness over stairs, snow, and kicks in a 2 MB neural net!',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why does PPO have that weird `clip(r_t, 1 - ε, 1 + ε)` box inside its loss? In RL, taking ONE overly aggressive gradient step ruins your walking policy so badly that all future rollouts just face-plant and generate garbage data! PPO’s ratio $r_t(\\theta) = \\pi_{\\text{new}} / \\pi_{\\text{old}}$ measures how much the new policy changed—and clipping it inside $[0.8, 1.2]$ puts speed-governor bumpers on every update so learning climbs smoothly without collapsing!',
        symbols: [
          { sym: 'r_t(\\theta) = \\frac{\\pi_\\theta(a_t|s_t)}{\\pi_{\\theta_{\\text{old}}}(a_t|s_t)}', reads: '“probability ratio”', meaning: 'Equals 1.0 before the gradient step. $> 1$ means we made action $a_t$ more likely; $< 1$ means less likely.' },
          { sym: '\\hat{A}_t', reads: '“Advantage estimate”', meaning: 'How much BETTER action $a_t$ turned out compared to average ($> 0$ = reinforce it! $< 0$ = discourage it!).' },
          { sym: '\\epsilon \\approx 0.2', reads: '“PPO clip range”', meaning: 'Forbids any single gradient step from shifting action probabilities by more than $\\pm 20\\%$.' },
        ],
      },
      {
        plainEnglish:
          'Closing the **Sim-to-Real gap** comes down to three crucial engineering details: (1) accurate **actuator modeling** (motor torque limits, gearbox latency of ~10–20 ms, and PD gains matching real hardware), (2) **domain randomization** (mass $\\pm 15\\%$, friction $0.3\\text{–}1.2$, random pushes), and (3) smooth **action-rate penalties** so the neural net doesn’t command high-frequency motor jitter that overheats real wires!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Tracing PPO’s Clipped Surrogate Objective on Good vs. Bad Steps',
      setup:
        'Suppose PPO uses clip $\\epsilon = 0.2$ (window $[0.8, 1.2]$). Consider a great push-recovery footstep with positive advantage $\\hat{A}_t = +2.0$, and test two candidate policy updates: ratio $r = 1.10$ (small safe update) vs. $r = 1.50$ (wild aggressive update).',
      steps: [
        {
          label: 'Step 1 — Evaluate the safe update ($r = 1.10$, inside $[0.8, 1.2]$)',
          detail: 'Unclipped = $1.10 \\times 2.0 = 2.20$. Clipped = $1.10 \\times 2.0 = 2.20$. Taking $\\min$ gives 2.20 with non-zero gradient—PPO happily reinforces this good step!',
        },
        {
          label: 'Step 2 — Evaluate the aggressive update ($r = 1.50$, outside $[0.8, 1.2]$)',
          detail: 'Unclipped = $1.50 \\times 2.0 = 3.00$. Clipped = $1.20 \\times 2.0 = 2.40$. Taking $\\min(3.00, 2.40) = 2.40$—**flat plateau, ZERO gradient!** PPO automatically hits the brakes so the policy can’t destabilize itself!',
        },
        {
          label: 'Step 3 — Check GPU throughput math',
          detail: 'With 4,096 environments running at 50 Hz policy ticks on one RTX 4090 (~100,000 sim steps/sec), 15 minutes of wall-clock training equals 90 million footsteps—over 20 days of continuous non-stop real-world walking without breaking a single physical gear!',
        },
      ],
      takeaway:
        'PPO wins in robotics not because it is the most sample-efficient algorithm, but because its clipped trust region is rock-solid stable across 4,096 parallel GPUs.',
    },
    misconception: {
      myth: '“An RL walking policy outputs raw motor currents directly at 1,000 Hz.”',
      reality:
        'Almost never! Nearly all successful sim-to-real RL policies output **target joint position offsets** $q^*$ at 50 Hz, which are passed into a clean 1 kHz PD impedance controller ($\\tau = K_p(q^* - q) - K_d\\dot{q}$). Position targets are naturally safer, smoother, and dramatically easier to transfer from sim to real!',
    },
  },

  'rob-17-imitation-diffusion': {
    prereqAnchor: 'Supervised learning (MSE loss), Gaussians & generative diffusion intuition',
    bridge: {
      fromWhatYouKnow:
        'For walking, writing a reward function (“move forward, don’t fall”) is easy. Now try writing a reward function for **folding a crumpled t-shirt** or **cracking an egg into a pan**—impossible! Instead, **Imitation Learning** records human teleoperation demos (via VR headsets or leader-arm exoskeletons) and trains a neural network to predict future human actions directly from camera images!',
      mentalModel:
        'Why did naive Behavior Cloning (MSE regression) fail for 20 years? Two killer bugs: **(1) Multimodal Averaging**: if half your demos go LEFT around an obstacle and half go RIGHT, MSE averages them and drives straight INTO the obstacle!! **(2) Compounding Drift**: tiny errors snowball off-distribution! **Diffusion Policies** crush Bug #1 by generating a whole crisp trajectory from noise (picking *either* clean left OR clean right!), and **Action Chunking (ACT)** crushes Bug #2 by predicting the next 16–50 steps as one smooth chunk!',
      whyNow:
        'Diffusion Policies and ACT (Action Chunking with Transformers) are the exact algorithms behind the explosion of bimanual dexterous manipulation demos (ALOHA, Mobile ALOHA, Figure, Physical Intelligence)!',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Recognize this equation from image generators like Stable Diffusion—except instead of denoising blurry RGB pixels into a cat photo, a **Diffusion Policy** denoises a blurry squiggle of random numbers $A_t^K$ into a silky-smooth 16-step trajectory of robot hand positions $A_t^0$ conditioned on what the cameras see right now ($O_t$)!',
        symbols: [
          { sym: 'A_t^k', reads: '“noisy action chunk at denoising step k”', meaning: 'A whole future sequence of $H$ robot actions (e.g., next 0.5 seconds of arm/finger targets) at noise level $k$.' },
          { sym: '\\varepsilon_\\theta(O_t, A_t^k, k)', reads: '“learned noise-prediction network”', meaning: 'A U-Net or Transformer that looks at live camera images $O_t$ and predicts what noise to subtract from the candidate trajectory.' },
          { sym: '\\sigma z', reads: '“Langevin noise term”', meaning: 'Small Gaussian noise added during intermediate steps (set to 0 on the final step) to sample cleanly from multimodal action distributions.' },
        ],
      },
    ],
    workedExample: {
      title: 'Why MSE Regression Crashes Into a Coffee Mug — While Diffusion Succeeds',
      setup:
        'A robot arm approaches a barrier at $y = 0$. Half of the human teleoperation demos swerve cleanly left ($y = +0.20\\,\\text{m}$); the other half swerve cleanly right ($y = -0.20\\,\\text{m}$).',
      steps: [
        {
          label: 'Step 1 — What standard MSE Behavior Cloning predicts',
          detail: 'MSE minimizes $\\frac{1}{2}(a - 0.20)^2 + \\frac{1}{2}(a - (-0.20))^2$, whose exact mathematical minimum is the average: $a^* = \\frac{+0.20 + (-0.20)}{2} = 0.00\\,\\text{m}$—**slamming dead-center into the barrier!**',
        },
        {
          label: 'Step 2 — What a Diffusion Policy predicts',
          detail: 'Starting from a random Gaussian draw $A^K \\sim \\mathcal{N}(0, I)$, the learned score field $\\nabla \\log p(A|O)$ has two sharp valleys at +0.20 and -0.20. Denoising rolls cleanly into +0.20 (50% of runs) OR -0.20 (50% of runs)—0% crashes!',
        },
        {
          label: 'Step 3 — Why predicting a 16-step chunk (Action Chunking) stops hesitation',
          detail: 'Once the robot commits to a 16-step chunk swerving left and executes 8 steps before re-planning, it glides smoothly around the barrier instead of jittering back and forth between left and right at every 20 ms frame!',
        },
      ],
      takeaway:
        'Representing robot actions as **multimodal denoised chunks** instead of single-step averages unlocked human-level dexterity from just 50–100 teleoperation demonstrations.',
    },
    misconception: {
      myth: '“Diffusion Policies are too slow for real-time robot control because Stable Diffusion takes 50 steps.”',
      reality:
        'Action chunks are tiny ($16 \\times 14$ numbers vs. $512 \\times 512 \\times 3$ image pixels!). Using DDIM or Flow Matching (just 4–10 denoising steps), a Diffusion Policy runs at **20–100 Hz** on a single onboard Jetson Orin—and because each chunk covers 0.5 seconds, the robot moves effortlessly in real time!',
    },
  },

  'rob-18-vla-deployment': {
    prereqAnchor: 'LLMs / Vision-Language Models, diffusion policies (Ch. 17) & PD control (Ch. 9)',
    bridge: {
      fromWhatYouKnow:
        'In cognitive science (Daniel Kahneman’s *Thinking, Fast and Slow*), your brain uses **System 2** (slow, deliberate reasoning + language) to plan “pick up the spilled sponge and wipe the counter,” while **System 1** (fast, automatic muscle memory) smoothly coordinates 30 muscles at 100 Hz without conscious thought. Frontier humanoid foundation models (Figure Helix, Physical Intelligence $\\pi_0$, NVIDIA GR00T) use this EXACT two-speed **VLA** architecture—guarded by a 1 kHz mathematical safety shield!',
      mentalModel:
        'Think of a 3-layer clock-speed pyramid running simultaneously on the humanoid’s onboard compute: **Top (5–10 Hz)**: a Vision-Language Model understands your English command and points out objects. **Middle (50–100 Hz)**: a Flow/Diffusion Action Expert turns those embeddings into silky whole-body trajectories. **Bottom (1,000 Hz)**: a deterministic PD + Control Barrier Function (CBF) safety layer guarantees the robot NEVER violates torque limits, joint limits, or collides with a human even if the neural net hallucinates!',
      whyNow:
        'This capstone chapter ties together EVERYTHING from Chapter 1 to Chapter 17: kinematics, dynamics, QDD hardware, state estimation, RL balance, diffusion dexterity, and VLM reasoning working as one unified humanoid stack.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why not run ONE giant 7-billion-parameter Vision-Language-Action model directly at 1,000 Hz? Physics and memory bandwidth! A 7B VLM takes ~100 ms per forward pass (10 Hz)—way too slow to catch a slipping coffee cup or stabilize a bipedal ankle! Decoupling the slow semantic brain (7 Hz) from the fast lightweight Flow-Matching action head (100 Hz) and the deterministic C++ safety shield (1 kHz) gives you BOTH high-level intelligence AND millisecond reflexes!',
        symbols: [
          { sym: '\\text{VLM (System 2, 7 Hz)}', reads: '“Vision-Language backbone”', meaning: 'Pretrained multimodal Transformer parsing natural language (“hand me the blue screwdriver”) and scene semantics into latent goal tokens.' },
          { sym: '\\text{Flow/Diffusion Policy (100 Hz)}', reads: '“System 1 visuomotor action head”', meaning: 'Lightweight neural action expert generating smooth continuous whole-body joint/hand chunks conditioned on live cameras + System 2 tokens.' },
          { sym: '\\text{PD / CBF Safety Shield (1 kHz)}', reads: '“Control Barrier Function filter”', meaning: 'Fast quadratic-program guardrail enforcing $\\dot{h}(x) + \\alpha h(x) \\ge 0$ so the robot stays mathematically inside safe force/collision boundaries.' },
        ],
      },
    ],
    workedExample: {
      title: 'How a Control Barrier Function (CBF) Stops a Hallucinating VLA in 1 ms',
      setup:
        'Suppose a VLA hand policy moves toward a human’s arm at distance $h(x) = 0.25\\,\\text{m}$ (safety requires $h(x) \\ge 0$) and suddenly hallucinates a fast approach command $v_{\\text{VLA}} = -1.2\\,\\text{m/s}$ (closing at 1.2 m/s!). The 1 kHz CBF safety shield uses braking rate $\\alpha = 2.0\\,\\text{s}^{-1}$.',
      steps: [
        {
          label: 'Step 1 — Evaluate the CBF safety inequality $\\dot{h}(x) + \\alpha h(x) \\ge 0$',
          detail: 'Since $\\dot{h} = v_{\\text{safe}}$, the barrier requires $v_{\\text{safe}} \\ge -\\alpha h(x) = -(2.0)(0.25) = -0.50\\,\\text{m/s}$ (approach speed may NOT exceed 0.50 m/s at 25 cm!).',
        },
        {
          label: 'Step 2 — Project the unsafe VLA command onto the safe set',
          detail: 'The 1-line CBF-QP solves $\\min \\|v - v_{\\text{VLA}}\\|^2$ subject to $v \\ge -0.50$, instantly clamping $v_{\\text{safe}} = -0.50\\,\\text{m/s}$ in 0.05 milliseconds!',
        },
        {
          label: 'Step 3 — Watch automatic exponential deceleration as $h(x) \\to 0$',
          detail: 'At 10 cm distance, speed automatically caps at $-0.20\\,\\text{m/s}$; at 2 cm, $-0.04\\,\\text{m/s}$; at $h = 0$, $v \\ge 0$—the robot glides to a feather-soft stop right at the safety boundary without EVER making hard contact!',
        },
      ],
      takeaway:
        'Never deploy an end-to-end neural net straight to 200 N·m humanoid motors: pairing learned VLA intelligence with a 1 kHz analytical safety shield is how real humanoids earn ISO certification alongside humans.',
    },
    misconception: {
      myth: '“Generalist VLA foundation models make classical kinematics, dynamics, and control obsolete.”',
      reality:
        'The exact opposite! Every leading deployed humanoid combines BOTH: classical state estimation (Ch. 13), QDD actuator impedance (Ch. 8–9), RL/MPC locomotion (Ch. 15–16), and CBF safety shields (Ch. 18) form the bedrock that lets VLAs operate safely in the physical world.',
    },
  },
};
