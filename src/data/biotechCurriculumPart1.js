/**
 * Biotechnology & Synthetic Biology Curriculum — Parts I to III (Ch. 1–9)
 * Molecular Foundations, Gene Regulation & Circuits, Reading & Writing DNA
 */

export const BIOTECH_TRACKS_PART_1 = [
  {
    id: 'bio-part-1',
    numeral: 'I',
    title: 'Molecular Foundations & Biophysics',
    level: 'Scratch',
    subtitle: 'DNA information coding, protein folding thermodynamics, and enzyme catalysis kinetics.',
    chapters: [
      {
        id: 'bio-01-dna-central-dogma',
        number: 1,
        title: 'DNA, RNA & The Central Dogma',
        subtitle: 'How four chemical bases store digital blueprints—and how ribosomes compile RNA into 3D molecular machines.',
        duration: '20 min',
        difficulty: 'Scratch',
        prerequisites: [],
        widget: 'bio-codon',
        labMode: 'crispr',
        objectives: [
          'Distinguish antiparallel $5\' \\to 3\'$ DNA strands and base-pair hydrogen bonding ($A=T$ vs. $G\\equiv C$).',
          'Transcribe coding DNA into mRNA and translate triplets using the 64-codon genetic code.',
          'Classify silent, missense, and nonsense point mutations by their impact on protein structure.',
        ],
        sections: [
          {
            heading: 'Digital Code in an Antiparallel Double Helix',
            paragraphs: [
              'Every living cell stores its operating system in double-stranded **DNA**—two antiparallel sugar-phosphate backbones running in opposite directions ($5\'\\to 3\'$ paired with $3\'\\to 5\'$). Complementary bases zip the strands together via hydrogen bonds: Adenine pairs with Thymine via **2 H-bonds** ($A = T$), while Guanine pairs with Cytosine via **3 H-bonds** ($G \\equiv C$), making GC-rich regions thermally much tougher to melt.',
              'Francis Crick’s **Central Dogma** describes the directional compilation pipeline: **RNA Polymerase** transcribes a gene into single-stranded **mRNA** (swapping $T \\to U$), and the **Ribosome** reads non-overlapping 3-letter **codons** to assemble a polypeptide chain of amino acids:',
            ],
            equation: '\\text{DNA } (5\'\\to 3\') \\xrightarrow{\\text{Transcription}} \\text{mRNA} \\xrightarrow{\\text{Translation}} \\text{Protein}, \\qquad 4^3 = 64 \\text{ codons} \\mapsto 20 \\text{ AAs} + 3 \\text{ stops}',
            aside: {
              label: 'Why 3-Letter Codons?',
              text: 'With 4 DNA letters, 2-letter words yield only $4^2 = 16$ combinations—not enough for 20 amino acids! Triplets give $4^3 = 64$ codons, creating built-in redundancy (“wobble” degeneracy) so many 3rd-base mutations leave the amino acid unchanged.',
            },
          },
          {
            heading: 'Point Mutations & Reading Frames',
            paragraphs: [
              'Because the ribosome steps strictly 3 bases at a time starting from `AUG` (Methionine), a single-base **substitution** alters at most one amino acid (Silent, Missense, or Nonsense), whereas inserting or deleting 1 or 2 bases causes a catastrophic **frameshift** that scrambles every downstream amino acid.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq1-1',
            prompt: 'Why does a DNA duplex with 70% GC content have a substantially higher melting temperature $T_m$ than a 30% GC duplex of the same length?',
            options: [
              'G–C pairs are heavier.',
              'G≡C pairs form 3 hydrogen bonds (plus stronger base stacking) compared to 2 hydrogen bonds for A=T.',
              'A–T pairs repel each other electrostatically.',
              'GC-rich DNA has a triple-stranded backbone.',
            ],
            answerIndex: 1,
            explanation: 'Each G≡C pair contributes 3 hydrogen bonds and stronger π–π base-stacking energy than A=T (2 H-bonds), requiring higher thermal energy to separate the strands.',
          },
          {
            id: 'bq1-2',
            prompt: 'In human β-globin (sickle-cell disease), a single nucleotide swap changes codon 6 from `GAG` (Glu, hydrophilic) to `GUG` (Val, hydrophobic). What mutation class is this?',
            options: ['Silent mutation', 'Missense mutation', 'Nonsense mutation', 'Frameshift deletion'],
            answerIndex: 1,
            explanation: 'Swapping one amino acid (Glu → Val) without creating a premature STOP codon or shifting the reading frame is a missense mutation.',
          },
        ],
        flashcards: [
          {
            front: 'What are the start codon and the three stop codons in the standard genetic code?',
            back: 'Start: `AUG` (Methionine). Stops: `UAA`, `UAG`, and `UGA`.',
          },
          {
            front: 'Why are insertions or deletions of 3 nucleotides far less destructive than inserting 1 or 2 nucleotides?',
            back: 'An in-frame indel of 3 bases adds/removes a single amino acid without shifting the downstream triplet reading frame.',
          },
        ],
      },
      {
        id: 'bio-02-proteins-thermodynamics',
        number: 2,
        title: 'Amino Acids, Protein Folding & ΔG',
        subtitle: 'How 20 chemical side chains collapse into nanoscale engines driven by Gibbs free energy and the hydrophobic effect.',
        duration: '22 min',
        difficulty: 'Scratch',
        prerequisites: ['bio-01-dna-central-dogma'],
        labMode: 'crispr',
        objectives: [
          'Relate protein stability and drug–receptor binding affinity $K_d$ to Gibbs free energy $\\Delta G = \\Delta H - T\\Delta S$.',
          'Explain why the hydrophobic effect drives water-soluble proteins to bury nonpolar side chains.',
          'Distinguish primary, secondary ($\\alpha$-helix, $\\beta$-sheet), tertiary, and quaternary structure.',
        ],
        sections: [
          {
            heading: 'Gibbs Free Energy & Dissociation Constant',
            paragraphs: [
              'A linear string of amino acids folds spontaneously into a unique 3D shape—and an antibody locks onto a viral spike protein—whenever the change in **Gibbs free energy** $\\Delta G$ is negative. The equilibrium **dissociation constant** $K_d$ links binding energy exponentially to measurable concentration:',
            ],
            equation: '\\Delta G = \\Delta H - T\\Delta S = RT \\ln K_d, \\qquad K_d = \\frac{[P][L]}{[PL]}',
            aside: {
              label: 'The 1.4 kcal/mol Rule of Thumb',
              text: 'At body temperature ($310\\,\\text{K}$, $RT \\approx 0.616\\,\\text{kcal/mol}$), improving binding energy by just $-1.42\\,\\text{kcal/mol}$ (roughly one well-placed hydrogen bond!) makes a drug bind **10× tighter** ($K_d$ drops 10-fold)!',
            },
          },
          {
            heading: 'The Hydrophobic Core & Marginal Stability',
            paragraphs: [
              'Contrary to naive intuition, folding is driven less by intra-protein bonds than by **water entropy**: burying oily nonpolar residues (Val, Leu, Ile, Phe) inside the core frees ordered “cage” water molecules back into bulk solvent ($\\Delta S_{\\text{water}} > 0$). Remarkably, most natural proteins are only marginally stable ($\\Delta G_{\\text{fold}} \\approx -5$ to $-15\\,\\text{kcal/mol}$)—just a few hydrogen bonds from unfolding, which allows enzymes to flex and cells to recycle them.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq2-1',
            prompt: 'Drug A binds its target receptor with $K_d = 1\\,\\text{nM}$, while Drug B binds with $K_d = 1\\,\\mu\\text{M}$. Which drug binds tighter, and by what factor?',
            options: [
              'Drug B binds 1,000× tighter.',
              'Drug A binds 1,000× tighter (lower $K_d$ means tighter affinity).',
              'They bind identically.',
              'Drug A binds 10× tighter.',
            ],
            answerIndex: 1,
            explanation: '$K_d$ is the concentration needed for 50% receptor occupancy—so $1\\,\\text{nM}$ reaches half-occupancy at 1,000× lower concentration than $1\\,\\mu\\text{M}$.',
          },
          {
            id: 'bq2-2',
            prompt: 'What is the dominant thermodynamic driving force that causes water-soluble globular proteins to collapse into a compact core?',
            options: [
              'Covalent peptide bonds forming between distant residues.',
              'The hydrophobic effect: releasing ordered water shells around nonpolar side chains increases solvent entropy.',
              'Gravitational attraction between amino acids.',
              'Magnetic alignment of nitrogen atoms.',
            ],
            answerIndex: 1,
            explanation: 'Sequestering hydrophobic side chains away from water increases water entropy ($-T\\Delta S_{\\text{water}} < 0$), overcoming the chain’s conformational entropy loss.',
          },
        ],
        flashcards: [
          {
            front: 'Write the relationship between binding free energy $\\Delta G$ and dissociation constant $K_d$.',
            back: '$\\Delta G = RT \\ln K_d$, where $K_d = [P][L]/[PL]$. Every $-1.4\\,\\text{kcal/mol}$ at 37 °C improves $K_d$ by 10×.',
          },
          {
            front: 'What do primary, secondary, tertiary, and quaternary protein structures describe?',
            back: 'Primary: amino-acid sequence. Secondary: local $\\alpha$-helices & $\\beta$-sheets. Tertiary: full 3D fold of one chain. Quaternary: multi-subunit assemblies (e.g., hemoglobin).',
          },
        ],
      },
      {
        id: 'bio-03-enzymes-kinetics',
        number: 3,
        title: 'Enzyme Catalysis & Michaelis–Menten Kinetics',
        subtitle: 'Lowering activation barriers by 10¹²×—and quantifying drug inhibition curves with Michaelis–Menten math.',
        duration: '24 min',
        difficulty: 'Scratch',
        prerequisites: ['bio-02-proteins-thermodynamics'],
        widget: 'bio-kinetics',
        labMode: 'pkpd',
        objectives: [
          'Derive and interpret $v = \\frac{V_{\\max}[S]}{K_m + [S]}$ and the turnover number $k_{\\text{cat}}$.',
          'Predict how competitive vs. non-competitive inhibitors shift apparent $K_m$ and $V_{\\max}$.',
          'Evaluate catalytic efficiency $k_{\\text{cat}}/K_m$ relative to the diffusion limit.',
        ],
        sections: [
          {
            heading: 'Transition-State Stabilization & Saturation',
            paragraphs: [
              'Enzymes do **not** alter a reaction’s equilibrium $\\Delta G$—instead, they stabilize the high-energy **transition state** to slash the activation barrier $\\Delta G^\\ddagger$, speeding up chemistry by factors of $10^6$ to $10^{17}$. Under the quasi-steady-state assumption ($d[ES]/dt \\approx 0$), reaction velocity follows the hyperbolic **Michaelis–Menten equation**:',
            ],
            equation: 'v = \\frac{V_{\\max}[S]}{K_m + [S]}, \\qquad V_{\\max} = k_{\\text{cat}}[E]_T, \\qquad \\eta_{\\text{cat}} = \\frac{k_{\\text{cat}}}{K_m}',
            aside: {
              label: 'How Drugs Block Enzymes',
              text: 'Over half of all small-molecule drugs are enzyme inhibitors! A **competitive inhibitor** mimics the substrate and fights for the active site (raising apparent $K_m$ without changing $V_{\\max}$); a **non-competitive inhibitor** binds elsewhere to jam catalysis (lowering $V_{\\max}$ directly).',
            },
          },
          {
            heading: 'Catalytic Perfection & The Diffusion Limit',
            paragraphs: [
              'When substrate is scarce ($[S] \\ll K_m$), reaction rate simplifies to $v \\approx (k_{\\text{cat}}/K_m)[E]_T[S]$. Super-enzymes like catalase and carbonic anhydrase hit $k_{\\text{cat}}/K_m \\approx 10^8\\text{–}10^9\\,\\text{M}^{-1}\\text{s}^{-1}$—meaning they catalyze the reaction on virtually every single molecular collision!',
            ],
          },
        ],
        checks: [
          {
            id: 'bq3-1',
            prompt: 'When substrate concentration equals the Michaelis constant ($[S] = K_m$), what fraction of $V_{\\max}$ does the enzyme achieve?',
            options: ['25%', '50% ($V_{\\max}/2$)', '75%', '100%'],
            answerIndex: 1,
            explanation: 'Plugging $[S] = K_m$ gives $v = V_{\\max} K_m / (K_m + K_m) = V_{\\max}/2$.',
          },
          {
            id: 'bq3-2',
            prompt: 'You add a purely competitive inhibitor to an enzyme assay. How do apparent $K_m$ and $V_{\\max}$ change?',
            options: [
              'Apparent $K_m$ increases; $V_{\\max}$ stays unchanged (high $[S]$ outcompetes the inhibitor).',
              '$V_{\\max}$ decreases; $K_m$ stays unchanged.',
              'Both $K_m$ and $V_{\\max}$ decrease.',
              'Neither changes.',
            ],
            answerIndex: 0,
            explanation: 'At saturating $[S] \\gg [I]$, substrate crowds the competitive inhibitor out of the active site, recovering full $V_{\\max}$ while requiring higher $[S]$ to reach half-max speed ($K_m^{\\text{app}} = K_m(1 + [I]/K_i)$).',
          },
        ],
        flashcards: [
          {
            front: 'Write the Michaelis–Menten equation and define $k_{\\text{cat}}$.',
            back: '$v = V_{\\max}[S]/(K_m + [S])$, where $V_{\\max} = k_{\\text{cat}}[E]_T$. $k_{\\text{cat}}$ is the turnover number: substrate molecules converted per enzyme active site per second at saturation.',
          },
          {
            front: 'How do competitive vs. non-competitive inhibitors differ on a velocity curve?',
            back: 'Competitive: increases $K_m^{\\text{app}} = \\alpha K_m$, unchanged $V_{\\max}$. Non-competitive: reduces $V_{\\max}^{\\text{app}} = V_{\\max}/\\alpha$, unchanged $K_m$.',
          },
        ],
      },
    ],
  },
  {
    id: 'bio-part-2',
    numeral: 'II',
    title: 'Gene Regulation & Quantitative Circuits',
    level: 'Foundations',
    subtitle: 'Transcription factor switches, synthetic toggle memory, oscillators, and metabolic linear programming.',
    chapters: [
      {
        id: 'bio-04-promoters-hill',
        number: 4,
        title: 'Promoters, Operons & The Hill Function',
        subtitle: 'Turning analog protein concentrations into sharp digital ON/OFF transcriptional logic gates.',
        duration: '22 min',
        difficulty: 'Foundations',
        prerequisites: ['bio-03-enzymes-kinetics'],
        widget: 'bio-hill',
        labMode: 'circuit',
        objectives: [
          'Model transcriptional activators and repressors using the cooperative Hill function.',
          'Explain how cooperativity ($n > 1$) converts graded responses into ultrasensitive switches.',
          'Trace the classic *E. coli* lac operon as a biological AND/NOT logic gate.',
        ],
        sections: [
          {
            heading: 'Cooperative Binding & Sigmoidal Switches',
            paragraphs: [
              'Every cell in your body carries identical DNA—neurons differ from liver cells purely because **transcription factors (TFs)** bind upstream **promoter** regions to turn specific genes ON or OFF. When $n$ copies of a TF bind cooperatively to a promoter with half-activation threshold $K$, the steady-state transcription rate follows the **Hill function**:',
            ],
            equation: 'f_{\\text{act}}(x) = \\frac{x^n}{K^n + x^n}, \\qquad f_{\\text{rep}}(x) = \\frac{K^n}{K^n + x^n}',
            aside: {
              label: 'Analog vs. Digital Biology',
              text: 'At $n = 1$, jumping from 10% to 90% output requires an 81× surge in TF concentration! At $n = 4$ (tetramer cooperativity), an identical 10% → 90% flip needs only a 3× concentration change—creating a sharp digital transistor!',
            },
          },
          {
            heading: 'The Lac Operon as a Living Logic Gate',
            paragraphs: [
              'Bacterial operons combine multiple binding sites into native logic: the *lac* operon transcribes lactose-digesting enzymes only when **(Lactose present) AND (NOT Glucose present)**—combining a LacI repressor (`NOT`) with a cAMP–CRP activator (`AND`). Synthetic biologists repurpose these modular promoters (LacI, TetR, AraC) to program cells like microcontrollers.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq4-1',
            prompt: 'Increasing the Hill coefficient $n$ from 1 to 4 in a promoter transfer function primarily causes the response curve around $x = K$ to:',
            options: [
              'Become flatter and more linear.',
              'Become dramatically steeper and more switch-like (ultrasensitive).',
              'Shift $K$ to zero.',
              'Reverse from activation to repression.',
            ],
            answerIndex: 1,
            explanation: 'Higher cooperativity $n$ steepens the sigmoidal transition around $x = K$, sharpening an analog curve into a binary ON/OFF threshold.',
          },
          {
            id: 'bq4-2',
            prompt: 'For a repressor Hill function $f_{\\text{rep}}(x) = K^n / (K^n + x^n)$, what is the output when repressor concentration $x = K$?',
            options: ['0', '0.5 (50% of max expression)', '1.0', 'Depends on $n$'],
            answerIndex: 1,
            explanation: 'Regardless of $n$, setting $x = K$ yields $K^n / (K^n + K^n) = 1/2$.',
          },
        ],
        flashcards: [
          {
            front: 'Write both the activating and repressing Hill functions.',
            back: 'Activation: $x^n / (K^n + x^n)$. Repression: $K^n / (K^n + x^n)$.',
          },
          {
            front: 'What Boolean logic gate does the *E. coli* lac operon compute?',
            back: 'Lactose AND (NOT Glucose) — saving energy by ignoring lactose whenever preferred glucose is available.',
          },
        ],
      },
      {
        id: 'bio-05-synthetic-circuits',
        number: 5,
        title: 'Synthetic Circuits: Toggle Switches & Oscillators',
        subtitle: 'Building living 1-bit memory latches and cellular clocks using coupled nonlinear feedback ODEs.',
        duration: '24 min',
        difficulty: 'Foundations',
        prerequisites: ['bio-04-promoters-hill'],
        labMode: 'circuit',
        objectives: [
          'Analyze bistability in the Gardner–Cantor–Collins mutual-repression Toggle Switch.',
          'Explain why a 3-gene negative-feedback ring (Repressilator) oscillates while a 2-gene ring latches.',
          'Identify the role of protein degradation rate and cooperativity ($n > 1$) in circuit stability.',
        ],
        sections: [
          {
            heading: 'Bistable Cellular Memory: The Toggle Switch',
            paragraphs: [
              'In 2000, two back-to-back *Nature* papers launched modern synthetic biology. Gardner, Cantor & Collins wired two repressors ($u$ and $v$) to inhibit each other—a double-negative feedback loop that forms a **net positive feedback latch**:',
            ],
            equation: '\\frac{du}{dt} = \\frac{\\alpha_1}{1 + v^\\beta} - u, \\qquad \\frac{dv}{dt} = \\frac{\\alpha_2}{1 + u^\\gamma} - v',
            aside: {
              label: 'Cooperativity Is Mandatory',
              text: 'If $\\beta = \\gamma = 1$, the two nullclines intersect only ONCE—no memory! You strictly need cooperativity ($\\beta, \\gamma \\ge 2$) so the sigmoidal nullclines bend into an S-curve and cross three times (2 stable memory states + 1 unstable saddle).',
            },
          },
          {
            heading: 'The Repressilator & Odd-Loop Oscillations',
            paragraphs: [
              'Elowitz & Leibler wired **three** repressors in a cyclic ring ($A \\dashv B \\dashv C \\dashv A$). Because an odd number of inversions creates delayed negative feedback, the proteins chase each other forever in sustained sinusoidal oscillations—a biological clock! Today, living circuits sense tumor microenvironments, record gut inflammation in cellular memory, and trigger therapeutic payloads on demand.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq5-1',
            prompt: 'Why does a 2-gene mutual-repression loop (`A ⊣ B ⊣ A`) act as a bistable memory switch instead of an oscillator?',
            options: [
              'Two inversions equal net POSITIVE feedback: once A dominates, it shuts down B, locking A HIGH permanently until perturbed.',
              'Proteins cannot degrade in 2-gene loops.',
              'DNA can only hold 2 genes.',
              'Repressors stop working after 1 minute.',
            ],
            answerIndex: 0,
            explanation: 'Even-numbered repression rings yield net positive feedback (bistable memory); odd-numbered rings yield delayed negative feedback (oscillations).',
          },
          {
            id: 'bq5-2',
            prompt: 'What happens to the Gardner Toggle Switch if promoter strengths are severely imbalanced ($\\alpha_1 \\gg \\alpha_2$) or cooperativity drops to $n = 1$?',
            options: [
              'It becomes tristable.',
              'It loses bistability and collapses to a single monostable state—erasing memory.',
              'It oscillates twice as fast.',
              'It doubles cell growth speed.',
            ],
            answerIndex: 1,
            explanation: 'Bistability requires sigmoidal steepness ($n > 1$) and balanced synthesis rates so both `(High u, Low v)` and `(Low u, High v)` attractors coexist.',
          },
        ],
        flashcards: [
          {
            front: 'How do you flip a genetic toggle switch from State A to State B?',
            back: 'Apply a transient chemical inducer (e.g., IPTG or aTc) or heat pulse that temporarily disables Repressor A—pushing the cell across the unstable saddle into State B, where it stays even after the pulse washes away.',
          },
          {
            front: 'What network topology distinguishes a Toggle Switch from a Repressilator?',
            back: 'Toggle Switch: 2-gene even ring (net positive feedback → bistable memory). Repressilator: 3-gene odd ring (delayed negative feedback → sustained oscillation).',
          },
        ],
      },
      {
        id: 'bio-06-metabolism-fba',
        number: 6,
        title: 'Cellular Metabolism & Flux Balance Analysis',
        subtitle: 'Treating a living microbe as an optimal chemical factory solved by genome-scale Linear Programming.',
        duration: '22 min',
        difficulty: 'Foundations',
        prerequisites: ['bio-05-synthetic-circuits'],
        labMode: 'circuit',
        objectives: [
          'Formulate stoichiometric mass balance $S v = 0$ for a metabolic reaction network.',
          'Solve metabolic engineering objectives via Linear Programming (Flux Balance Analysis).',
          'Predict synthetic lethal gene knockouts and pathway bottlenecks for biomanufacturing.',
        ],
        sections: [
          {
            heading: 'Mass Conservation Across 2,000 Reactions',
            paragraphs: [
              'Measuring Michaelis–Menten parameters for all 2,500+ metabolic enzymes inside *E. coli* or yeast is practically impossible. **Flux Balance Analysis (FBA)** sidesteps kinetics completely by exploiting one rock-solid physical law: at exponential growth steady state, every internal metabolite’s production rate MUST equal its consumption rate:',
            ],
            equation: '\\max_{v} \\; c^T v \\qquad \\text{subject to} \\qquad S v = 0, \\qquad v_{\\min} \\le v \\le v_{\\max}',
            aside: {
              label: 'Zero Kinetics, Instant Predictions',
              text: 'Because $S$ (stoichiometric matrix) is known directly from the genome sequence, FBA solves a 2,500-variable Linear Program in milliseconds—predicting which gene knockouts are lethal with ~85–90% accuracy!',
            },
          },
          {
            heading: 'Metabolic Engineering & Growth-Coupled Production',
            paragraphs: [
              'Suppose you engineer yeast to brew antimalarial artemisinin or sustainable aviation fuel. Natural evolution optimizes biomass growth ($c^T v = v_{\\text{biomass}}$), not your product! Using FBA algorithms like **OptKnock**, metabolic engineers strategically delete competing overflow pathways so the cell is *forced* to secrete the desired molecule as an obligatory byproduct of growing.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq6-1',
            prompt: 'In Flux Balance Analysis, what does the constraint $S v = 0$ enforce physically?',
            options: [
              'Every enzyme velocity is zero.',
              'At steady state, net accumulation of every internal metabolite is zero (inflow equals outflow).',
              'The cell stops consuming glucose.',
              'All reactions are irreversible.',
            ],
            answerIndex: 1,
            explanation: 'Since $d[X]/dt = S v$, setting $S v = 0$ enforces conservation of mass at every metabolite node.',
          },
          {
            id: 'bq6-2',
            prompt: 'How do you simulate knocking out gene $k$ (enzyme reaction $j$) inside an FBA model?',
            options: [
              'Delete the entire stoichiometric matrix.',
              'Set the flux bounds of reaction $j$ to $v_{\\min,j} = v_{\\max,j} = 0$ and re-solve the Linear Program.',
              'Double the glucose uptake rate.',
              'Set $c = 0$.',
            ],
            answerIndex: 1,
            explanation: 'Clamping $v_j = 0$ blocks flux through that enzyme; if the new LP yields $v_{\\text{biomass}} = 0$, the gene is predicted to be essential!',
          },
        ],
        flashcards: [
          {
            front: 'What optimization problem does Flux Balance Analysis solve?',
            back: 'A Linear Program: maximize $c^T v$ (typically biomass growth) subject to mass balance $S v = 0$ and thermodynamic/uptake bounds $v_{\\min} \\le v \\le v_{\\max}$.',
          },
          {
            front: 'What is a key limitation of standard FBA?',
            back: 'Standard FBA ignores enzyme kinetics, metabolite concentrations, and transcriptional regulation (though extensions like dynamic FBA and GECKO incorporate enzyme capacity constraints).',
          },
        ],
      },
    ],
  },
  {
    id: 'bio-part-3',
    numeral: 'III',
    title: 'Reading & Writing DNA',
    level: 'Tools',
    subtitle: 'PCR, next-generation sequencing, scarless DNA assembly, and CRISPR Cas9/Base/Prime genome editing.',
    chapters: [
      {
        id: 'bio-07-pcr-sequencing',
        number: 7,
        title: 'PCR, qPCR & Next-Gen Sequencing',
        subtitle: 'Amplifying a single DNA molecule into a billion copies—and reading whole human genomes for under 200 USD.',
        duration: '24 min',
        difficulty: 'Tools',
        prerequisites: ['bio-01-dna-central-dogma'],
        widget: 'bio-pcr',
        labMode: 'crispr',
        objectives: [
          'Calculate exponential PCR copy growth $N_n = N_0(1+E)^n$ and interpret qPCR cycle thresholds $C_t$.',
          'Design forward/reverse primers matching melting temperature $T_m$ and avoiding hairpins.',
          'Contrast short-read Sequencing-by-Synthesis (Illumina) with long-read Nanopore/PacBio sequencing.',
        ],
        sections: [
          {
            heading: 'Thermal Cycling & Quantitative PCR (qPCR)',
            paragraphs: [
              'Kary Mullis’s **Polymerase Chain Reaction (PCR)** acts as a molecular photocopier by cycling a tube through three temperatures ~30 times: **95 °C** (melt double helix apart), **~60 °C** (bind synthetic 20-bp primers framing your target gene), and **72 °C** (heat-stable DNA polymerase synthesizes complementary strands). With per-cycle efficiency $E \\in (0, 1]$, copy count grows exponentially until dNTPs/primers deplete:',
            ],
            equation: 'N_n = N_0 (1 + E)^n, \\qquad \\Delta C_t = C_{t,2} - C_{t,1} \\implies \\frac{N_{0,1}}{N_{0,2}} = (1 + E)^{\\Delta C_t}',
            aside: {
              label: 'Reading a qPCR Viral Load Test',
              text: 'A **lower** $C_t$ value means **MORE** starting DNA/RNA! If Sample A hits threshold at $C_t = 20$ and Sample B hits at $C_t = 30$, Sample A has $2^{10} = 1{,}024\\times$ more starting genetic material!',
            },
          },
          {
            heading: 'Short-Read vs. Long-Read Genome Sequencing',
            paragraphs: [
              '**Illumina (SBS)** reads billions of 150-bp DNA clusters in parallel via reversible fluorescent terminators—ultra-cheap (under 200 USD per human genome) and >99.9% accurate, but blind to long structural repeats. **Oxford Nanopore** threads single intact 100-kb DNA strands through nanoscale protein pores and decodes live picoampere current wiggles with deep neural networks—reading native methylation epigenetics in real time!',
            ],
          },
        ],
        checks: [
          {
            id: 'bq7-1',
            prompt: 'In an ideal qPCR assay ($E = 100\\%$), Patient A has $C_t = 22$ and Patient B has $C_t = 25$. How much higher is Patient A’s viral load?',
            options: ['3× higher', '6× higher', '8× higher ($2^3$)', '8× lower'],
            answerIndex: 2,
            explanation: 'Every 1-cycle decrease doubles starting concentration, so a 3-cycle lower $C_t$ corresponds to $2^3 = 8\\times$ more starting template.',
          },
          {
            id: 'bq7-2',
            prompt: 'Why is a thermostable polymerase (like *Taq* or Q5) essential for automated PCR?',
            options: [
              'Normal human DNA polymerase denatures permanently during the 95 °C melting step.',
              'It uses RNA instead of DNA.',
              'It cuts DNA at PAM sites.',
              'It glows green under UV light.',
            ],
            answerIndex: 0,
            explanation: 'Thermophilic bacteria enzymes survive 35+ cycles at 95 °C without unfolding, enabling automated thermal cycling.',
          },
        ],
        flashcards: [
          {
            front: 'Name the 3 temperature steps in every PCR cycle and what each accomplishes.',
            back: '1. Denaturation (~95 °C): melts dsDNA into single strands. 2. Annealing (~55–65 °C): primers hybridize to target edges. 3. Extension (~72 °C): polymerase synthesizes new DNA $5\'\\to 3\'$.',
          },
          {
            front: 'Compare Illumina SBS vs. Oxford Nanopore sequencing.',
            back: 'Illumina: short ~150 bp reads, ultra-high throughput & Q30+ accuracy. Nanopore: ultra-long 10–100+ kb reads, portable, directly reads DNA methylation without PCR.',
          },
        ],
      },
      {
        id: 'bio-08-cloning-synthesis',
        number: 8,
        title: 'DNA Assembly, Golden Gate & Synthesis',
        subtitle: 'Compiling modular genetic parts into plasmids using Gibson, Golden Gate, and enzymatic DNA printers.',
        duration: '20 min',
        difficulty: 'Tools',
        prerequisites: ['bio-07-pcr-sequencing'],
        labMode: 'crispr',
        objectives: [
          'Compare Golden Gate (Type IIS enzymes) vs. Gibson Assembly (exonuclease overlap stitching).',
          'Explain the core parts of an expression plasmid (Ori, Antibiotic Marker, Promoter, RBS, CDS, Terminator).',
          'Understand phosphoramidite vs. enzymatic DNA synthesis error rates and length limits.',
        ],
        sections: [
          {
            heading: 'Modular DNA Compilation: Golden Gate & Gibson',
            paragraphs: [
              'Modern bioengineers don’t cut and paste one restriction site at a time—they compile DNA like software packages. **Gibson Assembly** stitches overlapping fragments (20–40 bp homology) in one 50 °C tube using three enzymes (T5 exonuclease chews back $5\'$ ends, Phusion polymerase fills gaps, Taq ligase seals nicks). **Golden Gate Assembly** uses Type IIS enzymes (like BsaI) that cut *outside* their recognition motif—allowing scarless, one-pot ordered assembly of 10+ standardized genetic parts!',
            ],
            equation: '\\text{Plasmid} = \\big[\\text{Ori}\\big] + \\big[\\text{Selection}\\big] + \\big[\\text{Promoter} \\to \\text{RBS} \\to \\text{Gene (CDS)} \\to \\text{Terminator}\\big]',
            aside: {
              label: 'Why Type IIS Enzymes Are Clever',
              text: 'Because BsaI cuts *outside* its own recognition site, the recognition sequence gets cleaved off and discarded once two parts ligate—meaning the finished junction is immune to re-cutting and leaves zero ugly restriction scars!',
            },
          },
          {
            heading: 'Chemical & Enzymatic DNA Synthesis',
            paragraphs: [
              'Oligonucleotide printers (Twist, IDT) build custom DNA chemically base-by-base via **phosphoramidite synthesis** at ~99.5% coupling efficiency per base. Because $(0.995)^{300} \\approx 22\\%$, single strands cap around ~300 nt and are stitched enzymatically into kilobase genes, with next-gen **TdT enzymatic printers** promising clean aqueous desktop DNA synthesis.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq8-1',
            prompt: 'Why can Golden Gate Assembly stitch 10 DNA fragments in exact order inside a single tube without re-cutting the finished product?',
            options: [
              'Type IIS enzymes cut outside their recognition site, creating custom 4-bp sticky overhangs while eliminating the recognition site from the final ligated product.',
              'It runs at 95 °C.',
              'It relies on random blunt-end ligation.',
              'It uses Cas9 instead of ligase.',
            ],
            answerIndex: 0,
            explanation: 'Unique 4-bp overhangs enforce strict assembly order, and removing the recognition sequence makes the correctly assembled plasmid irreversible.',
          },
          {
            id: 'bq8-2',
            prompt: 'If chemical DNA synthesis has 99.5% per-base coupling efficiency, approximately what fraction of 200-nt oligos are full-length without a deletion?',
            options: ['99.5%', '75%', '37% ($0.995^{200}$)', '0.5%'],
            answerIndex: 2,
            explanation: 'Yield decays exponentially as $p^L = 0.995^{200} \\approx 0.367$ (36.7%), explaining why long genes are assembled from shorter verified oligos.',
          },
        ],
        flashcards: [
          {
            front: 'What three enzymes power isothermal Gibson Assembly?',
            back: '1. $5\'$ Exonuclease (exposes complementary single-stranded overhangs), 2. DNA Polymerase (fills gaps), 3. DNA Ligase (seals backbone nicks).',
          },
          {
            front: 'What essential backbone elements must every bacterial plasmid carry?',
            back: 'An Origin of Replication (`Ori`, controls copy number) and a Selection Marker (e.g., Ampicillin/Kanamycin resistance) so only transformed cells survive.',
          },
        ],
      },
      {
        id: 'bio-09-crispr-editing',
        number: 9,
        title: 'CRISPR–Cas9, Base Editing & Prime Editing',
        subtitle: 'From RNA-guided double-strand DNA scissors to precision single-letter molecular word processors.',
        duration: '26 min',
        difficulty: 'Tools',
        prerequisites: ['bio-08-cloning-synthesis'],
        widget: 'bio-crispr',
        labMode: 'crispr',
        objectives: [
          'Trace how SpCas9 locates a `5\'-NGG-3\'` PAM, unwinds an R-loop matching the 20-nt sgRNA, and cuts 3 bp upstream.',
          'Compare NHEJ (gene knockout) vs. HDR (template insertion) repair outcomes.',
          'Explain how Base Editing and Prime Editing rewrite DNA cleanly without double-strand breaks.',
        ],
        sections: [
          {
            heading: 'Programmable RNA-Guided DNA Scissors',
            paragraphs: [
              'Unlike older genome editors (ZFNs, TALENs) that required re-engineering an entire protein for every new gene, **CRISPR–Cas9** (Doudna & Charpentier, 2020 Nobel) uses a single invariant Cas9 protein guided by a cheap 20-nucleotide **single-guide RNA (sgRNA)**. First, Cas9 searches duplex DNA for a 3-bp **PAM** (`5\'-NGG-3\'` for *S. pyogenes* Cas9); only if the PAM matches does it unzip the duplex from the PAM-proximal **8-bp seed region** outward and cleave both strands 3 bp upstream of the PAM:',
            ],
            equation: '\\text{SpCas9} + \\text{sgRNA}_{20\\text{nt}} + 5\'-\\text{NGG}-3\' \\;\\longrightarrow\\; \\text{DSB} \\;\\begin{cases} \\text{NHEJ} \\to \\text{indels (knockout)} \\\\ \\text{HDR} \\to \\text{precise edit (dividing cells)} \\end{cases}',
            aside: {
              label: 'The PAM-Proximal Seed Rule',
              text: 'Mismatches in the 8 bases closest to the PAM strongly block Cas9 cutting, whereas 1–2 mismatches at the far $5\'$ end are often tolerated—which is the primary source of dangerous **off-target edits** in the genome!',
            },
          },
          {
            heading: 'Base Editing & Prime Editing (No Double-Strand Breaks)',
            paragraphs: [
              'Double-strand breaks (DSBs) trigger messy NHEJ indels, p53 toxicity, and chromosomal translocations. David Liu’s lab solved this using **nickase Cas9 (nCas9)** (which nicks only ONE strand): **Base Editors** fuse a deaminase to directly flip `C•G → T•A` (CBE) or `A•T → G•C` (ABE), while **Prime Editors** fuse a reverse transcriptase guided by a **pegRNA** to execute true “search-and-replace” for ALL 12 base swaps plus short insertions/deletions—even in non-dividing neurons!',
            ],
          },
        ],
        checks: [
          {
            id: 'bq9-1',
            prompt: 'Why is a `5\'-NGG-3\'` PAM motif strictly required adjacent to the DNA target for SpCas9 cleavage?',
            options: [
              'Bacteria evolved PAM recognition so Cas9 cuts invading viral DNA without cutting its own CRISPR array (which lacks PAMs).',
              'RNA cannot contain G bases.',
              'DNA polymerase only binds NGG.',
              'It makes the DNA glow.',
            ],
            answerIndex: 0,
            explanation: 'PAM licensing is the bacterial self-vs.-non-self safety mechanism—and initiates DNA duplex melting so the sgRNA can test complementarity.',
          },
          {
            id: 'bq9-2',
            prompt: 'What major advantage do Base Editing and Prime Editing hold over standard Cas9 + HDR in therapeutic editing of non-dividing cells?',
            options: [
              'They eliminate double-strand breaks (DSBs), drastically reducing unwanted indels and chromosomal rearrangements while working in post-mitotic cells.',
              'They require no guide RNA.',
              'They work without entering the nucleus.',
              'They can insert entire 500-kb chromosomes.',
            ],
            answerIndex: 0,
            explanation: 'HDR is largely inactive outside S/G2 cell division and DSBs cause genotoxicity; nickase-based Base and Prime editors rewrite DNA cleanly in non-dividing tissues.',
          },
        ],
        flashcards: [
          {
            front: 'Where exactly does SpCas9 cleave target DNA relative to the `NGG` PAM?',
            back: 'Creates a blunt (or 1-bp staggered) double-strand break **3 base pairs upstream** of the `5\'-NGG-3\'` PAM.',
          },
          {
            front: 'What three components make up a Prime Editor (PE2/PE3)?',
            back: '1. Cas9 H840A nickase (`nCas9`), 2. Engineered Reverse Transcriptase (RT), and 3. Prime Editing guide RNA (`pegRNA`) carrying both the target spacer and the desired RNA edit template.',
          },
        ],
      },
    ],
  },
];
