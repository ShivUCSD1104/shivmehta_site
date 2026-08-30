import { IBM_Plex_Mono } from "next/font/google";

// Metadata: dates, tags, labels, roles. (Sans + serif are set in globals.css.)
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const fontVariables = plexMono.variable;
