import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Sans, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chain Solutions — AI-oplossingen voor uw bedrijfsprocessen",
  description:
    "Chain Solutions analyseert uw huidige bedrijfsprocessen en zet praktische AI-oplossingen in die repetitief werk overnemen en processen meetbaar verbeteren. Plan een vrijblijvende kennismaking.",
  openGraph: {
    title: "Chain Solutions — AI-oplossingen voor uw bedrijfsprocessen",
    description:
      "Minder handwerk, meer overzicht. Ontdek waar AI binnen uw organisatie direct tijd oplevert en processen verbetert.",
    locale: "nl_NL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${inter.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-white text-ink antialiased">{children}</body>
    </html>
  );
}
