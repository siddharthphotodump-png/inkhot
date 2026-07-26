import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Anton, Space_Grotesk, Instrument_Serif } from "next/font/google";
import { StoreProvider } from "@/lib/store";
import { LenisProvider } from "@/lib/lenis";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

const editorial = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serifit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "InkHot Tattoos, The Best Tattoo Studio in Chennai",
  description:
    "InkHot Tattoos is Chennai's premium body-art and piercing studio in Mahalingapuram, Nungambakkam. One-of-one custom tattoos, safe piercing, and Get Inked Now, Pay Later plans.",
  openGraph: {
    title: "InkHot Tattoos, The Best Tattoo Studio in Chennai",
    description:
      "Chennai's premium tattoo & piercing studio. Custom ink, never repeated. Get inked now, pay later.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${grotesk.variable} ${editorial.variable}`}>
      <body className="noise bg-ink font-body text-bone antialiased">
        <StoreProvider>
          <LenisProvider>{children}</LenisProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
