import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Layers, Code, Hexagon, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/app/lib/placeholder-images.json';
import logoImg from '@/assets/logo.webp';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#030304] text-white">
      {/* Navegación */}
      <nav className="sticky top-0 w-full z-50 bg-[#030304]/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 py-2 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <div className="relative w-32 h-20 flex items-center justify-start overflow-hidden">
              <Image 
                src={logoImg} 
                alt="Onyx Design Logo" 
                width={128} 
                height={128} 
                className="object-contain"
                priority
              />
            </div>
          </Link>
          
          <div className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.2em] text-white/70">
            <Link href="#servicios" className="hover:text-primary transition-colors">Servicios</Link>
            <Link href="#proyectos" className="hover:text-primary transition-colors">Proyectos</Link>
            <Link href="#contacto" className="hover:text-primary transition-colors">Contacto</Link>
          </div>

          <div className="flex items-center">
            <Button asChild variant="outline" className="border-primary/30 text-white hover:bg-primary hover:text-black rounded-none text-[10px] uppercase tracking-widest font-bold transition-all duration-300 px-6">
              <Link href="#contacto">Escribir al estudio</Link>
            </Button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-20 lg:pt-36 lg:pb-32 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 border border-primary/20 px-3 py-1 text-[10px] tracking-widest uppercase text-primary bg-primary/5 rounded-sm">
                Estudio de Diseño y Desarrollo Web Premium
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-gradient-cyan">
                Diseño digital de alta precisión.
              </h1>
              <p className="text-base sm:text-xl text-white/60 max-w-2xl font-light leading-relaxed">
                Fusionamos interfaces limpias y estéticas con código sólido en Next.js. Creamos herramientas digitales a medida que potencian la identidad de tu negocio.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <Button asChild className="bg-primary text-black hover:bg-primary/90 font-bold text-xs uppercase tracking-widest rounded-none px-8 py-7 group">
                  <Link href="#proyectos">
                    Ver trabajos <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="border-white/10 hover:bg-white/5 font-bold text-xs uppercase tracking-widest rounded-none px-8 py-7">
                  <Link href="#servicios">Nuestros servicios</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Sección de Servicios */}
        <section id="servicios" className="py-24 border-t border-white/5 bg-[#060608]">
          <div className="container mx-auto px-6">
            <div className="max-w-xl mb-16">
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">// CAPACIDADES</p>
              <h2 className="text-3xl font-bold tracking-tight">Especialización técnica y visual</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-10 border border-white/5 bg-[#09090c] space-y-4 hover:border-primary/20 transition-all duration-500 group">
                <div className="w-12 h-12 flex items-center justify-center border border-primary/20 bg-primary/5 text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-500">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight">Diseño de Interfaces (UI/UX)</h3>
                <p className="text-sm text-white/50 font-light leading-relaxed">
                  Sistemas visuales limpios, consistentes y adaptados a la identidad de tu marca. Diseño lógico enfocado en la usabilidad.
                </p>
              </div>

              <div className="p-10 border border-white/5 bg-[#09090c] space-y-4 hover:border-primary/20 transition-all duration-500 group">
                <div className="w-12 h-12 flex items-center justify-center border border-primary/20 bg-primary/5 text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-500">
                  <Code className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight">Desarrollo con Next.js</h3>
                <p className="text-sm text-white/50 font-light leading-relaxed">
                  Estructuras web rápidas, optimizadas para SEO y preparadas para escalar. Código limpio y mantenible.
                </p>
              </div>

              <div className="p-10 border border-white/5 bg-[#09090c] space-y-4 hover:border-primary/20 transition-all duration-500 group">
                <div className="w-12 h-12 flex items-center justify-center border border-primary/20 bg-primary/5 text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-500">
                  <Hexagon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight">Identidad Corporativa</h3>
                <p className="text-sm text-white/50 font-light leading-relaxed">
                  Dirección de arte completa basada en conceptos sólidos. Logotipos y paletas de color con alta personalidad.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portafolio */}
        <section id="proyectos" className="py-24 bg-[#030304]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">// PORTAFOLIO</p>
                <h2 className="text-3xl font-bold tracking-tight text-gradient-cyan">Trabajos destacados</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="group space-y-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/5 bg-[#09090c] cyan-glow">
                  <Image 
                    src={placeholderImages.project1.url}
                    alt="Plataforma de comercio premium"
                    fill
                    className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-700 grayscale group-hover:grayscale-0"
                    data-ai-hint="minimalist design"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors duration-300">Lumina Store Experience</h3>
                    <p className="text-xs text-white/40 tracking-wider mt-1 uppercase">E-Commerce Headless • 2024</p>
                  </div>
                </div>
              </div>

              <div className="group space-y-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/5 bg-[#09090c] cyan-glow">
                  <Image 
                    src={placeholderImages.project2.url}
                    alt="Cuadro de mando analítico"
                    fill
                    className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-700 grayscale group-hover:grayscale-0"
                    data-ai-hint="abstract branding"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors duration-300">Onyx Analytics</h3>
                    <p className="text-xs text-white/40 tracking-wider mt-1 uppercase">Plataforma Financiera • 2023</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección de Contacto */}
        <section id="contacto" className="py-32 border-t border-white/5 bg-[#060608]">
          <div className="container mx-auto px-6 max-w-4xl text-center space-y-8">
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tighter">Hablemos de tu próximo proyecto.</h2>
            <p className="text-white/60 max-w-md mx-auto text-sm font-light">
              Si buscas un diseño meticuloso y un desarrollo técnico impecable, escríbenos directamente.
            </p>
            <div className="pt-4">
              <a href="mailto:hola@onyx.design" className="inline-flex items-center gap-3 text-primary font-mono text-2xl hover:text-white transition-colors duration-300 tracking-tighter">
                hola@onyx.design <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-16 border-t border-white/5 bg-[#030304] text-xs text-white/40">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center sm:items-start gap-2">
             <div className="w-32 opacity-50 grayscale brightness-200">
                <Image src={logoImg} alt="Onyx Design" width={128} height={128} className="object-contain" />
             </div>
            <span className="mt-4">© 2026 Onyx Design. Todos los derechos reservados.</span>
          </div>
          <div className="flex gap-10 font-mono text-[10px] uppercase tracking-widest">
            <Link href="#servicios" className="hover:text-white transition-colors">Servicios</Link>
            <Link href="#proyectos" className="hover:text-white transition-colors">Proyectos</Link>
            <Link href="mailto:hola@onyx.design" className="hover:text-white transition-colors">Contacto</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
