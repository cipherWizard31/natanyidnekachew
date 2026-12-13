import type { Metadata } from "next";
import { Outfit, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Natan Yidnekachew",
  description:
    "Full Stack Developer & Back End Specialist with expertise in distributed systems, high-throughput microservices, and resilient server architectures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="bg-[var(--surface)] leading-relaxed text-[var(--on-surface)] selection:bg-[var(--secondary-container)] selection:text-[var(--on-secondary-container)] antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
