import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/app/lib/placeholder-images.json';
import logoImg from '@/assets/logo.webp';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navegación Estilo Recode */}
      <nav className="w-full z-50">
        <div className="container mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href="/" className="flex items-center">
              <Image 
                src={logoImg} 
                alt="Onyx Design Logo" 
                width={120} 
                height={120} 
                className="object-contain"
                priority
              />
            </Link>
            
            <div className="hidden lg:flex items-center gap-8 text-[15px] text-white/70">
              <Link href="/" className="text-white font-medium">Inicio</Link>
              <Link href="#servicios" className="hover:text-white transition-colors">Servicios</Link>
              <Link href="#proyectos" className="hover:text-white transition-colors">Portafolio</Link>
              <Link href="#blog" className="hover:text-white transition-colors">Blog</Link>
              <Link href="#contacto" className="hover:text-white transition-colors">Contacto</Link>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link href="#login" className="hidden sm:block text-[15px] font-medium hover:text-primary transition-colors">
              Registrarse
            </Link>
            <Button asChild className="green-gradient-button text-black font-bold rounded-full px-8 py-6 text-[15px] border-none">
              <Link href="#login">Entrar</Link>
            </Button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Contenido Izquierda */}
              <div className="flex-1 space-y-8 text-center lg:text-left">
                <h1 className="text-5xl sm:text-6xl lg:text-[80px] font-bold leading-[1.1] tracking-tight">
                  Transforma tu visión en una <br />
                  <span className="text-primary italic">Realidad Digital</span> en tiempo récord.
                </h1>
                <p className="text-lg lg:text-xl text-white/60 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                  Diseñamos y desarrollamos soluciones web de alto impacto con una estética impecable y código de grado profesional para potenciar tu marca.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white/5 rounded-full px-8 py-7 text-lg group flex items-center gap-2">
                    <Link href="#proyectos" className="flex items-center">
                      Explorar Proyectos
                      <div className="ml-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-black group-hover:scale-110 transition-transform">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </Link>
                  </Button>
                </div>

                {/* Estadísticas */}
                <div className="grid grid-cols-3 gap-8 pt-16 border-t border-white/5 max-w-2xl">
                  <div className="space-y-2">
                    <p className="text-3xl lg:text-4xl font-bold text-primary">20K+</p>
                    <p className="text-xs lg:text-sm text-white/50 uppercase tracking-widest font-medium">Clientes Felices</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-3xl lg:text-4xl font-bold text-primary">97%</p>
                    <p className="text-xs lg:text-sm text-white/50 uppercase tracking-widest font-medium">Tasa de Éxito</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-3xl lg:text-4xl font-bold text-primary">195+</p>
                    <p className="text-xs lg:text-sm text-white/50 uppercase tracking-widest font-medium">Marcas Globales</p>
                  </div>
                </div>
              </div>

              {/* Imagen Derecha (Ilustración Isométrica) */}
              <div className="flex-1 relative w-full aspect-square max-w-[600px]">
                <div className="relative w-full h-full">
                  <Image 
                    src={placeholderImages.hero.url}
                    alt={placeholderImages.hero.alt}
                    fill
                    className="object-contain drop-shadow-[0_0_50px_rgba(163,230,53,0.15)]"
                    priority
                    data-ai-hint="isometric software development"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nota legal / Footer Simple */}
        <section className="pb-12">
          <div className="container mx-auto px-6 text-right">
            <p className="text-[10px] text-white/20 uppercase tracking-[0.3em]">
              Onyx Design Studio — © 2026 Todos los derechos reservados
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
