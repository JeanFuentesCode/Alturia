import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Hexagon, Layers, Code, Sparkles, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/app/lib/placeholder-images.json';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#030304] text-white">
      {/* Navegación Limpia y Profesional */}
      <nav className="sticky top-0 w-full z-50 bg-[#030304]/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 font-semibold tracking-wider text-sm uppercase">
            {/* Isotipo inspirado en tu cristal geométrico cian */}
            <div className="relative w-7 h-7 flex items-center justify-center">
              <Hexagon className="w-7 h-7 text-primary fill-primary/10 absolute animate-pulse" />
              <div className="w-2 h-2 bg-primary rounded-full" />
            </div>
            <span>Onyx <span className="text-primary">Design</span></span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest text-white/70">
            <Link href="#servicios" className="hover:text-primary transition-colors">Servicios</Link>
            <Link href="#proyectos" className="hover:text-primary transition-colors">Proyectos</Link>
            <Link href="#contacto" className="hover:text-primary transition-colors">Contacto</Link>
          </div>

          <div>
            <Button asChild variant="outline" className="border-primary/30 text-white hover:bg-primary hover:text-black rounded-none text-xs uppercase tracking-widest font-medium transition-all duration-200">
              <Link href="#contacto">Escribir al estudio</Link>
            </Button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section Simplificado y de Alto Impacto */}
        <section className="relative pt-24 pb-20 lg:pt-36 lg:pb-32 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 border border-primary/20 px-3 py-1 text-[10px] tracking-widest uppercase text-primary bg-primary/5 rounded-sm">
                <Sparkles className="w-3 h-3" /> Estudio de Diseño y Desarrollo Web Premium
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-gradient-cyan">
                Diseño digital de alta precisión para marcas exigentes.
              </h1>
              <p className="text-base sm:text-lg text-white/60 max-w-2xl font-light leading-relaxed">
                Fusionamos interfaces limpias y estéticas con código sólido en Next.js. Creamos herramientas digitales a medida que potencian la identidad de tu negocio, sin adornos innecesarios.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <Button asChild className="bg-primary text-black hover:bg-primary/90 font-medium text-xs uppercase tracking-widest rounded-none px-6 py-6 group">
                  <Link href="#proyectos">
                    Ver trabajos <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="border-white/10 hover:bg-white/5 font-medium text-xs uppercase tracking-widest rounded-none px-6 py-6">
                  <Link href="#servicios">Nuestros servicios</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Sección de Servicios - Estricta y Centrada */}
        <section id="servicios" className="py-24 border-t border-white/5 bg-[#060608]">
          <div className="container mx-auto px-6">
            <div className="max-w-xl mb-16">
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">// CAPACIDADES</p>
              <h2 className="text-3xl font-bold tracking-tight">Especialización técnica y visual</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 border border-white/5 bg-[#09090c] space-y-4 hover:border-primary/20 transition-colors duration-300">
                <div className="w-10 h-10 flex items-center justify-center border border-primary/20 bg-primary/5 text-primary">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight">Diseño de Interfaces (UI/UX)</h3>
                <p className="text-sm text-white/50 font-light leading-relaxed">
                  Sistemas visuales limpios, consistentes y adaptados a la identidad de tu marca. Diseño lógico enfocado en la usabilidad y la retención.
                </p>
              </div>

              <div className="p-8 border border-white/5 bg-[#09090c] space-y-4 hover:border-primary/20 transition-colors duration-300">
                <div className="w-10 h-10 flex items-center justify-center border border-primary/20 bg-primary/5 text-primary">
                  <Code className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight">Desarrollo con Next.js</h3>
                <p className="text-sm text-white/50 font-light leading-relaxed">
                  Estructuras web rápidas, optimizadas para SEO y preparadas para escalar. Código limpio, semántico y mantenible a largo plazo.
                </p>
              </div>

              <div className="p-8 border border-white/5 bg-[#09090c] space-y-4 hover:border-primary/20 transition-colors duration-300">
                <div className="w-10 h-10 flex items-center justify-center border border-primary/20 bg-primary/5 text-primary">
                  <Hexagon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight">Identidad Corporativa</h3>
                <p className="text-sm text-white/50 font-light leading-relaxed">
                  Dirección de arte completa basada en conceptos sólidos. Logotipos, tipografías y paletas de color con alta personalidad de marca.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portafolio Limpio y Equilibrado */}
        <section id="proyectos" className="py-24 bg-[#030304]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">// PORTAFOLIO</p>
                <h2 className="text-3xl font-bold tracking-tight">Trabajos destacados</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="group space-y-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/5 bg-[#09090c] cyan-glow">
                  <Image 
                    src={placeholderImages.project1.url}
                    alt="Plataforma de comercio premium"
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.01] transition-all duration-500 grayscale group-hover:grayscale-0"
                    data-ai-hint="minimalist design"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">Lumina Store Experience</h3>
                    <p className="text-xs text-white/40 tracking-wider mt-1">E-Commerce Headless • Diseño y Código</p>
                  </div>
                </div>
              </div>

              <div className="group space-y-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/5 bg-[#09090c] cyan-glow">
                  <Image 
                    src={placeholderImages.project2.url}
                    alt="Cuadro de mando analítico"
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.01] transition-all duration-500 grayscale group-hover:grayscale-0"
                    data-ai-hint="abstract branding"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">Onyx Analytics</h3>
                    <p className="text-xs text-white/40 tracking-wider mt-1">Plataforma Financiera • Interfaz de Usuario</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección de Contacto Directa y Seria */}
        <section id="contacto" className="py-24 border-t border-white/5 bg-[#060608]">
          <div className="container mx-auto px-6 max-w-4xl text-center space-y-6">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Hablemos de tu proyecto</h2>
            <p className="text-white/60 max-w-md mx-auto text-sm font-light">
              Si buscas un diseño meticuloso, sin adornos innecesarios y un desarrollo técnico impecable, escríbenos directamente.
            </p>
            <div className="pt-4">
              <a href="mailto:hola@onyx.design" className="inline-flex items-center gap-2 text-primary font-mono text-lg hover:underline underline-offset-4 tracking-tight">
                hola@onyx.design <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Minimalista de Verdad */}
      <footer className="py-12 border-t border-white/5 bg-[#030304] text-xs text-white/40">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-medium text-white/80">
            <span>© 2026 Onyx Design. Todos los derechos reservados.</span>
          </div>
          <div className="flex gap-6 font-mono text-[11px]">
            <Link href="#servicios" className="hover:text-white transition-colors">Servicios</Link>
            <Link href="#proyectos" className="hover:text-white transition-colors">Proyectos</Link>
            <Link href="mailto:hola@onyx.design" className="hover:text-white transition-colors">Contacto</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
