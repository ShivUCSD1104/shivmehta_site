export interface ProfileLink {
  label: string;
  href: string;
  handle?: string;
}

export const profile = {
  name: "Shiv Mehta",
  wordmark: "Shiv Mehta",
  tagline:
    "Data Science @ UCSD  |  Optimization, Geometry, Inference, and Interpretability.",
  archive: {
    note: "Pre-undergrad work and writing lives here:",
    href: "https://archive.shivmehta.com",
    display: "archive.shivmehta.com",
  },
  location: "San Diego, CA",
  email: "shm010@ucsd.edu",
  links: [
    { label: "Email", href: "mailto:shm010@ucsd.edu", handle: "shm010@ucsd.edu" },
    { label: "GitHub", href: "https://github.com/ShivUCSD1104", handle: "ShivUCSD1104" },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/shivmehta722",
      handle: "in/shivmehta722",
    },
    {
      label: "Scholar",
      href: "https://scholar.google.com/citations?user=YGBQEXIAAAAJ&hl=en",
      handle: "Google Scholar",
    },
  ] satisfies ProfileLink[],
};

export type Profile = typeof profile;
