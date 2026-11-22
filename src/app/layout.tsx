import type { Metadata } from "next";
import { Inter, Dancing_Script } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const dancingScript = Dancing_Script({ subsets: ["latin"], variable: '--font-dancing-script' });

export const metadata: Metadata = {
  title: "Alturia | Fundación Nacional por el Turismo Social",
  description: "Viajar bien, sin complicaciones. Turismo social accesible para trabajadores y estudiantes en Venezuela.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} ${dancingScript.variable} font-sans`}>{children}</body>
    </html>
  );
}
