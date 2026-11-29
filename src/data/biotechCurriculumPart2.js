/**
 * Biotechnology & Synthetic Biology Curriculum — Parts IV to VI (Ch. 10–18)
 * Therapeutics & Bioprocessing, Omics & Clinical Data, AI-Driven Biology & Biofoundries
 */

export const BIOTECH_TRACKS_PART_2 = [
  {
    id: 'bio-part-4',
    numeral: 'IV',
    title: 'Therapeutics, Delivery & Bioprocessing',
    level: 'Therapeutics',
    subtitle: 'mRNA & lipid nanoparticles, antibodies & CAR-T immunotherapy, PK/PD dosing, and bioreactor scale-up.',
    chapters: [
      {
        id: 'bio-10-mrna-lnp',
        number: 10,
        title: 'mRNA Engineering & Lipid Nanoparticles',
        subtitle: 'Turning fragile RNA into programmable software for human cells—solved by nucleoside chemistry and pH-switching lipids.',
        duration: '24 min',
        difficulty: 'Therapeutics',
        prerequisites: ['bio-01-dna-central-dogma'],
        labMode: 'pkpd',
        objectives: [
          'Explain how $N^1$-methylpseudouridine ($\\text{m}^1\\Psi$) silences innate TLR7/8 immunity and boosts translation.',
          'List the 4 lipid components of an LNP and explain how ionizable lipids ($\\text{p}K_a \\approx 6.2\\text{–}6.5$) unlock endosomal escape.',
          'Contrast linear mRNA, self-amplifying RNA (saRNA), and circular RNA (circRNA) durability.',
        ],
        sections: [
          {
            heading: 'Stealth Chemistry & Programmable Translation',
            paragraphs: [
              'Injecting naked synthetic mRNA into the bloodstream fails instantly for two reasons: ubiquitous **RNase enzymes** shred it in seconds, and cellular **Toll-like receptors (TLR7/8)** recognize unmodified Uridine as an invading virus, shutting down all protein synthesis! Katalin Karikó & Drew Weissman (2023 Nobel) discovered that swapping Uridine for **$N^1$-methylpseudouridine ($\\text{m}^1\\Psi$)** silences innate alarm bells while boosting ribosome output 10×–100×.',
            ],
            equation: '\\text{mRNA} = [5\'\\text{-Cap1}] - [5\'\\text{-UTR}] - [\\text{Codon-Opt CDS (m}^1\\Psi\\text{)}] - [3\'\\text{-UTR}] - [\\text{Poly(A)}_{100\\text{–}120}]',
            aside: {
              label: 'The Endosomal Escape Bottleneck',
              text: 'Only ~1%–2% of mRNA packaged inside LNPs actually escapes the cell’s acidic endosome into the cytoplasm! **Ionizable lipids** are neutral at blood pH 7.4 (low toxicity), then turn positively charged at acidic endosome pH ~6.0 to fuse and rupture the endosomal membrane.',
            },
          },
          {
            heading: 'The 4-Lipid LNP Recipe & Organ Targeting',
            paragraphs: [
              'Modern **Lipid Nanoparticles (LNPs)** self-assemble via microfluidic mixing of four lipids: (1) **Ionizable lipid** (~50%, binds RNA & triggers escape), (2) **Cholesterol** (~38.5%, structural rigidity), (3) **Helper phospholipid** (DSPC, ~10%, bilayer stability), and (4) **PEG-lipid** (~1.5%, prevents clumping & controls circulation time). Tuning surface charge (SORT LNPs) redirects delivery beyond the liver to lung, spleen, and bone marrow.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq10-1',
            prompt: 'Why is the ideal $\\text{p}K_a$ of an LNP’s ionizable lipid engineered tightly around $6.2\\text{–}6.5$?',
            options: [
              'So it stays nearly neutral in blood (pH 7.4, avoiding toxicity) but becomes positively charged inside acidic endosomes (pH ~5.5–6.2) to trigger membrane disruption and RNA release.',
              'So it dissolves permanently in stomach acid.',
              'So it forms covalent peptide bonds with DNA.',
              'To freeze at room temperature.',
            ],
            answerIndex: 0,
            explanation: 'Henderson–Hasselbalch physics switches the ionizable lipid from neutral stealth carrier in plasma to cationic membrane-disruptor precisely inside the endosome!',
          },
          {
            id: 'bq10-2',
            prompt: 'What breakthrough solved severe innate immune shutdown when delivering synthetic mRNA into mammalian cells?',
            options: [
              'Removing the 5\' cap.',
              'Replacing Uridine with modified $N^1$-methylpseudouridine ($\\text{m}^1\\Psi$) to evade TLR7/8 sensors.',
              'Boiling the mRNA to 95 °C.',
              'Using double-stranded RNA instead.',
            ],
            answerIndex: 1,
            explanation: 'Modified nucleosides suppress TLR7/8 recognition and PKR translation arrest while dramatically increasing protein yield.',
          },
        ],
        flashcards: [
          {
            front: 'List the 4 standard lipid classes inside a clinical mRNA-LNP.',
            back: '1. Ionizable cationic lipid (~50%), 2. Cholesterol (~38.5%), 3. Helper phospholipid/DSPC (~10%), 4. PEG-lipid (~1.5%).',
          },
          {
            front: 'Why does circular RNA (circRNA) last longer in cells than linear mRNA?',
            back: 'With no free $5\'$ or $3\'$ ends, exonucleases cannot chew it from the ends—extending half-life from hours to days (initiating translation via an internal IRES).',
          },
        ],
      },
      {
        id: 'bio-11-antibodies-cart',
        number: 11,
        title: 'Monoclonal Antibodies, ADCs & CAR-T',
        subtitle: 'Engineering Y-shaped molecular missiles and reprogrammed living immune cells to hunt cancer.',
        duration: '24 min',
        difficulty: 'Therapeutics',
        prerequisites: ['bio-02-proteins-thermodynamics'],
        labMode: 'pkpd',
        objectives: [
          'Map IgG antibody architecture (Fab antigen-binding CDR loops vs. Fc effector/half-life tail).',
          'Explain how Antibody–Drug Conjugates (ADCs) widen the therapeutic window of ultra-toxic chemotherapy.',
          'Trace Chimeric Antigen Receptor (CAR-T) signaling and Cytokine Release Syndrome (CRS) safety tradeoffs.',
        ],
        sections: [
          {
            heading: 'IgG Antibodies & Guided-Missile ADCs',
            paragraphs: [
              'Monoclonal **IgG antibodies** (~150 kDa Y-shaped proteins) represent the largest class of modern biologic medicines. The tips of the two **Fab arms** carry hypervariable **CDR loops** capable of picomolar specificity ($K_d \\sim 10^{-11}\\,\\text{M}$), while the **Fc stem** recruits immune killer cells and binds the neonatal FcRn salvage receptor—giving antibodies an astonishing **2–3 week plasma half-life**!',
              '**Antibody–Drug Conjugates (ADCs)** attach 4–8 ultra-potent cytotoxic warheads (Drug-to-Antibody Ratio, DAR) via a tumor-cleavable chemical linker—delivering chemotherapy selectively inside cancer cells while sparing healthy tissue:',
            ],
            equation: '\\text{ADC} = \\underbrace{\\text{mAb (Tumor Homing)}}_{\\text{Fab CDRs}} \\;\\text{—}\\; \\underbrace{\\text{Cleavable Linker}}_{\\text{Protease / Low pH}} \\;\\text{—}\\; \\underbrace{(\\text{Payload})_{\\text{DAR } 4\\text{–}8}}_{\\text{Picomolar Cytotoxin}}',
            aside: {
              label: 'Living Drugs: CAR-T Cells',
              text: 'In **CAR-T therapy**, a patient’s own T-cells are genetically modified with a synthetic receptor fusing an extracellular antibody head (`scFv`) straight to intracellular T-cell activation tails (`CD3ζ` + `CD28` or `4-1BB`)—achieving durable cures in blood cancers!',
            },
          },
          {
            heading: 'Solid Tumor Barriers & Logic-Gated Cell Therapies',
            paragraphs: [
              'While CAR-T excels in liquid leukemias (CD19+), solid tumors pose brutal physical and immunosuppressive barriers—plus “on-target, off-tumor” toxicity when healthy organs share low antigen levels. Next-generation cell therapies embed **synNotch AND-gate circuits** (Ch. 4–5!) so T-cells activate *only* when recognizing two tumor markers simultaneously.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq11-1',
            prompt: 'Why do IgG monoclonal antibodies persist in the human bloodstream for ~21 days, whereas small proteins of similar size are cleared in hours?',
            options: [
              'Their Fc domain binds the FcRn receptor in endosomes, recycling IgG back into circulation instead of sending it to lysosomes for degradation.',
              'Antibodies replicate themselves in blood.',
              'They are insoluble in water.',
              'They hide inside red blood cells.',
            ],
            answerIndex: 0,
            explanation: 'pH-dependent FcRn salvage recycling protects IgG from lysosomal breakdown, extending half-life to ~3 weeks (and engineers mutate Fc to extend it even further!).',
          },
          {
            id: 'bq11-2',
            prompt: 'What are the two core engineered domains fused together inside a 2nd-generation CAR-T receptor?',
            options: [
              'A ribosome and a plasmid.',
              'An extracellular antibody `scFv` targeting domain fused to intracellular T-cell signaling (`CD3ζ`) + costimulatory (`CD28` or `4-1BB`) domains.',
              'Two CRISPR Cas9 proteins.',
              'A lipid shell and an mRNA poly-A tail.',
            ],
            answerIndex: 1,
            explanation: 'The `scFv` bypasses MHC presentation to bind surface tumor antigens directly, while `CD3ζ` + costimulation drives T-cell proliferation and tumor lysis.',
          },
        ],
        flashcards: [
          {
            front: 'What is DAR in an Antibody–Drug Conjugate (ADC) and why is it tightly controlled?',
            back: 'Drug-to-Antibody Ratio (typically 4–8). Too low DAR reduces potency; too high DAR causes hydrophobic aggregation, rapid liver clearance, and off-target toxicity.',
          },
          {
            front: 'What is Cytokine Release Syndrome (CRS) in CAR-T therapy?',
            back: 'Rapid systemic surge of inflammatory cytokines (especially IL-6) triggered by massive T-cell activation upon tumor killing; managed clinically with anti-IL-6R antibodies (tocilizumab).',
          },
        ],
      },
      {
        id: 'bio-12-pkpd-bioreactors',
        number: 12,
        title: 'Pharmacokinetics (PK/PD) & Bioreactor Scale-Up',
        subtitle: 'Designing safe clinical dosing regimens inside the therapeutic window—and scaling cell factories from 1 L to 20,000 L.',
        duration: '26 min',
        difficulty: 'Therapeutics',
        prerequisites: ['bio-03-enzymes-kinetics'],
        widget: 'bio-pkpd',
        labMode: 'pkpd',
        objectives: [
          'Compute plasma decay $C(t) = (D/V_d)e^{-k_e t}$, half-life $t_{1/2} = \\ln(2)/k_e$, and steady-state accumulation.',
          'Keep multi-dose plasma levels inside the Therapeutic Window ($\\text{MEC} < C(t) < \\text{MTC}$).',
          'Explain why oxygen mass transfer ($k_L a$) and shear stress dominate 20,000 L bioreactor scale-up.',
        ],
        sections: [
          {
            heading: 'One-Compartment PK & Hill PD Efficacy',
            paragraphs: [
              'A drug that cures cancer in a Petri dish fails in patients if the liver clears it in 10 minutes or if peaks cross toxicity! **Pharmacokinetics (PK)** tracks plasma concentration $C(t)$ via Dose $D$, Volume of Distribution $V_d$, and elimination rate $k_e = \\ln(2)/t_{1/2}$, while **Pharmacodynamics (PD)** maps concentration to biological effect:',
            ],
            equation: 'C(t) = \\frac{D}{V_d} e^{-k_e t}, \\qquad C_{\\text{ss,peak}} = \\frac{D/V_d}{1 - e^{-k_e \\tau}}, \\qquad E(C) = \\frac{E_{\\max} C^n}{EC_{50}^n + C^n}',
            aside: {
              label: 'The 5 Half-Lives Rule',
              text: 'No matter the dose size, repeated dosing every $\\tau$ hours reaches **~97% of steady state after 5 half-lives** ($1 - 0.5^5 = 96.9\\%$). Need immediate therapeutic levels for a long-$t_{1/2}$ drug? Give a larger initial **loading dose**!',
            },
          },
          {
            heading: 'Bioreactor Scale-Up & Oxygen Mass Transfer ($k_L a$)',
            paragraphs: [
              'Manufacturing antibodies (CHO cells) or engineered proteins at industrial scale requires massive 2,000–20,000 L stainless or single-use **stirred-tank bioreactors**. Because oxygen barely dissolves in warm water (~7 mg/L), volumetric oxygen transfer rate $\\text{OTR} = k_L a (C^* - C_L)$ is the #1 scale-up bottleneck: spin the impeller too slowly and cells suffocate; spin too fast and hydrodynamic shear rips fragile mammalian cells apart!',
            ],
          },
        ],
        checks: [
          {
            id: 'bq12-1',
            prompt: 'A drug has plasma half-life $t_{1/2} = 6\\,\\text{h}$ and is dosed every $\\tau = 6\\,\\text{h}$. At steady state, how does the peak concentration compare to the very first dose’s peak $C_0$?',
            options: ['Identical ($1\\times C_0$)', 'Exactly $2\\times C_0$', 'Exactly $4\\times C_0$', '$0.5\\times C_0$'],
            answerIndex: 1,
            explanation: 'Since $e^{-k_e \\tau} = e^{-\\ln 2} = 0.5$, the accumulation factor is $1 / (1 - 0.5) = 2.0\\times$!',
          },
          {
            id: 'bq12-2',
            prompt: 'Why is scaling a bioprocess from a 1 L lab bioreactor to a 10,000 L production tank fundamentally non-trivial?',
            options: [
              'DNA changes sequence in big tanks.',
              'Surface-to-volume ratio shrinks while mixing times grow, creating severe oxygen transfer ($k_L a$), CO₂ stripping, heat removal, and shear-stress trade-offs.',
              'Gravity is stronger in 10,000 L tanks.',
              'Antibodies refuse to fold above 10 L.',
            ],
            answerIndex: 1,
            explanation: 'Maintaining uniform dissolved oxygen, pH, and gentle shear across 10,000× larger volume breaks simple geometric scaling.',
          },
        ],
        flashcards: [
          {
            front: 'Write the relationship between elimination rate $k_e$, half-life $t_{1/2}$, clearance $CL$, and volume of distribution $V_d$.',
            back: '$t_{1/2} = \\ln(2)/k_e \\approx 0.693/k_e$, and $CL = k_e V_d \\implies t_{1/2} = 0.693 V_d / CL$.',
          },
          {
            front: 'What is the Therapeutic Index (TI) of a clinical drug?',
            back: 'Ratio of toxic concentration/dose to effective concentration/dose ($\\text{MTC}/\\text{MEC}$ or $TD_{50}/ED_{50}$). Wider TI = wider safety margin.',
          },
        ],
      },
    ],
  },
  {
    id: 'bio-part-5',
    numeral: 'V',
    title: 'Omics, Single-Cell & Clinical Translation',
    level: 'Data',
    subtitle: 'Single-cell RNA-seq, Perturb-seq causal maps, epigenetics, spatial omics, and clinical trial statistics.',
    chapters: [
      {
        id: 'bio-13-rnaseq-singlecell',
        number: 13,
        title: 'Transcriptomics, scRNA-seq & Perturb-seq',
        subtitle: 'Replacing blended tissue smoothies with high-resolution gene-expression matrices of 100,000 individual cells.',
        duration: '22 min',
        difficulty: 'Data',
        prerequisites: ['bio-07-pcr-sequencing'],
        labMode: 'crispr',
        objectives: [
          'Interpret a sparse $N_{\\text{cells}} \\times G_{\\text{genes}}$ UMI count matrix and variance-stabilizing log-normalization.',
          'Contrast bulk RNA-seq averaging with single-cell droplet barcoding (10x Chromium).',
          'Explain how Perturb-seq links pooled CRISPR knockouts to causal gene-regulatory networks.',
        ],
        sections: [
          {
            heading: 'From Smoothies to Fruit Salads: Single-Cell Matrices',
            paragraphs: [
              'Bulk RNA-seq grinds a tumor biopsy into a smoothie, averaging immune T-cells, blood vessels, and rare drug-resistant stem cells together. **Single-cell RNA-seq (scRNA-seq)** traps individual cells inside nanoliter oil droplets alongside uniquely barcoded beads—tagging every mRNA molecule with a **Cell Barcode** plus a **Unique Molecular Identifier (UMI)** to eliminate PCR amplification bias:',
            ],
            equation: 'X_{ij} = \\log\\!\\left(1 + 10^4 \\cdot \\frac{c_{ij}}{\\sum_g c_{ig}}\\right), \\qquad X \\in \\mathbb{R}^{N_{\\text{cells}} \\times 20{,}000}',
            aside: {
              label: 'Perturb-seq: Causal Biology at Scale',
              text: 'Observing gene correlation in scRNA-seq cannot prove causality. **Perturb-seq** delivers a pooled library of thousands of CRISPR guides into millions of cells and reads BOTH the guide ID and full transcriptome inside every single droplet—mapping causal wiring diagrams directly!',
            },
          },
          {
            heading: 'PCA, UMAP & Trajectory Inference',
            paragraphs: [
              'Because human cells express ~20,000 genes (with ~90% zeros due to dropout), computational biologists select the top ~2,000 highly variable genes, compress via PCA into ~30–50 dimensions, build a $k$-nearest-neighbor graph, cluster cell types via **Leiden community detection**, and project onto 2D **UMAP** maps.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq13-1',
            prompt: 'Why do modern scRNA-seq protocols attach a random Unique Molecular Identifier (UMI) to every captured mRNA molecule BEFORE PCR amplification?',
            options: [
              'So duplicate PCR copies of the exact same original mRNA collapse back to a count of 1, removing exponential PCR bias.',
              'To translate mRNA into protein.',
              'To cut DNA with Cas9.',
              'To freeze the droplets.',
            ],
            answerIndex: 0,
            explanation: 'Because different transcripts amplify at slightly different PCR efficiencies, deduplicating by UMI turns biased read counts into accurate digital molecule counts.',
          },
          {
            id: 'bq13-2',
            prompt: 'Why should you NEVER compute quantitative biological distances directly from 2D UMAP coordinates?',
            options: [
              'UMAP preserves local neighborhoods for visualization, but severely distorts global distances and cluster sizes.',
              'UMAP only works for 2 genes.',
              'UMAP deletes all non-zero entries.',
              'UMAP requires quantum computers.',
            ],
            answerIndex: 0,
            explanation: 'Always run clustering, differential expression, and trajectory distances in PCA/latent space—treat 2D UMAP strictly as a visual map.',
          },
        ],
        flashcards: [
          {
            front: 'What two barcodes are attached to every cDNA read in droplet scRNA-seq?',
            back: '1. **Cell Barcode** (identifies which single cell/droplet the molecule came from) and 2. **UMI** (deduplicates PCR amplification copies of the same original transcript).',
          },
          {
            front: 'What does Perturb-seq combine?',
            back: 'Pooled CRISPR genetic perturbations (knockout/CRISPRi/CRISPRa) paired with single-cell RNA-seq readout to measure transcriptome-wide causal effects of thousands of genes in one experiment.',
          },
        ],
      },
      {
        id: 'bio-14-epigenetics-chromatin',
        number: 14,
        title: 'Epigenetics, Chromatin & Spatial Omics',
        subtitle: 'How 2 meters of DNA pack into a 6-micron nucleus—and how chemical bookmarks control cell identity and aging.',
        duration: '22 min',
        difficulty: 'Data',
        prerequisites: ['bio-13-rnaseq-singlecell'],
        labMode: 'crispr',
        objectives: [
          'Connect DNA CpG methylation and histone acetylation/methylation to open (euchromatin) vs. closed chromatin.',
          'Explain how ATAC-seq maps accessible regulatory enhancers across the genome.',
          'Understand cellular reprogramming (Yamanaka factors) and spatial transcriptomics.',
        ],
        sections: [
          {
            heading: 'Chromatin Accessibility & Epigenetic Bookmarks',
            paragraphs: [
              'Every human cell packs **2 meters of DNA** into a 6-micrometer nucleus by spooling DNA around **histone proteins** (nucleosomes). Chemical tags act like dynamic read/write permissions: **histone acetylation** neutralizes positive lysine charges to loosen chromatin (`OPEN` / active), whereas **DNA CpG methylation** locks promoters silent (`CLOSED`). **ATAC-seq** uses a hyperactive Tn5 transposase to tag and sequence ONLY open, accessible enhancers:',
            ],
            equation: '\\text{Gene Expression} \\;\\propto\\; \\underbrace{P(\\text{Chromatin Open})}_{\\text{ATAC-seq / Histones}} \\times \\underbrace{f_{\\text{Hill}}([\\text{TF}])}_{\\text{Transcription Factors}}',
            aside: {
              label: 'Rewriting Cell Fate Without Changing DNA',
              text: 'Shinya Yamanaka (2012 Nobel) proved just 4 transcription factors (`OSKM`: Oct4, Sox2, Klf4, c-Myc) can wipe a skin cell’s epigenetic slate clean back into a pluripotent stem cell (`iPSC`)—and **CRISPRoff** writes heritable epigenetic silencing without cutting DNA!',
            },
          },
          {
            heading: 'Spatial Omics: Preserving Tissue Architecture',
            paragraphs: [
              'Standard scRNA-seq destroys tissue geography when dissociating cells into droplets. **Spatial transcriptomics** (MERFISH, Visium, Xenium) resolves gene expression *in situ* at subcellular precision—revealing exactly which immune cells are infiltrating a tumor border vs. stuck outside.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq14-1',
            prompt: 'How does histone tail acetylation generally affect local chromatin structure and gene transcription?',
            options: [
              'It neutralizes positive lysine charges on histones, loosening electrostatic grip on negatively charged DNA to open chromatin and promote transcription.',
              'It permanently deletes the underlying DNA bases.',
              'It glues the DNA strands covalently.',
              'It triggers apoptosis immediately.',
            ],
            answerIndex: 0,
            explanation: 'Negatively charged DNA phosphates wrap tightly around positively charged lysines; acetylating lysines weakens that attraction, exposing promoters to RNA Polymerase.',
          },
          {
            id: 'bq14-2',
            prompt: 'What does ATAC-seq directly measure across a cell’s genome?',
            options: [
              'Protein 3D structure.',
              'Open, nucleosome-free regions of chromatin accessible to Tn5 transposase insertion.',
              'Lipid nanoparticle size.',
              'ATP concentration.',
            ],
            answerIndex: 1,
            explanation: 'Tn5 can only insert sequencing adapters where DNA is unwrapped from tightly packed nucleosomes, revealing active promoters and enhancers.',
          },
        ],
        flashcards: [
          {
            front: 'What are the 4 Yamanaka reprogramming factors (`OSKM`)?',
            back: '`Oct4`, `Sox2`, `Klf4`, and `c-Myc`—capable of reprogramming adult somatic cells into induced Pluripotent Stem Cells (`iPSCs`).',
          },
          {
            front: 'What advantage does CRISPRi / CRISPRoff have over Cas9 nuclease?',
            back: 'Uses catalytically dead `dCas9` fused to epigenetic repressors (KRAB/DNMT3A) to silence genes reversibly or heritably with zero DNA cutting.',
          },
        ],
      },
      {
        id: 'bio-15-clinical-trials',
        number: 15,
        title: 'Biomarkers, Clinical Trials & Statistical Power',
        subtitle: 'Why 90% of preclinical drugs fail in humans—and the rigorous biostatistics that separate cures from noise.',
        duration: '22 min',
        difficulty: 'Data',
        prerequisites: ['bio-12-pkpd-bioreactors'],
        labMode: 'pkpd',
        objectives: [
          'Distinguish Phase I (safety/PK), Phase II (proof-of-concept efficacy), and Phase III (randomized pivotal) trials.',
          'Compute required sample size scaling $n \\propto (\\sigma / \\Delta)^2$ from statistical power and effect size.',
          'Explain why human genetic validation and companion biomarkers double clinical approval odds.',
        ],
        sections: [
          {
            heading: 'The Valley of Death & Statistical Power',
            paragraphs: [
              'Moving a molecule from lab bench to FDA approval averages **10–12 years** and over 1 billion USD (factoring in failures), with ~90% of Phase I candidates failing—most commonly for **lack of human efficacy** (~55%) or unexpected toxicity (~30%). For a randomized two-arm clinical trial detecting treatment effect $\\Delta$ against patient variability $\\sigma$ at significance $\\alpha = 0.05$ and power $1 - \\beta = 0.80$, required patients per arm scale quadratically:',
            ],
            equation: 'n_{\\text{per arm}} \\approx \\frac{2 (z_{1-\\alpha/2} + z_{1-\\beta})^2 \\sigma^2}{\\Delta^2} \\approx 16 \\left(\\frac{\\sigma}{\\Delta}\\right)^2',
            aside: {
              label: 'Genetics & Biomarkers Double Success',
              text: 'Retrospective analyses across thousands of trials show drugs backed by **human genetic evidence** (GWAS / Mendelian loss-of-function) or **biomarker patient selection** are 2×–3× more likely to earn FDA approval—because recruiting only responder subpopulations boosts $\\Delta / \\sigma$ dramatically!',
            },
          },
          {
            heading: 'Adaptive Trials & Surrogate Endpoints',
            paragraphs: [
              'Waiting 5 years for overall survival in early oncology or Alzheimer’s trials is slow and costly. Modern trials pair **validated surrogate biomarkers** (e.g., circulating tumor DNA clearance, HbA1c, LDL cholesterol) with **Bayesian adaptive randomization** to drop futile doses early and route more patients toward working therapies.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq15-1',
            prompt: 'Using a biomarker doubles your trial’s true treatment effect $\\Delta$ (with equal patient variance $\\sigma^2$). How does the required sample size $n$ change?',
            options: [
              'Cuts required patients in half (2× fewer).',
              'Cuts required patients by **4×** (since $n \\propto 1/\\Delta^2$).',
              'Doubles required patients.',
              'No change.',
            ],
            answerIndex: 1,
            explanation: 'Sample size scales inversely with the SQUARE of effect size $\\Delta^2$: doubling $\\Delta$ slashes trial size and cost by 4×!',
          },
          {
            id: 'bq15-2',
            prompt: 'What is the #1 primary reason experimental drugs fail in Phase II / Phase III clinical trials?',
            options: [
              'Manufacturing glass vials.',
              'Lack of clinical efficacy in humans (often because animal models failed to reflect human disease biology).',
              'Color of the pill.',
              'Lack of PCR reagents.',
            ],
            answerIndex: 1,
            explanation: 'Over half of Phase II/III failures stem from insufficient human efficacy—which is why human genetics, organoids, and biomarker stratification are transformative.',
          },
        ],
        flashcards: [
          {
            front: 'What is the primary goal of Phase I, Phase II, and Phase III clinical trials?',
            back: 'Phase I: safety, tolerability & PK dosing (~20–80 subjects). Phase II: proof-of-concept efficacy & dose selection (~100–300). Phase III: large randomized blinded confirmation vs. standard-of-care (~300–3,000+).',
          },
          {
            front: 'What is the quick rule-of-thumb formula for sample size per arm at $\\alpha = 0.05$ and 80% power?',
            back: '$n \\approx 16 (\\sigma / \\Delta)^2$, where $\\Delta$ is the expected treatment effect and $\\sigma$ is the standard deviation.',
          },
        ],
      },
    ],
  },
  {
    id: 'bio-part-6',
    numeral: 'VI',
    title: 'AI-Driven Biology & Programmable Medicine',
    level: 'Frontier',
    subtitle: 'Protein language models, AlphaFold3, SE(3) generative protein design, and self-driving biofoundries.',
    chapters: [
      {
        id: 'bio-16-alphafold-structure',
        number: 16,
        title: 'Protein Language Models & AlphaFold',
        subtitle: 'Solving the 50-year protein folding problem via evolutionary Transformers, triangle attention, and SE(3) frames.',
        duration: '26 min',
        difficulty: 'Frontier',
        prerequisites: ['bio-02-proteins-thermodynamics'],
        labMode: 'crispr',
        objectives: [
          'Explain how co-evolution in Multiple Sequence Alignments (MSAs) reveals 3D amino-acid contacts.',
          'Trace AlphaFold’s Evoformer pair representation, triangle inequality updates, and FAPE / diffusion structure modules.',
          'Interpret pLDDT confidence scores and distinguish AlphaFold2/3 from single-sequence ESMFold.',
        ],
        sections: [
          {
            heading: 'Co-Evolution, Triangle Attention & 3D Frames',
            paragraphs: [
              'If residue 24 and residue 187 touch in 3D space, mutating residue 24 across evolution forces a compensating mutation at residue 187 to keep the protein folded! **AlphaFold2** (Hassabis & Jumper, 2024 Nobel) feeds an evolutionary **Multiple Sequence Alignment (MSA)** and a pairwise distance grid through its **Evoformer**, enforcing 3D Euclidean triangle consistency ($d_{ij} \\le d_{ik} + d_{kj}$) before placing every amino acid as a rigid $\\mathrm{SE}(3)$ frame:',
            ],
            equation: '\\text{Sequence / MSA} \\xrightarrow{\\text{Evoformer (Triangle Attention)}} \\text{Pair Rep } Z_{ij} \\xrightarrow{\\text{SE(3) Structure / Diffusion}} \\{(R_i, t_i)\\}_{i=1}^L',
            aside: {
              label: 'AlphaFold3 & Protein Language Models',
              text: '**AlphaFold3** replaces the hand-crafted invariant point attention head with a unified **diffusion model** predicting joint 3D complexes of proteins + DNA + RNA + small-molecule drugs! Meanwhile, **ESM-2 / ESM3** trains masked Transformers on 250M+ sequences—learning 3D folding directly from sequence without slow MSA searches!',
            },
          },
          {
            heading: 'Reading Confidence: pLDDT & PAE',
            paragraphs: [
              'Never trust a predicted structure blindly! AlphaFold outputs two calibrated error bars: **pLDDT** (0–100 per-residue local accuracy; $> 90$ is near-crystal quality, $< 50$ flags flexible disordered loops) and **PAE** (Predicted Aligned Error matrix telling you whether two separate domains or two bound proteins are accurately positioned relative to each other).',
            ],
          },
        ],
        checks: [
          {
            id: 'bq16-1',
            prompt: 'Why do correlated mutations across species in a Multiple Sequence Alignment (MSA) predict which residues are close in 3D space?',
            options: [
              'Evolutionary pressure selects compensating mutations at physically touching residues to preserve protein folding and function.',
              'DNA polymerases mutate distant bases simultaneously.',
              'All species share identical DNA.',
              'MSAs measure X-ray diffraction directly.',
            ],
            answerIndex: 0,
            explanation: 'Co-evolution acts as a natural 3D contact ruler: pairs of residues that co-vary across thousands of homologs almost always touch in the folded 3D structure.',
          },
          {
            id: 'bq16-2',
            prompt: 'You fold a new protein with AlphaFold and see a 40-residue tail scoring $\\text{pLDDT} = 35$. What is the most likely biological interpretation?',
            options: [
              'The GPU ran out of memory.',
              'That region is an Intrinsically Disordered Region (IDR) that lacks a single fixed 3D fold in isolation.',
              'The protein has a missing start codon.',
              'The tail is made of DNA instead of amino acids.',
            ],
            answerIndex: 1,
            explanation: 'Low pLDDT ($< 50$) strongly correlates with genuine intrinsic disorder—flexible tails that often fold only upon binding a partner.',
          },
        ],
        flashcards: [
          {
            front: 'What geometric constraint does AlphaFold’s Evoformer enforce on pairwise residue embeddings $Z_{ij}$?',
            back: 'Triangle multiplicative updates and triangle self-attention—propagating 3D Euclidean triangle inequality consistency across residue triplets $(i, j, k)$.',
          },
          {
            front: 'What major capability did AlphaFold3 add over AlphaFold2?',
            back: 'Using a generative diffusion module, AlphaFold3 predicts joint 3D atomic structures of proteins bound to DNA, RNA, covalent modifications, ions, and small-molecule drug ligands.',
          },
        ],
      },
      {
        id: 'bio-17-generative-proteins',
        number: 17,
        title: 'De Novo Protein Design: RFdiffusion & ProteinMPNN',
        subtitle: 'Running structure prediction in reverse—inventing brand-new enzymes and nanomolar drug binders never seen in nature.',
        duration: '26 min',
        difficulty: 'Frontier',
        prerequisites: ['bio-16-alphafold-structure'],
        labMode: 'crispr',
        objectives: [
          'Trace the modern de novo design loop: RFdiffusion (backbone) → ProteinMPNN (sequence) → AlphaFold (in silico filter).',
          'Explain why SE(3)-equivariant diffusion respects 3D rigid-body symmetry of protein backbones.',
          'Quantify self-consistency RMSD (scRMSD) and experimental hit-rate leaps over classical Rosetta.',
        ],
        sections: [
          {
            heading: 'Generative Backbones + Inverse Folding',
            paragraphs: [
              'Nature explored only an infinitesimal speck of the $20^{100} \\approx 10^{130}$ possible 100-residue proteins! David Baker’s lab (2024 Nobel) flipped structure prediction into **generative de novo design**: first, **RFdiffusion** denoises random 3D coordinate frames on $\\mathrm{SE}(3)^L$ directly around a disease target’s binding pocket to sculpt a custom backbone; second, **ProteinMPNN** solves *inverse folding* to pick amino acids that fold solidly into that backbone; third, AlphaFold2 checks whether the designed sequence actually folds back to the intended backbone (**self-consistency**, $\\text{scRMSD} < 2\\,\\text{\\AA}$)!',
            ],
            equation: '\\text{3D Noise} \\xrightarrow{\\text{RFdiffusion}} \\text{Backbone } X \\xrightarrow{\\text{ProteinMPNN}} \\text{Sequence } S \\xrightarrow{\\text{AF2 Filter}} \\text{scRMSD} < 2\\,\\text{\\AA}',
            aside: {
              label: '100× Leap in Lab Hit Rates',
              text: 'Before deep generative design, screening 100,000+ yeast-display variants might yield 1 weak binder (~0.001% hit rate). With RFdiffusion + ProteinMPNN + AF2 filtering, testing just **96 synthetic designs** routinely yields **10–20 nanomolar binders** straight out of the computer!',
            },
          },
          {
            heading: 'Motif Scaffolding & De Novo Enzymes',
            paragraphs: [
              'By holding 3–4 catalytic active-site residues fixed in 3D space and letting RFdiffusion “inpaint” a stable protein scaffold around them (**motif scaffolding**), bioengineers now generate thermostable custom enzymes, snake-venom neutralizers, and precision cytokine agonists on demand.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq17-1',
            prompt: 'In the RFdiffusion → ProteinMPNN → AlphaFold pipeline, what specific problem does ProteinMPNN solve?',
            options: [
              'DNA sequencing.',
              'Inverse folding: given a fixed 3D backbone geometry, generate amino-acid sequences that stably fold into that exact 3D shape.',
              'Predicting patient half-life.',
              'Synthesizing lipid nanoparticles.',
            ],
            answerIndex: 1,
            explanation: 'RFdiffusion generates 3D backbone coordinates (without final sequence); ProteinMPNN designs high-solubility, high-expression sequences tailored to that backbone.',
          },
          {
            id: 'bq17-2',
            prompt: 'Why is an AlphaFold/ESMFold self-consistency filter ($\\text{scRMSD} < 2\\,\\text{\\AA}$) run *before* ordering DNA in the wet lab?',
            options: [
              'To verify computationally that the designed sequence actually prefers the intended 3D fold and binding interface, slashing wet-lab screening costs by 100×.',
              'Because DNA printers require PDB files.',
              'To convert RNA back into DNA.',
              'To calculate PCR melting temperature.',
            ],
            answerIndex: 0,
            explanation: 'In silico refolding filters out sequences that would misfold or aggregate in bacteria, focusing wet-lab dollars on the top 1% of high-confidence binders.',
          },
        ],
        flashcards: [
          {
            front: 'Write the 3-stage modern AI de novo protein design pipeline.',
            back: '1. **RFdiffusion** (generate 3D backbone on $\\mathrm{SE}(3)^L$), 2. **ProteinMPNN** (inverse-fold amino-acid sequence), 3. **AlphaFold / pAE_interaction** (in silico refolding & binding verification).',
          },
          {
            front: 'What is “motif scaffolding” in protein engineering?',
            back: 'Fixing the exact 3D coordinates of a small functional epitope or enzyme active site and generating a brand-new stable protein scaffold around it.',
          },
        ],
      },
      {
        id: 'bio-18-selfdriving-biofoundries',
        number: 18,
        title: 'Self-Driving Biofoundries & Biosecurity',
        subtitle: 'Closing the Design–Build–Test–Learn loop with liquid-handling robots, virtual cell models, and cryptographic DNA screening.',
        duration: '24 min',
        difficulty: 'Frontier',
        prerequisites: ['bio-17-generative-proteins', 'bio-13-rnaseq-singlecell'],
        labMode: 'circuit',
        objectives: [
          'Architect a closed-loop Design–Build–Test–Learn (DBTL) biofoundry driven by Bayesian Active Learning.',
          'Understand emerging Virtual Cell Foundation Models combining scRNA-seq, Perturb-seq, and imaging.',
          'Explain essential biosecurity safeguards: DNA synthesis screening, red-teaming, and biocontainment kill switches.',
        ],
        sections: [
          {
            heading: 'The Automated Design–Build–Test–Learn (DBTL) Loop',
            paragraphs: [
              'AI models are only as good as the wet-lab feedback loop that tests their predictions! Modern **biofoundries** pair generative design models with acoustic liquid handlers (nanoliter Echo dispensers), automated PCR/cloning robots, and high-throughput plate readers/mass-spec in a continuous **Bayesian Active Learning** cycle:',
            ],
            equation: '\\underbrace{\\text{Design (AI / BO)}}_{\\text{Pick high-info variants}} \\;\\longrightarrow\\; \\underbrace{\\text{Build (DNA + Robots)}}_{\\text{Automated cloning}} \\;\\longrightarrow\\; \\underbrace{\\text{Test (Assay / Omics)}}_{\\text{10}^4\\text{ measurements}} \\;\\longrightarrow\\; \\underbrace{\\text{Learn (Update Model)}}_{\\text{Next round}}',
            aside: {
              label: 'Biosecurity & Safe Deployment',
              text: 'Just as humanoids require 1 kHz safety shields, programmable biology requires strict **synthesis screening** (checking every ordered DNA sequence against regulated pathogen databases), AI bio-capability evaluations, and genetic **auxotrophy / kill switches** so engineered microbes cannot survive outside the bioreactor!',
            },
          },
          {
            heading: 'The Frontier: Virtual Cell Simulators',
            paragraphs: [
              'Just as physics simulators (MuJoCo/Isaac) unlocked sim-to-real robotics, the next moonshot of biotechnology is a **Virtual Cell**: a multi-modal foundation model trained on hundreds of millions of Perturb-seq profiles, microscopy images, and protein structures that predicts how any human cell responds to a new drug or CRISPR edit *in silico* before touching a single pipette.',
            ],
          },
        ],
        checks: [
          {
            id: 'bq18-1',
            prompt: 'In an automated DBTL biofoundry, why does Bayesian Optimization / Active Learning beat purely greedy optimization on early rounds?',
            options: [
              'It balances exploitation (testing predicted top hits) with exploration (sampling high-uncertainty regions) to discover better global peaks with fewer costly wet-lab rounds.',
              'It avoids using robots.',
              'It only tests 1 sequence per year.',
              'It removes the need for DNA.',
            ],
            answerIndex: 0,
            explanation: 'Acquisition functions like Upper Confidence Bound (UCB) or Expected Improvement maximize information gain per wet-lab dollar.',
          },
          {
            id: 'bq18-2',
            prompt: 'How does metabolic auxotrophy serve as a biological safety containment mechanism?',
            options: [
              'It deletes an essential biosynthesis gene so the engineered microbe depends on an artificial nutrient supplied ONLY inside the lab bioreactor, dying if it escapes.',
              'It makes the microbe grow faster in soil.',
              'It encrypts the lab’s Wi-Fi.',
              'It increases PCR speed.',
            ],
            answerIndex: 0,
            explanation: 'Synthetic auxotrophy (including non-canonical amino acid dependence) provides hard biochemical biocontainment.',
          },
        ],
        flashcards: [
          {
            front: 'Name the 4 stages of the closed-loop synthetic biology engineering cycle.',
            back: '**DBTL**: Design (AI/modeling) → Build (DNA synthesis & robotic assembly) → Test (high-throughput assay/sequencing) → Learn (retrain surrogate/foundation model).',
          },
          {
            front: 'What are the two core pillars of modern biosecurity for AI-driven biology?',
            back: '1. Universal DNA synthesis order screening & customer verification (physical choke point), and 2. Model capability evaluations + built-in genetic biocontainment.',
          },
        ],
      },
    ],
  },
];
