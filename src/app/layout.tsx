import type { Metadata } from "next";
import { Geist, Geist_Mono, Satisfy } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Initialisation de la police Satisfy
const satisfy = Satisfy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-satisfy",
});

export const metadata: Metadata = {
  title: "SafeTag",
  description: "Solution de prévention et santé",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      {/* Nous injectons ici les variables de toutes vos polices */}
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${satisfy.variable} antialiased min-h-screen flex flex-col bg-brand-light`}
      >
        <Header />
        <Navbar />
        <div className="flex-grow">{children}</div>
      </body>
    </html>
  );
}
