import type { Metadata, Viewport } from "next";
import { Inter, Dancing_Script } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const dancingScript = Dancing_Script({ subsets: ["latin"], variable: '--font-dancing-script' });

export const viewport: Viewport = {
  themeColor: "#06379E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Alturia | Turismo en Potencia",
    template: "%s | Alturia"
  },
  description: "Fundación Nacional por el Turismo Social. Garantizamos el derecho al descanso, la recreación y el turismo accesible para trabajadores públicos y estudiantes en Venezuela. ¡Viajar bien, sin complicaciones!",
  keywords: ["Turismo Social", "Venezuela", "Alturia", "Vacaciones", "Trabajadores Públicos", "Estudiantes", "UNETI", "Recreación", "Descanso"],
  authors: [{ name: "Alturia Team" }],
  creator: "Alturia",
  publisher: "Alturia",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://alturia.com.ve'), // Ajustar a la URL real cuando esté desplegado
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Alturia | Turismo en Potencia",
    description: "Descubre el turismo social en Venezuela. Experiencias únicas y accesibles para trabajadores y estudiantes.",
    url: 'https://alturia.com.ve',
    siteName: 'Alturia',
    images: [
      {
        url: '/og-image.png', // Ruta sugerida para la imagen de previsualización
        width: 1200,
        height: 630,
        alt: 'Alturia - Turismo en Potencia',
      },
    ],
    locale: 'es_VE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alturia | Turismo en Potencia',
    description: 'Viajar bien, sin complicaciones. Turismo social accesible en toda Venezuela.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} ${dancingScript.variable} font-sans antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
