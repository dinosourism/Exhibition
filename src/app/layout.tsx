import type { Metadata } from "next";
import { Cormorant_Garamond, Raleway, Italiana, Irish_Grover, Kanit } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const italiana = Italiana({
  variable: "--font-italiana",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const irishGrover = Irish_Grover({
  variable: "--font-irish-grover",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SIRIWAN — Work Exhibition",
  description:
    "An interactive digital museum showcasing works by Siriwan — Multimedia Designer.",
  openGraph: {
    title: "SIRIWAN — Work Exhibition",
    description: "Interactive portfolio as a digital art museum.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${raleway.variable} ${italiana.variable} ${irishGrover.variable} ${kanit.variable}`} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preload" as="image" href="/assets/Layer3_Background.png" />
        <link rel="preload" as="image" href="/assets/Layer2_Building.png" />
        <link rel="preload" as="image" href="/assets/Layer1_Foreground.png" />
      </head>
      <body className="bg-[#2e2e2b] text-museum-dark overflow-hidden">
        {children}
      </body>
    </html>
  );
}
