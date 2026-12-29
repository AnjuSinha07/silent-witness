
import type { Metadata } from "next";
import CampusFlow from "@/components/ui/CampusFlow";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MoreEffects from "@/components/ui/MoreEffects";
import LightingEffect from "@/components/ui/LightingEffect";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Silent Witness | Campus Safety",
  description:
    "A privacy-first campus safety platform helping the NSUT community understand and report safety concerns.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative isolate min-h-full flex flex-col">
        <LightingEffect />
        <div className="relative z-10 flex min-h-full flex-col">
          {children}
        </div>
        <MoreEffects />
        <CampusFlow />
      </body>
    </html>
  );
}
