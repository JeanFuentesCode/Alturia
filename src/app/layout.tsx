import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Onyx Studio | Creative Digital Agency",
  description: "Diseñamos el futuro pixel a pixel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}