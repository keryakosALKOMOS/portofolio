import type { Metadata } from "next";
import { Cairo, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import { LanguageProvider } from "@/i18n/LanguageContext";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Keryakos Alkis Felopater | Fullstack, Flutter & DevOps Engineer",
  description:
    "Interactive portfolio of Keryakos Alkis Felopater — Fullstack Web Developer, Flutter Mobile Engineer, and Cloud/DevOps Architect.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cairo.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased bg-[#F6F4EE] text-[#0B0F19] selection:bg-[#C8FF3D] selection:text-[#0B0F19]`}
      >
        <LenisProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
