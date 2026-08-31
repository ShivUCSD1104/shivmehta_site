export interface Book {
  title: string;
  author: string;
  category: keyof typeof categoryColor;
  url?: string;
}

// Category → link-palette color.
export const categoryColor = {
  ai: "var(--link-github)", // green
  math: "var(--link-email)", // violet
  interp: "var(--link-archive)", // orange
  cs: "var(--link-web)", // blue
  physics: "var(--link-blog)", // pink
  robotics: "var(--link-pypi)", // grape
};

// Stuff worth checking out — edit freely.
export const reading: Book[] = [
  {
    title: "The Bitter Lesson",
    author: "Rich Sutton",
    category: "ai",
    url: "https://www.cs.utexas.edu/~eunsol/courses/data/bitter_lesson.pdf",
  },
  {
    title: "Why You Can't Solve the Quintic",
    author: "Galois theory, a #SoME2 video",
    category: "math",
    url: "https://www.youtube.com/watch?v=zCU9tZ2VkWc",
  },
  {
    title: "Group Theory & Positional Encodings",
    author: "Jane Street",
    category: "interp",
    url: "https://blog.janestreet.com/using-group-theory-to-explore-positional-encodings-attention",
  },
  {
    title: "A Shakuntala GemmaScope Feature",
    author: "Neuronpedia",
    category: "interp",
    url: "https://www.neuronpedia.org/gemma-3-270m-it/12-gemmascope-2-res-16k/597",
  },
  {
    title: "A New Kind of Science",
    author: "Stephen Wolfram",
    category: "cs",
    url: "https://www.wolframscience.com/nks/",
  },
  {
    title: "The Unreasonable Effectiveness of Mathematics",
    author: "Eugene Wigner",
    category: "physics",
    url: "https://math.dartmouth.edu/~matc/MathDrama/reading/Wigner.html",
  },
  {
    title: "Moravec's Paradox & the Robot Olympics",
    author: "Physical Intelligence",
    category: "robotics",
    url: "https://www.pi.website/blog/olympics",
  },
  {
    title: "More Is Different",
    author: "P. W. Anderson",
    category: "physics",
    url: "https://chimera.roma1.infn.it/IRENE/CorsoBiofisica/generali/TKM1_2011_more_is_different_PWA.pdf",
  },
  {
    title: "Verbalizable Representations Form a Global Workspace in Language Models",
    author: "Anthropic",
    category: "interp",
    url: "https://transformer-circuits.pub/2026/workspace/index.html",
  },
  {
    title: "The Future Worth Building Is Human",
    author: "Thinking Machines",
    category: "ai",
    url: "https://thinkingmachines.ai/blog/the-future-worth-building-is-human/",
  },
  {
    title: "Modular Manifolds",
    author: "Thinking Machines",
    category: "math",
    url: "https://thinkingmachines.ai/blog/modular-manifolds/",
  },
];
