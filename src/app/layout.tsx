import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/animations/SmoothScroll";
import Spotlight from "@/components/animations/Spotlight";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Gymnology | The Future Operating System for Modern Gyms",
  description:
    "Manage members, trainers, payments, attendance, and growth from one intelligent gym operating system.",
  metadataBase: new URL("https://gymnology.com"),
  openGraph: {
    title: "Gymnology",
    description: "The Future Operating System for Modern Gyms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <SmoothScroll>
          <Spotlight />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
