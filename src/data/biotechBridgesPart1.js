/**
 * Knowledge Bridges, Symbol Decoders, Worked Numerical Examples & Misconception Busters
 * Biotechnology & Synthetic Biology Volume — Chapters 1 to 9
 * Written for learners with a standard university STEM/CS background.
 */

export const BIOTECH_BRIDGES_PART_1 = {
  'bio-01-dna-central-dogma': {
    prereqAnchor: 'Intro chemistry, base-4 combinatorics & basic CS compiler analogies',
    bridge: {
      fromWhatYouKnow:
        'If you’ve ever written code, biology’s **Central Dogma** is literally a software compilation pipeline! **DNA** is your permanent read-only source repository stored safely in the nucleus (base-4 alphabet: `A, T, C, G`). **mRNA** is a temporary single-file build artifact copied from one gene, and the **Ribosome** is a nanoscale 3D printer that reads 3-letter opcodes (**codons**) and outputs a folded **Protein** machine!',
      mentalModel:
        'Think of double-stranded DNA as a zipper where `A` always snaps to `T` (2 weak magnets) and `G` always snaps to `C` (3 stronger magnets). Because every 3 letters encode 1 amino acid ($4^3 = 64$ possible opcodes for only 20 amino acids), multiple synonyms map to the same building block—giving life built-in error tolerance!',
      whyNow:
        'Every single biotech breakthrough—from mRNA vaccines to CRISPR gene editing and AlphaFold—edits, reads, or compiles this exact 4-letter to 20-letter translation layer.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why do biologists obsess over $5\' \\to 3\'$ directionality? Just like English reads left-to-right, every cellular enzyme (DNA polymerase, RNA polymerase, ribosomes) is a one-way train that can ONLY build new strands in the $5\' \\to 3\'$ direction. That means the two complementary strands of DNA must run head-to-tail (antiparallel) like a two-lane highway!',
        symbols: [
          { sym: '5\' \\to 3\'', reads: '“five-prime to three-prime”', meaning: 'Chemical numbering of the sugar carbons—tells you the exact reading/synthesis direction of every DNA or RNA strand.' },
          { sym: '4^3 = 64', reads: '“four cubed equals 64 codons”', meaning: 'All possible 3-letter words from `{A, U, C, G}`: 61 encode the 20 amino acids, and 3 (`UAA, UAG, UGA`) act as `return;` STOP commands.' },
        ],
      },
      {
        plainEnglish:
          'Not all typos in DNA hurt equally! Changing the 3rd letter of a codon often produces the exact same amino acid (**Silent**), changing 1 amino acid alters shape/charge (**Missense**—like Sickle-Cell Disease), turning an amino acid into a STOP prematurely chops off the protein (**Nonsense**), and deleting 1 letter shifts EVERY triplet afterward into total gibberish (**Frameshift**)!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Tracing the Exact Single-Letter Typo Behind Sickle-Cell Disease',
      setup:
        'Look at the first 21 DNA letters of the human $\\beta$-globin gene (`HBB`): `ATG GTG CAT CTG ACT CCT GAG`. Let’s transcribe, translate, and mutate position 20 from `A` to `T`!',
      steps: [
        {
          label: 'Step 1 — Transcribe coding DNA to mRNA (swap `T → U`)',
          detail: 'mRNA becomes `AUG GUG CAU CUG ACU CCU GAG`. Reading the triplet codon table gives: `Met–Val–His–Leu–Thr–Pro–Glu` (normal hemoglobin!).',
        },
        {
          label: 'Step 2 — Introduce the single-letter mutation (`GAG → GTG`)',
          detail: 'Codon 7 (`GAG` → `GUG`) swaps negatively charged water-loving **Glutamate (Glu)** for oily water-hating **Valine (Val)**!',
        },
        {
          label: 'Step 3 — Compare with a silent 3rd-base swap (`GAG → GAA`)',
          detail: 'Both `GAG` and `GAA` translate to **Glu**! So mutating letter 21 (`G → A`) is 100% harmless, whereas mutating letter 20 (`A → T`) exposes a sticky hydrophobic Val patch that makes hemoglobin chains clump into rigid sickled fibers!',
        },
      ],
      takeaway:
        'One single A→T letter flip out of 3 billion base pairs transforms a life-sustaining oxygen carrier into a deadly polymer—and is the exact target cured by Casgevy (the first FDA-approved CRISPR medicine)!',
    },
    misconception: {
      myth: '“One gene always makes exactly one fixed protein.”',
      reality:
        'Not in humans! Through **alternative splicing**, cells cut and paste different exons from the same gene—letting ~20,000 human genes generate well over 100,000 distinct protein isoforms!',
    },
  },

  'bio-02-proteins-thermodynamics': {
    prereqAnchor: 'Intro thermodynamics ($\\Delta G = \\Delta H - T\\Delta S$) & natural logarithms',
    bridge: {
      fromWhatYouKnow:
        'In chemistry, $\\Delta G = \\Delta H - T\\Delta S < 0$ means a process happens spontaneously on its own. In biotech, that exact same formula governs TWO billion-dollar questions: **(1) Will my engineered protein stay folded at 37 °C without clumping?** and **(2) How tightly will my antibody drug latch onto a tumor receptor ($K_d$)?**',
      mentalModel:
        'Think of $K_d$ (dissociation constant) as the “stickiness concentration” of a drug: it’s the exact drug concentration needed to occupy **50%** of your target receptors. Tiny $K_d$ (like $1\\,\\text{nM}$ = 1 billionth of a mole/L) means super-glue binding—you barely need any drug! Huge $K_d$ (like $1\\,\\text{mM}$) means weak velcro.',
      whyNow:
        'Protein engineers spend their careers shaving a few kcal/mol off $\\Delta G$—because every $-1.4\\,\\text{kcal/mol}$ strengthens drug binding by an entire **10×**!',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Because $\\Delta G$ and $K_d$ are linked by a **logarithm** ($\\Delta G = RT \\ln K_d$), small linear improvements in energy produce MASSIVE exponential gains in binding strength! Remember this magic number at body temperature (37 °C): $RT \\ln(10) = 1.42\\,\\text{kcal/mol}$ per factor of 10 in $K_d$.',
        symbols: [
          { sym: '\\Delta G = \\Delta H - T\\Delta S', reads: '“delta-G (Gibbs free energy)”', meaning: 'Net spontaneity: bond energy gained ($\\Delta H$) minus entropy cost ($T\\Delta S$). More negative = more stable fold or tighter drug binding.' },
          { sym: 'K_d = \\frac{[P][L]}{[PL]}', reads: '“K-sub-d (dissociation constant)”', meaning: 'Concentration of free drug $[L]$ where half of protein targets are bound. Lower $K_d$ = tighter binding!' },
        ],
      },
      {
        plainEnglish:
          'Why do proteins fold up into balls in water? Picture oil droplets clumping in a glass of water: water molecules hate touching oily side chains and freeze into rigid icy cages around them (low entropy!). When the protein collapses and buries its oily residues in the middle, those trapped water molecules burst free—generating a huge entropy bonus that locks the protein folded!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'How Much Binding Energy Separates a Weak Hit (10 μM) From a Blockbuster Drug (1 nM)?',
      setup:
        'An initial high-throughput screen discovers a weak small-molecule binder with $K_d = 10\\,\\mu\\text{M} = 10^{-5}\\,\\text{M}$. Medicinal chemists want to optimize it to clinical potency: $K_d = 1\\,\\text{nM} = 10^{-9}\\,\\text{M}$ at 37 °C ($RT \\ln 10 = 1.42\\,\\text{kcal/mol}$).',
      steps: [
        {
          label: 'Step 1 — Compute the required affinity boost ratio',
          detail: '$\\frac{10^{-5}\\,\\text{M}}{10^{-9}\\,\\text{M}} = 10^4$ (10,000× tighter binding = 4 orders of magnitude!).',
        },
        {
          label: 'Step 2 — Convert 4 orders of magnitude into $\\Delta\\Delta G$',
          detail: '$\\Delta\\Delta G = -4 \\times 1.42\\,\\text{kcal/mol} = -5.68\\,\\text{kcal/mol}$.',
        },
        {
          label: 'Step 3 — Translate into concrete atomic interactions',
          detail: 'One buried hydrophobic methyl group adds ~$-0.7\\,\\text{kcal/mol}$ and one well-aligned hydrogen bond adds ~$-1.5\\,\\text{kcal/mol}$—so just 3–4 precision atomic tweaks transform a weak screening hit into a 10,000× more potent nanomolar drug!',
        },
      ],
      takeaway:
        'Exponential thermodynamics ($K_d = e^{\\Delta G / RT}$) explains why moving a single atom by 0.5 Å can make or break a billion-dollar therapeutic!',
    },
    misconception: {
      myth: '“Proteins are rock-solid rigid sculptures with huge stabilizing energies.”',
      reality:
        'Surprising fact: a typical 150-residue protein has a net folding stability of only −5 to −15 kcal/mol—the energy of just 3–5 hydrogen bonds! That razor-thin margin lets enzymes breathe, flex, and get cleanly recycled by the cell.',
    },
  },

  'bio-03-enzymes-kinetics': {
    prereqAnchor: 'Algebraic fractions, asymptotes & basic reaction rates',
    bridge: {
      fromWhatYouKnow:
        'Picture a busy grocery store checkout lane (the **enzyme**) scanning items (**substrate** $[S]$). When the store is almost empty, doubling shoppers doubles checkout speed (linear!). Once the checkout line backs up, the cashier is scanning flat-out at maximum human speed (**$V_{\\max}$**) and adding more shoppers doesn’t speed up the register at all! That exact saturation curve is **Michaelis–Menten kinetics**.',
      mentalModel:
        'Two numbers tell you everything about an enzyme: **$V_{\\max}$** is its top speed ceiling when completely flooded with substrate, and **$K_m$** is the substrate concentration where the enzyme runs at **exactly half top speed** ($V_{\\max}/2$). Small $K_m$ = enzyme grabs substrate greedily even when scarce!',
      whyNow:
        'Over 50% of FDA-approved small-molecule drugs (statins, aspirin, HIV protease inhibitors, Paxlovid) work as enzyme inhibitors—Michaelis–Menten math tells you *how* a drug blocks its target and what dose you need.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Check the two extreme limits of $v = \\frac{V_{\\max}[S]}{K_m + [S]}$ in your head! When $[S]$ is tiny ($[S] \\ll K_m$), ignore $[S]$ in the denominator: $v \\approx (V_{\\max}/K_m)[S]$ (a straight line!). When $[S]$ is huge ($[S] \\gg K_m$), ignore $K_m$ so $[S]$ cancels: $v \\approx V_{\\max}$ (flat ceiling!). And right at $[S] = K_m$, $v = V_{\\max}/2$!',
        symbols: [
          { sym: 'V_{\\max} = k_{\\text{cat}}[E]_T', reads: '“V-max (maximum reaction speed)”', meaning: 'Top speed when 100% of enzyme molecules $[E]_T$ are busy working at turnover rate $k_{\\text{cat}}$ reactions/sec.' },
          { sym: 'K_m', reads: '“K-sub-m (Michaelis constant)”', meaning: 'Substrate concentration for half-max speed. Also roughly reflects how tightly the enzyme binds substrate.' },
          { sym: 'k_{\\text{cat}} / K_m', reads: '“catalytic efficiency”', meaning: 'The ultimate enzyme grade: how fast it captures AND converts scarce substrate (capped by water diffusion around $10^9\\,\\text{M}^{-1}\\text{s}^{-1}$).' },
        ],
      },
      {
        plainEnglish:
          'When an enzyme hits $k_{\\text{cat}}/K_m \\approx 10^8\\text{–}10^9\\,\\text{M}^{-1}\\text{s}^{-1}$, evolution has literally hit the speed limit of physics—the enzyme converts substrate faster than Brownian diffusion can deliver the next molecule to its mouth!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'How a Competitive Drug (Statins / Methotrexate) Shifts Enzyme Speed',
      setup:
        'An enzyme has $V_{\\max} = 100\\,\\mu\\text{M/s}$ and $K_m = 20\\,\\mu\\text{M}$, operating in a cell where substrate concentration is $[S] = 20\\,\\mu\\text{M}$. Now we administer a competitive inhibitor drug at $[I] = 45\\,\\mu\\text{M}$ with inhibition constant $K_i = 15\\,\\mu\\text{M}$.',
      steps: [
        {
          label: 'Step 1 — Compute baseline speed without the drug',
          detail: 'Since $[S] = K_m = 20\\,\\mu\\text{M}$, baseline velocity is $v_0 = \\frac{100 \\times 20}{20 + 20} = 50.0\\,\\mu\\text{M/s}$ (50% of $V_{\\max}$).',
        },
        {
          label: 'Step 2 — Compute the competitive inhibitor factor $\\alpha = 1 + [I]/K_i$',
          detail: '$\\alpha = 1 + 45/15 = 4.0$. The drug raises apparent $K_m^{\\text{app}} = \\alpha K_m = 4 \\times 20 = 80\\,\\mu\\text{M}$ while $V_{\\max}$ remains $100\\,\\mu\\text{M/s}$.',
        },
        {
          label: 'Step 3 — Compute inhibited reaction velocity',
          detail: '$v_{\\text{drug}} = \\frac{100 \\times 20}{80 + 20} = 20.0\\,\\mu\\text{M/s}$—a 60% drop in enzyme activity! Notice that if the cell accumulates huge substrate ($[S] = 2{,}000\\,\\mu\\text{M}$), substrate outcompetes the drug and $v \\to 96\\,\\mu\\text{M/s}$!',
        },
      ],
      takeaway:
        'Competitive drugs lose effectiveness if natural substrate builds up behind the blockage—which is why non-competitive and covalent inhibitors are prized when intracellular substrate levels surge!',
    },
    misconception: {
      myth: '“Enzymes supply extra energy to make thermodynamically unfavorable reactions ($\\Delta G > 0$) run backward.”',
      reality:
        'Never! Enzymes ONLY lower the activation hill $\\Delta G^\\ddagger$—they speed up forward and reverse rates equally and NEVER shift the equilibrium $\\Delta G$. To drive an uphill reaction, cells couple it to ATP hydrolysis ($\\Delta G \\approx -7.3\\,\\text{kcal/mol}$)!',
    },
  },

  'bio-04-promoters-hill': {
    prereqAnchor: 'Sigmoidal functions (like logistic/ReLU in ML) & Boolean logic gates',
    bridge: {
      fromWhatYouKnow:
        'In computer engineering, transistors turn sloppy analog voltages into crisp `0` and `1` digital signals using a steep threshold curve. In machine learning, a sigmoid $\\sigma(z)$ squashes numbers cleanly between 0 and 1. Inside a cell, the **Hill function** $x^n / (K^n + x^n)$ is biology’s native transistor—turning smooth protein levels into sharp ON/OFF gene switches!',
      mentalModel:
        'Why does **cooperativity** ($n > 1$) sharpen a switch? Imagine a bank vault requiring **4 people** ($n = 4$) to turn keys at the same time: if few people are around, the probability of all 4 showing up scales as $x^4$ (nearly zero!). The moment concentration crosses $K$, $x^4$ explodes upward—snapping the gene cleanly from OFF to ON!',
      whyNow:
        'Promoters and Hill functions are the `if/else` statements of synthetic biology—essential for engineering cancer-sensing CAR-T cells and living biosensors.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Compare the numerator of the two Hill curves: **Activation** puts $x^n$ on top (0 when $x=0$, climbs to 1 when $x \\gg K$), while **Repression** puts $K^n$ on top (1 when $x=0$, drops to 0 when $x \\gg K$). Notice they ALWAYS add up to 1: $f_{\\text{act}}(x) + f_{\\text{rep}}(x) = 1$!',
        symbols: [
          { sym: 'K', reads: '“half-activation / repression threshold”', meaning: 'Transcription factor concentration where promoter output sits right at 50%.' },
          { sym: 'n', reads: '“Hill coefficient (cooperativity)”', meaning: 'Controls steepness: $n = 1$ is gentle Michaelis–Menten; $n = 2\\text{–}4$ is a crisp digital switch.' },
        ],
      },
      {
        plainEnglish:
          'Nature invented Boolean logic 3 billion years before George Boole! The *E. coli* `lac` operon saves precious ATP by running `if (lactose && !glucose) { build_lactose_enzymes(); }`—built physically out of two binding pockets sitting side-by-side on the same stretch of promoter DNA!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Why Cooperativity n = 4 Beats n = 1 by 27× in Switching Sharpness',
      setup:
        'Let’s measure how much extra input protein $x$ you need to flip a gene from **10% ON** ($f = 0.1$) to **90% ON** ($f = 0.9$) for $n = 1$ vs. $n = 4$ (with $K = 10\\,\\text{nM}$).',
      steps: [
        {
          label: 'Step 1 — Solve $\\frac{x^n}{K^n + x^n} = 0.1$ and $= 0.9$ in general',
          detail: 'Rearranging gives $(x/K)^n = 1/9$ at 10% and $(x/K)^n = 9$ at 90%. Dividing the two gives the universal dynamic-range ratio: $\\frac{x_{90}}{x_{10}} = 81^{1/n}$!',
        },
        {
          label: 'Step 2 — Plug in $n = 1$ (no cooperativity)',
          detail: '$x_{90} / x_{10} = 81^{1/1} = 81\\times$! The cell has to manufacture an enormous **81-fold** surge in transcription factor just to switch from dim to bright.',
        },
        {
          label: 'Step 3 — Plug in $n = 4$ (cooperative tetramer like LacI)',
          detail: '$x_{90} / x_{10} = 81^{1/4} = 3\\times$! Just a tiny **3-fold** change flips the gene cleanly from 10% OFF to 90% ON!',
        },
      ],
      takeaway:
        'Remember the magic identity $x_{90}/x_{10} = 81^{1/n}$: cooperativity turns sluggish biochemical soup into crisp digital switches!',
    },
    misconception: {
      myth: '“The Hill coefficient $n$ literally equals the exact number of binding sites on the DNA.”',
      reality:
        'Actually, $n$ is an *effective* steepness parameter—it is ALWAYS bounded above by the number of physical binding sites (and can even be fractional like $n = 2.6$ depending on binding interaction energies!).',
    },
  },

  'bio-05-synthetic-circuits': {
    prereqAnchor: 'Coupled 1st-order ODEs ($du/dt, dv/dt$), steady states & feedback loops',
    bridge: {
      fromWhatYouKnow:
        'In digital electronics, how do you build 1 bit of SRAM memory? Wire two `NOT` gates back-to-back in a loop (`A → NOT → B → NOT → A`)—a flip-flop! And how do you build a ring oscillator clock? Wire **three** `NOT` gates in a ring! Synthetic biologists built those EXACT two electronic circuits out of real DNA genes inside living *E. coli*!',
      mentalModel:
        'In the **Genetic Toggle Switch**, Protein A shuts off Gene B, and Protein B shuts off Gene A. Once Protein A is HIGH, it keeps B pinned at zero—so nothing can stop A! Now squirt in a brief chemical drop that temporarily blocks A: B wakes up, shoots HIGH, and pins A at zero forever—even AFTER you wash the chemical away! The cell *remembers* the event!',
      whyNow:
        'Memory latches and oscillators turn living cells into programmable computers capable of recording past gut inflammation, releasing insulin in rhythms, or counting cell divisions.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Look at the two terms on the right of $\\frac{du}{dt} = \\frac{\\alpha_1}{1 + v^\\beta} - u$: the fraction is **production** of Protein $u$ (throttled down by Repressor $v$ via a Hill curve!), and $-u$ is **degradation/dilution** as the cell grows and divides! At steady state ($du/dt = 0$), production equals degradation.',
        symbols: [
          { sym: '\\alpha_1, \\alpha_2', reads: '“promoter synthesis strengths”', meaning: 'Maximum protein production rate when the opposing repressor is completely absent.' },
          { sym: '\\beta, \\gamma', reads: '“repressor cooperativities”', meaning: 'Must be $> 1$ (steep Hill switches!) to bend the nullclines into an S-shape that creates 2 stable memory states.' },
        ],
      },
      {
        plainEnglish:
          'Why does adding a THIRD repressor turn a stable memory latch into an endless **Repressilator** clock? Follow the dominoes: A shuts off B → B drops → C wakes up → C shuts off A → A drops → B wakes up → forever! Because transcription and translation introduce a natural time delay, the ring never settles down.',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Finding the Two Memory States of a Symmetric Toggle Switch',
      setup:
        'Take a symmetric Toggle Switch with $\\alpha_1 = \\alpha_2 = 6.0$ and cooperativity $\\beta = \\gamma = 3$ (try these exact numbers live in the **Biotech Lab → Synthetic Circuit** tab!).',
      steps: [
        {
          label: 'Step 1 — Check the State-1 attractor (`u HIGH, v LOW`)',
          detail: 'Suppose $u \\approx 5.99$. Plug into $v = \\frac{6}{1 + u^3} = \\frac{6}{1 + 5.99^3} = \\frac{6}{216} \\approx 0.028$. Now plug $v = 0.028$ back into $u = \\frac{6}{1 + 0.028^3} = 5.9999$! Self-consistent stable memory state: $(u, v) \\approx (6.0, 0.03)$!',
        },
        {
          label: 'Step 2 — Check the symmetric State-2 attractor (`u LOW, v HIGH`)',
          detail: 'By symmetry, $(u, v) \\approx (0.03, 6.0)$ is an equally stable second memory state—200× separation between ON and OFF!',
        },
        {
          label: 'Step 3 — Check what happens if cooperativity drops to $\\beta = \\gamma = 1$',
          detail: 'With $n = 1$, $u = 6/(1+v)$ and $v = 6/(1+u)$ force $u = v = 2.0$ as the ONLY positive solution—bistability vanishes and memory is completely wiped out!',
        },
      ],
      takeaway:
        'Nonlinear cooperativity ($n \\ge 2$) isn’t an optional detail—it is the mathematical prerequisite for biological memory and oscillation.',
    },
    misconception: {
      myth: '“Synthetic gene circuits are as clean and noiseless as silicon circuits.”',
      reality:
        'No! Single cells often contain only 10–50 copies of a transcription factor, so **stochastic molecular noise** (Poisson bursts) can randomly flip weak toggle switches or cause repressilator clocks to drift out of sync across sibling cells.',
    },
  },

  'bio-06-metabolism-fba': {
    prereqAnchor: 'Linear algebra ($Ax = 0$ null space) & Linear Programming (LP)',
    bridge: {
      fromWhatYouKnow:
        'Imagine a giant city subway or logistics supply chain with 2,000 intersections (**metabolites**) and 2,500 one-way roads (**enzymatic reactions**). You don’t know the exact speed of every single truck, yet you STILL know one ironclad rule at steady rush hour: **cars entering any intersection MUST equal cars leaving it ($S v = 0$)!** Maximizing factory output subject to road speed limits is plain **Linear Programming**—called **Flux Balance Analysis (FBA)**!',
      mentalModel:
        'The **stoichiometric matrix** $S$ is simply the cell’s chemical recipe table: rows are molecules (`Glucose, ATP, Pyruvate...`), columns are reactions (`+1` if produced, `-1` if consumed). Asking a computer to maximize growth flux $c^T v$ subject to $Sv = 0$ predicts how a living microbe reroutes sugar after ANY gene knockout in under 10 milliseconds!',
      whyNow:
        'FBA is the workhorse of industrial biomanufacturing—engineering yeast and bacteria to brew insulin, sustainable jet fuel, spider silk, and pharmaceutical precursors at ton scale.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why is FBA a **Linear Program** (globally solvable in milliseconds!) instead of a hideous 2,500-equation nonlinear ODE? Because we assume the cell is in balanced exponential growth ($d[X]/dt = 0$), which turns differential equations into simple linear balance equations $Sv = 0$!',
        symbols: [
          { sym: 'S \\in \\mathbb{R}^{m \\times r}', reads: '“stoichiometric matrix”', meaning: 'Entry $S_{ij}$ is how many molecules of metabolite $i$ are made ($>0$) or consumed ($<0$) by reaction $j$.' },
          { sym: 'v \\in \\mathbb{R}^r', reads: '“reaction flux vector”', meaning: 'Speed of every enzymatic reaction in $\\text{mmol}/(\\text{gDW}\\cdot\\text{h})$.' },
          { sym: 'c^T v', reads: '“cellular objective”', meaning: 'Usually maximizes the synthetic **biomass reaction** (assuming evolution tuned microbes to grow as fast as physics allows).' },
        ],
      },
      {
        plainEnglish:
          'Here’s the metabolic engineer’s superpower: if a microbe wastes 30% of its glucose secreting useless acetate instead of your valuable drug, you run FBA in silico, test all possible double/triple gene knockouts ($v_j = 0$) in seconds, and find the exact deletions that force growth itself to co-produce your target molecule!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Solving a 3-Reaction Toy Metabolic Network by Hand',
      setup:
        'Suppose a microbe takes in Glucose at max rate $v_1 \\le 10$ (`→ Pyruvate`), then splits Pyruvate into either Biomass growth $v_2$ (yields 1 Biomass + 1 Waste) or Overflow ethanol $v_3$. Mass balance on Pyruvate is $v_1 - v_2 - v_3 = 0$, and enzyme capacity caps $v_2 \\le 7$.',
      steps: [
        {
          label: 'Step 1 — Write the stoichiometric balance $S v = 0$',
          detail: 'Row for Pyruvate: $[+1,\\; -1,\\; -1] \\begin{pmatrix} v_1 \\\\ v_2 \\\\ v_3 \\end{pmatrix} = 0 \\implies v_1 = v_2 + v_3$.',
        },
        {
          label: 'Step 2 — Maximize Biomass ($v_2$) under flux bounds',
          detail: 'Since $v_2 \\le 7$ and $v_1 \\le 10$, optimal growth hits $v_2^* = 7$ (eating 7 units of glucose), with up to $v_3 = 3$ available for overflow product.',
        },
        {
          label: 'Step 3 — Simulate a gene knockout ($v_2$ blocked: $v_2 = 0$)',
          detail: 'Clamping $v_2 = 0$ forces biomass to 0—instantly identifying gene 2 as an **essential gene** (and a great antibiotic target if this were a pathogen!).',
        },
      ],
      takeaway:
        'Without measuring a single enzyme $K_m$ or $k_{\\text{cat}}$, pure stoichiometry + Linear Programming accurately maps the metabolic wiring of entire genomes!',
    },
    misconception: {
      myth: '“FBA predicts exact intracellular concentrations of every metabolite in millimolar.”',
      reality:
        'No! FBA solves ONLY for **reaction rates (fluxes $v$)** at steady state—it says nothing directly about concentrations $[X]$ or transcriptional delays.',
    },
  },

  'bio-07-pcr-sequencing': {
    prereqAnchor: 'Exponential growth ($2^n$) & base-2 logarithms ($\\log_2$)',
    bridge: {
      fromWhatYouKnow:
        'You know the classic chessboard exponential story: doubling 1 grain of rice 30 times gives over **1 billion** grains ($2^{30} \\approx 1.07 \\times 10^9$)! **PCR** does that exact doubling trick to a single invisible DNA molecule inside a tiny plastic tube—turning 1 copy into a billion copies in 45 minutes so you can see it, clone it, or diagnose a virus!',
      mentalModel:
        'Each PCR cycle is a 3-temperature dance: **95 °C** unzips the double helix, **60 °C** lets two short custom DNA bookmarks (**primers**) lock onto the exact start and end of your target gene, and **72 °C** lets a volcanic heat-proof polymerase copy between the bookmarks! **qPCR** watches fluorescence rise in real time and records which cycle ($C_t$) crosses the finish line.',
      whyNow:
        'PCR is the “Hello World” of every wet lab, and Next-Generation Sequencing dropped reading a human genome from 3 billion USD in 2003 to under 200 USD today—fueling the entire AI-biology data explosion!',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why is a **smaller** $C_t$ number on a COVID/viral qPCR test *worse* (higher viral load)? Because if you start with 1,000× more virus copies, you need 10 **fewer** doubling cycles ($2^{10} = 1{,}024$) to cross the detector’s brightness threshold!',
        symbols: [
          { sym: 'N_n = N_0(1 + E)^n', reads: '“copies after n cycles”', meaning: 'Starts at $N_0$ copies and multiplies by $(1+E)$ per cycle (ideal $E = 1.0 \\implies 2^n$).' },
          { sym: 'C_t', reads: '“Cycle Threshold”', meaning: 'The cycle number where fluorescence rises above background noise. Every −3.32 cycles = **10×** more starting DNA!' },
        ],
      },
      {
        plainEnglish:
          'Sequencing comes in two complementary flavors: **Illumina** shreds DNA into billions of 150-bp snippets and reads them cheaply with laser-colored nucleotides (great for counting genes & spotting SNPs), while **Oxford Nanopore** pulls single uncut 100,000-bp DNA strands straight through a protein nanopore—like reading an entire book chapter in one continuous pass without tearing the pages!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Calculating Viral Load Ratio From qPCR Cycle Thresholds',
      setup:
        'A diagnostic qPCR machine runs at efficiency $E = 95\\%$ ($1 + E = 1.95$). Patient A’s swab crosses threshold at $C_t = 19$, while Patient B crosses at $C_t = 29$.',
      steps: [
        {
          label: 'Step 1 — Compute the cycle gap $\\Delta C_t$',
          detail: '$\\Delta C_t = 29 - 19 = 10$ cycles.',
        },
        {
          label: 'Step 2 — Convert $\\Delta C_t$ into starting viral ratio using $(1 + E)^{\\Delta C_t}$',
          detail: '$\\frac{N_{0,A}}{N_{0,B}} = (1.95)^{10} \\approx 793\\times$ (compared to $2^{10} = 1{,}024\\times$ at ideal 100% efficiency!).',
        },
        {
          label: 'Step 3 — Estimate total copies after 30 cycles starting from just 10 molecules',
          detail: '$N_{30} = 10 \\times (1.95)^{30} \\approx 4.98 \\times 10^9$—nearly **5 billion** copies from 10 starting strands, before reagents deplete and the curve flattens into a plateau!',
        },
      ],
      takeaway:
        'Never judge starting DNA amount from the final end-point brightness (all tubes hit the same reagent plateau!)—ALWAYS measure during the exponential phase via $C_t$!',
    },
    misconception: {
      myth: '“Running 50 PCR cycles instead of 30 gives $2^{20}\\times$ more clean DNA.”',
      reality:
        'False! By cycle ~32–35, primers and dNTPs run out, polymerase weakens, and non-specific primer-dimer junk starts amplifying—ruining purity.',
    },
  },

  'bio-08-cloning-synthesis': {
    prereqAnchor: 'Modular software architecture & independent probability ($p^L$)',
    bridge: {
      fromWhatYouKnow:
        'Building a synthetic gene circuit in a bacterium is like compiling a C++ project: you have reusable library modules (`Promoter`, `Ribosome Binding Site`, `Protein Coding Sequence`, `Terminator`) that need to be linked cleanly into an executable binary—a circular DNA **plasmid**! **Golden Gate** and **Gibson Assembly** are the modern linkers that stitch 5–10 DNA modules together in a single test tube in 1 hour.',
      mentalModel:
        'In **Golden Gate Assembly**, each DNA part is flanked by a special 4-letter sticky overhang (`AATG`, `GCTT`, etc.) acting like uniquely keyed Lego connectors. Type IIS enzymes cut *beside* their recognition tag so the tag falls off—meaning only the exact right Lego sequence snaps permanently together!',
      whyNow:
        'DNA synthesis + Golden Gate assembly turned biology from manual scissor-and-tape craftsmanship into high-throughput automated engineering.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Every bacterial plasmid needs two infrastructure pieces just to stay alive: an **Origin of Replication (`Ori`)** telling the cell how many copies to maintain (e.g., 20 vs. 500 per cell), and an **Antibiotic Resistance marker** so when you plate bacteria on antibiotic agar, ONLY cells that successfully swallowed your plasmid survive!',
        symbols: [
          { sym: '\\text{Ori}', reads: '“Origin of Replication”', meaning: 'Sets plasmid copy number per cell (low-copy prevents toxic metabolic burden; high-copy maximizes protein yield).' },
          { sym: '\\text{RBS}', reads: '“Ribosome Binding Site”', meaning: 'Short RNA dock right before `AUG` that acts as a volume dial for how fast ribosomes translate your protein!' },
        ],
      },
      {
        plainEnglish:
          'Why can’t DNA printers just spit out an entire 10,000-bp gene in one unbroken chemical pass? Pure compound probability! Even at 99.5% chemical accuracy per base, the chance of zero errors drops exponentially as $0.995^L$—so printers synthesize short 200–300 bp pieces and stitch them enzymatically!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Why DNA Printers Cap Single Oligos Around ~250–300 Nucleotides',
      setup:
        'A phosphoramidite DNA synthesizer adds bases one-by-one with per-base coupling efficiency $p = 0.995$ (99.5%—only a 0.5% chance of missing a base!).',
      steps: [
        {
          label: 'Step 1 — Calculate full-length yield for a short 25-nt PCR primer',
          detail: '$Y_{25} = 0.995^{25} = 88.2\\%$—almost every strand is spotless!',
        },
        {
          label: 'Step 2 — Calculate yield for a 300-nt gene fragment',
          detail: '$Y_{300} = 0.995^{300} = 22.2\\%$—still usable after purification and error-correction enzymes.',
        },
        {
          label: 'Step 3 — Try printing a 2,000-nt full gene directly in one pass',
          detail: '$Y_{2000} = 0.995^{2000} = 0.0044\\%$ (only 4 perfect molecules out of 100,000!!). That’s why DNA synthesis companies print 200-nt overlapping tiles and assemble them via PCR + Gibson/Golden Gate!',
        },
      ],
      takeaway:
        'Exponential error compounding $p^L$ is the fundamental physical limit of chemical DNA synthesis—and why enzymatic synthesis + automated assembly pipelines dominate biotech.',
    },
    misconception: {
      myth: '“Putting the strongest possible promoter and highest-copy plasmid always yields the most protein.”',
      reality:
        'Often the opposite! Over-expressing a foreign protein hijacks all ribosomes and ATP (**metabolic burden**), causing cells to stop growing, clump the protein into dead inclusion bodies, or evolve mutations that delete your plasmid!',
    },
  },

  'bio-09-crispr-editing': {
    prereqAnchor: 'String pattern matching (CS) & base-pairing (Ch. 1)',
    bridge: {
      fromWhatYouKnow:
        'Think of editing a 3-billion-character text file (the human genome) with `Ctrl+F` + `Replace`. **CRISPR–Cas9** is a biological `Ctrl+F` engine: you type a 20-letter search query (**guide RNA**), load it into the **Cas9** protein, and it scans chromosomes until it finds a match sitting right next to a 3-letter `NGG` tag (**PAM**), then makes a cut!',
      mentalModel:
        'Standard **Cas9** is a pair of *scissors* (great for breaking/knocking out a gene via messy NHEJ glue). **Base Editing** breaks one blade of the scissors and tapes on a *pencil eraser* that flips single letters (`C→T` or `A→G`) cleanly without snapping the chromosome. **Prime Editing** tapes on a *Ctrl+F + Find-and-Replace word processor* (`pegRNA` + Reverse Transcriptase) that rewrites any short phrase cleanly!',
      whyNow:
        'In 2023, the FDA approved **Casgevy**—the first CRISPR cure for Sickle-Cell Disease—marking the arrival of programmable genetic medicine.',
    },
    sectionGuides: [
      {
        plainEnglish:
          'Why does Cas9 check the 8 letters closest to the `NGG` PAM (**the seed region**) so much more strictly than the far end? Because Cas9 unzips DNA like a physical zipper starting AT the PAM! A mismatch near the bottom of the zipper jams it shut immediately ($<30\\%$ activity), whereas a mismatch at the very tip still lets the zipper finish—causing risky off-target cuts elsewhere in the genome!',
        symbols: [
          { sym: '5\'-\\text{NGG}-3\'', reads: '“N-G-G PAM motif”', meaning: 'Any base (`A,T,C,G`) followed by two Guanines. SpCas9 will NEVER cut DNA unless `NGG` sits immediately downstream.' },
          { sym: '\\text{NHEJ vs. HDR}', reads: '“Non-Homologous End Joining vs. Homology-Directed Repair”', meaning: 'NHEJ = fast messy tape (creates random frameshift indels → gene knockout). HDR = precise copy-paste from a donor template (only active in dividing cells).' },
        ],
      },
      {
        plainEnglish:
          'Cutting both strands of DNA triggers cellular DNA-damage alarms (`p53`) and risks accidental chromosomal deletions. By disabling one of Cas9’s two cutter domains (`nCas9` nickase), **Base Editors** and **Prime Editors** rewrite DNA while keeping the backbone intact—working cleanly even in non-dividing brain, heart, and liver cells!',
        symbols: [],
      },
    ],
    workedExample: {
      title: 'Why a 20-Letter Guide RNA Is Unique in the 3-Billion-bp Human Genome',
      setup:
        'The human genome has $3 \\times 10^9$ base pairs (6 billion directional targets counting both strands). Let’s calculate how often a random 20-nt CRISPR target appears by chance—and why off-target checking is STILL vital!',
      steps: [
        {
          label: 'Step 1 — Count all possible 20-nucleotide DNA words',
          detail: '$4^{20} = 1.0995 \\times 10^{12}$ (over **1 trillion** possible 20-letter addresses—nearly 200× larger than the entire human genome!).',
        },
        {
          label: 'Step 2 — Expected exact matches in the human genome',
          detail: '$6 \\times 10^9 / 4^{20} \\approx 0.0055$—an exact 20-bp guide is virtually guaranteed unique!',
        },
        {
          label: 'Step 3 — Now allow up to 3 distal mismatches (Cas9’s real tolerance!)',
          detail: 'There are $\\binom{20}{3} \\times 3^3 = 1{,}140 \\times 27 = 30{,}780$ near-matches within 3 edits! Multiplying $0.0055 \\times 30{,}780 \\approx 170$ potential off-target sites across the genome—which is why bioinformatic guide scorers penalize near-matches and engineers use high-fidelity Cas9 variants!',
        },
      ],
      takeaway:
        'Exact 20-nt matching is unique in the human genome, but biological tolerance for 1–3 distal mismatches makes computational off-target scoring (and seed-region uniqueness) mandatory for safe CRISPR design!',
    },
    misconception: {
      myth: '“CRISPR–Cas9 itself directly pastes the new healthy DNA sequence into the genome.”',
      reality:
        'Not standard Cas9! Standard Cas9 ONLY cuts DNA—the *cell’s own repair machinery* (NHEJ or HDR) performs the actual editing. Only **Prime Editing** directly synthesizes the new edited DNA sequence right onto the nicked strand!',
    },
  },
};
