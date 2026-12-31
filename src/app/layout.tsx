import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Fraunces,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Geist_Mono,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-quilt-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://getfieldward.com"),
  title: "Fieldward | Mobile-First Websites for US Plumbers, Roofers & HVAC Crews",
  description:
    "Fast, call-focused websites for US plumbers, roofers, and HVAC contractors. Inspect a live mobile mockup before paying. Plans from $450 Founding Rate with zero lock-in.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${fraunces.variable} ${jakarta.variable} ${spaceGrotesk.variable} ${geistMono.variable}`}
    >
      {/* overflow-x-clip (never overflow-x-hidden) preserves Lenis momentum & ScrollTrigger */}
      <body className="font-sans antialiased overflow-x-clip bg-[#FFFFFF] text-[#0E1116]">
        {children}
      </body>
    </html>
  );
}
