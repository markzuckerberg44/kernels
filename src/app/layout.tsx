import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kernels — La comunidad de builders",
  description:
    "Kernels es la comunidad donde los builders encuentran co-founders, lanzan proyectos y conectan con gente que ejecuta.",
  keywords: [
    "community",
    "programmers",
    "builders",
    "discord",
    "developers",
    "projects",
    "co-founders",
  ],
  openGraph: {
    title: "Kernels — La comunidad de builders",
    description:
      "Menos BlaBlaBla. Más ejecución. Encuentra co-founders, lanza proyectos y conecta con builders.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
