import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";
import { GridWarpProvider } from "@/components/GridWarp";
import { WarpGridBackground } from "@/components/WarpGridBackground";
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
        <GridWarpProvider>
          <Cursor />
          {/* Faint page-wide colored grid, warpable by a 2x2 linear map */}
          <WarpGridBackground />
          <Nav />
          <main>{children}</main>
          <Footer />
        </GridWarpProvider>
      </body>
    </html>
  );
}
