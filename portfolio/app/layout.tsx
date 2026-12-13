import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aedin Richardson",
    template: "%s | Aedin Richardson",
  },
  description:
    "Aedin Richardson designs products and ships them with AI. Software development senior at Southern Utah University, graduating spring 2027, with four live apps: OnceItWorks, Alte' Budgeting, Kami-No-Ko and Unlock Style Escape Rooms.",
  authors: [{ name: "Aedin Richardson" }],
  openGraph: {
    title: "Aedin Richardson, product builder",
    description:
      "I design products and ship them with AI. Four live apps. Graduating spring 2027.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aedin Richardson, product builder",
    description:
      "I design products and ship them with AI. Four live apps. Graduating spring 2027.",
  },
};

export const viewport: Viewport = {
  themeColor: "#06110d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${instrument.variable} ${plex.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink font-sans text-fog">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-phosphor focus:px-3 focus:py-2 focus:text-ink"
        >
          Skip to work
        </a>
        {children}
      </body>
    </html>
  );
}
