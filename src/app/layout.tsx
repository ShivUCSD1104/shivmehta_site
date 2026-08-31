import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ColorGrid } from "@/components/ColorGrid";
import { Cursor } from "@/components/Cursor";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL("https://shivmehta.com"),
  title: {
    default: `${profile.name} · Data Science, ML & Quantitative Research`,
    template: `%s · ${profile.name}`,
  },
  description: profile.tagline,
  openGraph: {
    title: profile.name,
    description: profile.tagline,
    url: "https://shivmehta.com",
    siteName: profile.name,
    type: "website",
  },
  twitter: { card: "summary", title: profile.name, description: profile.tagline },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-screen font-sans">
        <Cursor />
        {/* Faint page-wide colored grid, behind the paper background's content */}
        <ColorGrid
          id="page-grid"
          className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-[0.08]"
        />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
