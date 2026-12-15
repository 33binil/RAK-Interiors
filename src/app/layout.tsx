import type { Metadata } from "next";
import { Marcellus, Jost } from "next/font/google";
import SmoothScrollProvider from "./SmoothScrollProvider";
import "./globals.css";
import "lenis/dist/lenis.css";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  display: "swap",
});

const jost = Jost({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RAK Interiors | Bespoke Luxury Architectural Interior Design",
  description:
    "RAK Interiors conceives tailored residential and commercial sanctuaries, combining pure spatial geometry, noble tactile materials, and warm antique accents into spaces of enduring serenity.",
  keywords: [
    "luxury interior design",
    "RAK Interiors",
    "architectural interiors",
    "penthouse interior design",
    "bespoke joinery",
    "Dubai interior architects",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
