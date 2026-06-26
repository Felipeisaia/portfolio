import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Felipe Isaia | Desenvolvedor Full Stack",
  description: "Portfólio de Felipe Isaia — Desenvolvedor Full Stack especializado em React, Vue e Node.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
