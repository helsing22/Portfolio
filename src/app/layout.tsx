import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hels · @helsing22 — Portfolio · Indie Game Dev",
  description:
    "Portfolio de Hels (helsing22): indie game dev desde Cuba. Godot & GDScript, JavaScript web tools. Proyecto principal: When, survival horror 2D.",
  keywords: [
    "Hels",
    "helsing22",
    "portfolio",
    "indie game dev",
    "Godot",
    "GDScript",
    "JavaScript",
    "survival horror",
    "When",
  ],
  authors: [{ name: "Hels", url: "https://github.com/helsing22" }],
  openGraph: {
    title: "Hels · @helsing22 — Portfolio",
    description:
      "Indie game dev desde Cuba · Godot & GDScript · JavaScript web tools",
    url: "https://github.com/helsing22",
    siteName: "Portfolio de Hels",
    type: "profile",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
