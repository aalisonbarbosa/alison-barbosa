import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alison Barbosa | Desenvolvedor Full Stack",
  description:
    "Portfólio de Alison Barbosa, desenvolvedor full stack especializado em Next.js, React e TypeScript. Foco em desempenho, arquitetura limpa e entrega consistente.",
  keywords: [
    "desenvolvedor web",
    "desenvolvedor full stack",
    "next.js",
    "react",
    "typescript",
    "freelancer",
    "freelancer desenvolvimento web",
    "desenvolvedor freelance",
    "programador front-end",
    "programador back-end",
    "desenvolvimento de aplicações web",
    "desenvolvimento de sites",
    "sistemas web",
    "contratar desenvolvedor",
    "desenvolvimento web profissional",
  ],
  authors: [{ name: "Alison Barbosa" }],
  creator: "Alison Barbosa",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Alison Barbosa | Desenvolvedor Full Stack",
    description:
      "Desenvolvimento web moderno, escalável e objetivo. Especialista em Next.js, React e TypeScript.",
    url: "https://seu-dominio.com",
    siteName: "Alison Barbosa",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
