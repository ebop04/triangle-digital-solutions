import type { Metadata } from "next";
import {
  Noto_Sans_Ethiopic,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { Global3DBackground } from "@/components/layout/Global3DBackground";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocaleTransition } from "@/components/motion/LocaleTransition";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const notoSansEthiopic = Noto_Sans_Ethiopic({
  variable: "--font-ethiopic",
  subsets: ["ethiopic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  // Only fetch the Ethiopic face when Amharic text is actually rendered.
  // English pages fall back to the already-loaded Latin fonts.
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Triangle Digital Solutions | Digital Solutions Business Group",
    template: "%s | Triangle Digital Solutions",
  },
  description:
    "We turn business challenges into digital opportunities. Triangle Digital Solutions combines technology, creativity, and strategy to help Ethiopian and international businesses grow.",
  keywords: [
    "Triangle Digital Solutions",
    "Digital Solutions Ethiopia",
    "Digital Marketing and Branding",
    "Software and Web Solutions",
    "Social Media Management",
    "Business Automation",
    "Mobile Application Development",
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
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${notoSansEthiopic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-dark text-brand-white">
        <Global3DBackground />
        <div className="relative z-10 flex min-h-full flex-1 flex-col">
          <LanguageProvider>
            <div className="flex min-h-screen flex-col text-brand-white">
              <Header />
              <LocaleTransition>
                <main className="flex-1">{children}</main>
              </LocaleTransition>
              <Footer />
            </div>
          </LanguageProvider>
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}
