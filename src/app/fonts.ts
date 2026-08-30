import { Inter, IBM_Plex_Mono } from "next/font/google";

// Body + display.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Metadata: dates, tags, labels.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const fontVariables = [inter.variable, plexMono.variable].join(" ");
