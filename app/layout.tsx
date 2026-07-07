import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import RouteTransition from "@/components/RouteTransition";

export const metadata: Metadata = {
  title: "OkeTech — Élevons les développeurs africains au sommet",
  description: "OkeTech connecte les développeurs africains aux investisseurs et aux entreprises.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-[#F8FAFC]">
        <RouteTransition />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
