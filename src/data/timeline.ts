import { spectraLogoMath } from "@/lib/spectraLogo";

export interface TimelineLink {
  label: string;
  href: string;
}

export interface TimelineEntry {
  /** Primary line: organization / school / company / project name. */
  heading: string;
  /** Secondary line: role / degree. Optional (projects omit it). */
  subheading?: string;
  start: string;
  end: string;
  /** For reverse-chronological sort: higher = more recent. Roughly year*12 + month. */
  sortKey: number;
  /** 1–2 line paragraph. Omitted for confidential entries (e.g. Graviton). */
  summary?: string;
  /** Short initials for the logo tile when no real logo is supplied. */
  monogram?: string;
  /** Optional real logo at /logos/<file>; falls back to the monogram tile. */
  logo?: string;
  links?: TimelineLink[];
  /** Optional preview images shown under a project title on the home page. */
  images?: string[];
  /** Render this entry's preview image(s) smaller. */
  smallImages?: boolean;
  /** Optional inline KaTeX expression rendered beneath the entry. */
  math?: string;
}

// ── Experience: education, research, and roles in one reverse-chron stream.
export const experience: TimelineEntry[] = [
  {
    heading: "Graviton Research Capital",
    subheading: "Quantitative Research Intern",
    monogram: "G",
    logo: "/logos/grc.jpeg",
    start: "Jun 2026",
    end: "Aug 2026",
    sortKey: 2026 * 12 + 6,
    // Intentionally no summary — confidential per employer.
  },
  {
    heading: "UCSD Halıcıoğlu Data Science Institute",
    subheading: "Undergraduate Researcher",
    monogram: "HDSI",
    logo: "/logos/HDSI.jpeg",
    start: "2026",
    end: "Present",
    sortKey: 2026 * 12 + 5,
    summary:
      "Studying feature representations and latent geometry across diffusion timesteps with Dr. Yusu Wang, and steering methods for more controllable, efficient diffusion models.",
  },
  {
    heading: "SEELab, UCSD CSE Department",
    subheading: "Undergraduate Researcher",
    monogram: "SE",
    logo: "/logos/see.jpg",
    start: "2025",
    end: "2026",
    // Ordered just below Astera Holdings (24306) by request.
    sortKey: 2025 * 12 + 3,
    summary:
      "Improved numerical reasoning in quantized LLMs via chain-of-thought over sensor time-series, and built a DPO-tuned multi-agent pipeline with a Bayesian-signal grader under Dr Tajana Rosing and Dr Xiaofan Yu.",
  },
  {
    heading: "Astera Holdings",
    subheading: "Quantitative Research Intern",
    monogram: "A",
    logo: "/logos/astera.jpeg",
    start: "Jun 2025",
    end: "Aug 2025",
    sortKey: 2025 * 12 + 6,
    summary:
      "Built BART/XGBoost ensembles for MLB outcomes and player props with time-split validation and online Bayesian fair-value updates; a Kelly-criterion strategy reached <0.2 Brier.",
  },
  {
    heading: "Multi Commodity Exchange (MCX)",
    subheading: "Machine Learning Intern",
    monogram: "MCX",
    logo: "/logos/MCX.png",
    start: "Jun 2024",
    end: "Aug 2024",
    sortKey: 2024 * 12 + 6,
    summary:
      "Kernel-PCA factor models on commodity futures (60% dimensionality reduction), served through a PyTorch inference pipeline on a low-latency C++ (Treelite) backend.",
  },
  {
    heading: "bundl.ai",
    subheading: "Machine Learning Intern",
    monogram: "b",
    logo: "/logos/bundl.png",
    start: "Jun 2023",
    end: "Aug 2023",
    sortKey: 2023 * 12 + 6,
    summary:
      "Built a RAG pipeline for a Llama model with hybrid vector/graph retrieval (PyTorch, Neo4j) and cut inference time 40% via distributed fine-tuning and TensorRT.",
  },
  {
    heading: "University of California, San Diego",
    subheading: "B.S. in Data Science (Machine Learning & AI)",
    monogram: "UC",
    logo: "/logos/UCSD.png",
    start: "2023",
    end: "Jun 2027",
    sortKey: 2023 * 12 + 1,
    summary:
      "Coursework spanning linear algebra, vector calculus, probability & statistics, signal processing, spectral methods, stochastic processes, data structures & algorithms, and graph theory.",
  },
];

// ── Projects: a separate reverse-chron stream (tabular, no logos/subtitles).
export const projects: TimelineEntry[] = [
  {
    heading: "Verifiable RL Environments",
    start: "Dec 2026",
    end: "Dec 2026",
    sortKey: 2026 * 12 + 12,
    summary:
      "Built a verifiable reinforcement learning environment for training LLMs to turn written specifications into working SQL. It generates programming tasks, checks model outputs against a reference implementation, and uses the results to reward correct behaviour.",
    images: ["/verifiable-rl-envs/environment.svg"],
    links: [
      { label: "GitHub", href: "https://github.com/ShivUCSD1104/verifiable-rl-envs" },
      { label: "write-up", href: "/blog/verifiable-rl-envs" },
    ],
  },
  {
    heading: "Class Guidance in Image Diffusion",
    start: "Oct 2026",
    end: "Dec 2026",
    sortKey: 2026 * 12 + 10,
    summary:
      "Studied when class information helps denoise and generate CIFAR-10 images. Compared Gaussian denoisers on held-out images and steered a frozen diffusion model to measure how guidance strength affects class accuracy and image quality.",
    images: ["/diffusion-steering/na_rfm.png"],
    links: [
      { label: "GitHub", href: "https://github.com/ShivUCSD1104/NA-RFM" },
      { label: "report", href: "https://github.com/ShivUCSD1104/NA-RFM/blob/main/report.pdf" },
      { label: "write-up", href: "/blog/diffusion-steering" },
    ],
  },
  {
    heading: "False-Belief Representation & Causality",
    start: "Sep 2026",
    end: "Sep 2026",
    sortKey: 2026 * 12 + 9,
    summary:
      "Layerwise geometry of factual resistance in Qwen2.5-3B-Instruct: a shared false-belief representation emerges before becoming causally aligned with factual resistance. 94.7% of held-out conflicts move toward truth at +10 steering on the layer-26 direction.",
    images: ["/false_belief_geometry/formation-causal-direction.png"],
    links: [
      { label: "GitHub", href: "https://github.com/ShivUCSD1104/sycophancy_alignment" },
      {
        label: "write-up",
        href: "/blog/when-does-a-false-belief-representation-become-causal",
      },
    ],
  },
  {
    heading: "RoPE in the Residual Stream",
    start: "Aug 2026",
    end: "Aug 2026",
    sortKey: 2026 * 12 + 8,
    summary:
      "Tracked RoPE's implicit positional manifold through the residual stream of Qwen2.5-3B: a multiscale, Fourier/RoPE-like geometry that is approximately linearly transported (rotated, stretched, and occasionally reorganized) across depth.",
    images: ["/rope_geom/ropegeom_img1.png"],
    links: [
      { label: "GitHub", href: "https://github.com/ShivUCSD1104/RoPE_geometry" },
      { label: "write-up", href: "/blog/rope-geometry" },
    ],
  },
  {
    heading: "Partition Geometry",
    start: "May 2026",
    end: "Present",
    sortKey: 2026 * 12 + 5,
    summary:
      "A framework comparing trees, ReLU networks, and polyhedra on shared labeled grids via alignments; proved a general profile lower bound that gives exact tree complexities.",
    images: ["/partition/halfspace.png"],
    links: [
      { label: "GitHub", href: "https://github.com/ShivUCSD1104/partition-geometry" },
      { label: "write-up", href: "/blog/partition-geometry" },
    ],
  },
  {
    heading: "Neural Manifolds & Learning",
    start: "Mar 2026",
    end: "Mar 2026",
    sortKey: 2026 * 12 + 3,
    summary:
      "Motor cortex population geometry in a macaque maze-reaching task: early vs. late latent trajectories show tiny per-condition shifts but preserved global manifold shape. Compared session thirds with participation ratio, Frobenius shift, Procrustes distance, and RSA on 182 neurons across 2,295 trials.",
    images: ["/project_imgs/neural_manifolds.png"],
    links: [
      { label: "GitHub", href: "https://github.com/ShivUCSD1104/neural_trajectories" },
      { label: "write-up", href: "/blog/neural-population-geometry" },
    ],
  },
  {
    heading: "Prediction Market: Market Making",
    start: "Dec 2025",
    end: "Present",
    sortKey: 2025 * 12 + 12,
    summary:
      "Market-making BTC prediction markets: $10k+ volume across 100+ markets. Survival analysis for fills, markout estimation through random forest quantile regression (Treelite for inference), all optimized over a thin plate spline for spread, sizing, and timing.",
    images: ["/project_imgs/book.png"],
    links: [
      { label: "write-up", href: "/blog/tick-size-prediction-markets" },
    ],
  },
  {
    heading: "IMC Prosperity",
    start: "Apr 2025",
    end: "Apr 2025",
    sortKey: 2025 * 12 + 4,
    summary:
      "Top 6% (peak rank 22 globally) in IMC Prosperity 3: ETF arbitrage, delta hedging, and volatility modeling.",
    images: ["/project_imgs/imc.png"],
    smallImages: true,
    links: [
      { label: "GitHub", href: "https://github.com/ShivUCSD1104/IMC-Prosperity-3" },
      { label: "write-up", href: "/blog/imc-prosperity" },
    ],
  },
  {
    heading: "Spectra",
    start: "Jan 2026",
    end: "Present",
    sortKey: 2026 * 12 + 1,
    summary:
      "A command-line tool that profiles tensor artifacts (.npy, .npz) for sparsity, entropy, and spectral structure, then routes each to the best compression strategy: quantization, sparse COO storage, or truncated SVD. BERT-base & GPT-2 benchmarks: ~2.18× lossless fp16.",
    math: spectraLogoMath,
    links: [
      { label: "GitHub", href: "https://github.com/ShivUCSD1104/spectra" },
      { label: "PyPI", href: "https://pypi.org/project/stz/" },
      { label: "write-up", href: "/blog/spectra" },
    ],
  },
  {
    heading: "cuda-toolkit",
    start: "Jan 2025",
    end: "Present",
    sortKey: 2025 * 12 + 2,
    summary:
      "A GPU autocorrelation and sum-reduction library with 50 to 100× speedups over CPU.",
    links: [
      { label: "GitHub", href: "https://github.com/ShivUCSD1104/cuda-toolkit" },
      { label: "PyPI", href: "https://pypi.org/project/cuda-kernels/0.1.0/" },
    ],
  },
  {
    heading: "Jane Street Puzzles",
    start: "Dec 2024",
    end: "Apr 2025",
    sortKey: 2024 * 12 + 12,
    summary:
      "Verified solutions to the Dec '24, Feb, Mar, and Apr '25 monthly puzzles.",
    images: ["/project_imgs/js_puzzle.png"],
    smallImages: true,
    links: [
      { label: "Dec", href: "/blog/js-december-puzzle" },
      { label: "Feb", href: "/blog/js-february-puzzle" },
      { label: "Mar", href: "/blog/js-march-puzzle" },
      { label: "Apr", href: "/blog/js-april-puzzle" },
    ],
  },
  {
    heading: "Pandera",
    start: "Oct 2024",
    end: "Nov 2024",
    sortKey: 2024 * 12 + 11,
    summary:
      "Visualized implied-volatility surfaces (Newton-Raphson), order-flow ravines, and bond yield curves.",
    links: [
      { label: "GitHub", href: "https://github.com/ShivUCSD1104/pandera-v2" },
      { label: "pandera.net", href: "https://pandera.net" },
    ],
  },
];
