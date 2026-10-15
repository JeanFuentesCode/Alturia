import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Onyx Studio | Diseño y Desarrollo Digital",
  description: "Diseñamos el futuro digital de tu empresa con ingeniería de software a medida.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
