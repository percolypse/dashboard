import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Percolypse — Autonomous Execution Engine",
  description:
    "Percolypse turns live on-chain state into signal-triggered execution, continuously and without human intervention.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Percolypse — Autonomous Execution Engine",
    description: "State → Signal → Action. The loop never breaks.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-[#07080c] text-white">{children}</body>
    </html>
  );
}
