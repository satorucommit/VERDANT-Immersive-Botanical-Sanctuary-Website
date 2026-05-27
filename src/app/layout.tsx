import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { MouseProvider } from "@/components/providers/MouseProvider";
import { ScrollProvider } from "@/components/providers/ScrollProvider";
import { AmbientAudio } from "@/components/ui/AmbientAudio";
import { Navigation } from "@/components/ui/Navigation";
import { Footer } from "@/components/ui/Footer";
import { GrainOverlay } from "@/components/ui/GrainOverlay";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Verdant | Immersive Botanical Sanctuary",
  description: "A world-class premium 200-acre botanical garden.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${cormorant.variable} antialiased font-sans bg-earth-cream text-forest-900 selection:bg-moss selection:text-white`}
    >
      <body className="min-h-screen overflow-x-hidden flex flex-col">
        <GrainOverlay />
        <MouseProvider>
          <ScrollProvider>
            <Navigation />
            {children}
            <Footer />
            <AmbientAudio />
          </ScrollProvider>
        </MouseProvider>
      </body>
    </html>
  );
}
