import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Shield, Compass, Zap, Layers, Globe, Radio } from 'lucide-react';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/app/lib/placeholder-images.json';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070709] text-white">
      {/* Ticker Superior / Estado */}
      <div className="w-full border-b border-white/5 py-3 px-6 flex justify-between items-center text-[11px] tracking-[0.2em] uppercase text-muted-foreground bg-[#0a0a0d]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          <span>Disponible para proyectos globales • Q1/Q2 2026</span>
        </div>
        <div className="hidden sm:block">Madrid • Tokio • Nueva York</div>
      </div>

      {/* Navegación de Alta Costura */}
      <nav className="sticky top-0 w-full z-50 bg-[#070709]/80 backdrop-blur-xl border-b border-white/5">
        <div className="container mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl tracking-[-0.05em] uppercase">
            Onyx<span className="text-white/40 font-light">Studio</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-12 text-xs font-semibold uppercase tracking-[0.15em] text-white/70">
            <Link href="#studio" className="hover:text-white transition-colors">El Estudio</Link>
            <Link href="#services" className="hover:text-white transition-colors">Expertise</Link>
            <Link href="#work" className="hover:text-white transition-colors">Proyectos</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contacto</Link>
          </div>

          <div>
            <Button variant="outline" className="border-white/10 hover:bg-white hover:text-black uppercase text-xs tracking-widest font-semibold px-6 py-5 rounded-none transition-all duration-300">
              Iniciar Brief
            </Button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Monumental */}
        <section className="relative pt-24 pb-20 lg:pt-36 lg:pb-36 overflow-hidden border-b border-white/5">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-8 space-y-8">
                <div className="inline-flex items-center gap-2 border border-white/10 px-3 py-1 text-[10px] tracking-widest uppercase text-white/60 bg-white/5">
                  <Radio className="w-3 h-3 animate-pulse text-white" /> Agencia Boutique de Vanguardia
                </div>
                <h1 className="text-5xl sm:text-7xl lg:text-[8.5rem] font-bold tracking-[-0.04em] leading-[0.9] text-gradient">
                  CREAMOS EL <br />FUTURO DIGITAL.
                </h1>
                <p className="text-lg sm:text-xl text-white/50 max-w-xl font-light leading-relaxed">
                  Diseñamos y desarrollamos plataformas de alto rendimiento estético y tecnológico para marcas que se niegan a ser ordinarias.
                </p>
                <div className="pt-4 flex flex-wrap gap-4">
                  <Button className="bg-white text-black hover:bg-white/90 rounded-none px-8 py-6 text-xs uppercase tracking-widest font-bold group">
                    Explorar Obras <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button variant="outline" className="border-white/10 hover:bg-white/5 rounded-none px-8 py-6 text-xs uppercase tracking-widest font-bold">
                    Manifiesto
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-4 lg:text-right hidden lg:block text-xs text-white/40 space-y-6 pt-6">
                <div>
                  <p className="font-bold text-white uppercase tracking-wider mb-1">01 / ENFOQUE</p>
                  <p className="font-light">Diseño radical enfocado en conversión de lujo.</p>
                </div>
                <div className="w-12 h-[1px] bg-white/10 ml-auto" />
                <div>
                  <p className="font-bold text-white uppercase tracking-wider mb-1">02 / CORE</p>
                  <p className="font-light">Next.js, Arquitecturas headless y WebGL.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Image Showcase */}
        <section className="w-full bg-[#0a0a0d] py-12 border-b border-white/5">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="relative aspect-[21/9] w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border border-white/10 group">
              <Image 
                src={placeholderImages.hero.url}
                alt={placeholderImages.hero.alt}
                fill
                className="object-cover scale-100 group-hover:scale-105 transition-transform duration-1000"
                data-ai-hint={placeholderImages.hero["data-ai-hint"]}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 text-xs tracking-widest text-white/60 uppercase">
                Onyx Creative Lab HQ © 2026
              </div>
            </div>
          </div>
        </section>

        {/* Sección Frase Destacada */}
        <section id="studio" className="py-24 lg:py-36 border-b border-white/5 bg-[#070709]">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-5xl">
              <span className="text-xs uppercase tracking-[0.2em] text-white/40 block mb-6">// EL MANIFIESTO</span>
              <p className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-tight text-white/90">
                Rechazamos los templates genéricos. Creemos que cada marca premium merece una <span className="text-white font-medium underline underline-offset-8 decoration-white/20">arquitectura digital a medida</span>, veloz como el rayo y visualmente inolvidable.
              </p>
            </div>
          </div>
        </section>

        {/* Expertise / Servicios Avanzados */}
        <section id="services" className="py-24 lg:py-36 border-b border-white/5 bg-[#0a0a0d]">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-white/40 block mb-3">02 / CAPABILIDADES</span>
                <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter">EXPERTISSE TÉCNICO.</h2>
              </div>
              <p className="text-white/40 max-w-sm font-light text-sm">
                Fusionamos arte clásico con ingeniería moderna para crear plataformas web hiper-optimizadas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/5 divide-y md:divide-y-0 lg:divide-x divide-white/5">
              <div className="p-8 space-y-6 hover:bg-white/[0.02] transition-colors group">
                <div className="text-white/30 text-xs font-mono">01 //</div>
                <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-white/5">
                  <Layers className="w-5 h-5 text-white/80" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight">Dirección de Arte & UI</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed">
                  Diseño minimalista ultra sofisticado, retículas suizas perfectas y sistemas visuales robustos.
                </p>
              </div>

              <div className="p-8 space-y-6 hover:bg-white/[0.02] transition-colors group">
                <div className="text-white/30 text-xs font-mono">02 //</div>
                <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-white/5">
                  <Zap className="w-5 h-5 text-white/80" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight">Desarrollo Next.js 15</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed">
                  Código ultralimpio en TypeScript, Server Actions nativos y carga inmediata garantizada.
                </p>
              </div>

              <div className="p-8 space-y-6 hover:bg-white/[0.02] transition-colors group">
                <div className="text-white/30 text-xs font-mono">03 //</div>
                <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-white/5">
                  <Globe className="w-5 h-5 text-white/80" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight">E-Commerce Headless</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed">
                  Experiencias transaccionales a medida conectadas mediante APIs rápidas, seguras y escalables.
                </p>
              </div>

              <div className="p-8 space-y-6 hover:bg-white/[0.02] transition-colors group">
                <div className="text-white/30 text-xs font-mono">04 //</div>
                <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-white/5">
                  <Compass className="w-5 h-5 text-white/80" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight">Estrategia Web SEO</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed">
                  Posicionamiento de marca orgánico mediante optimización extrema de Core Web Vitals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portafolio Asimétrico Editorial */}
        <section id="work" className="py-24 lg:py-36 bg-[#070709]">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 border-b border-white/5 pb-8">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-white/40 block mb-2">03 / PORTAFOLIO</span>
                <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter">OBRAS SELECCIONADAS</h2>
              </div>
              <Link href="#" className="text-xs tracking-widest font-semibold uppercase hover:text-white/60 transition-colors flex items-center gap-1">
                Ver archivo completo <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-32">
              {/* Proyecto 1: Ancho Completo / Gran Impacto */}
              <div className="group cursor-pointer space-y-6">
                <div className="relative aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden border border-white/5 bg-[#0a0a0d]">
                  <Image 
                    src={placeholderImages.project1.url}
                    alt={placeholderImages.project1.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-102 filter brightness-90 group-hover:brightness-100"
                    data-ai-hint={placeholderImages.project1["data-ai-hint"]}
                  />
                  <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 text-[10px] tracking-widest uppercase">
                    Caso de Estudio 01
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div>
                    <h3 className="text-3xl font-bold tracking-tight group-hover:underline decoration-white/30">Lumina Store Architecture</h3>
                    <p className="text-xs text-white/40 tracking-wider uppercase mt-2">UX/UI • Next.js Headless • 2025</p>
                  </div>
                  <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Grid de 2 Columnas Asimétricas */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                <div className="lg:col-span-7 group cursor-pointer space-y-6">
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/5 bg-[#0a0a0d]">
                    <Image 
                      src={placeholderImages.project2.url}
                      alt={placeholderImages.project2.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-102 filter brightness-90 group-hover:brightness-100"
                      data-ai-hint={placeholderImages.project2["data-ai-hint"]}
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight group-hover:underline">Onyx Dashboard Intelligence</h3>
                      <p className="text-xs text-white/40 tracking-wider uppercase mt-1">Plataforma Fintech • Finanzas Premium</p>
                    </div>
                    <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 group cursor-pointer space-y-6 lg:mt-24">
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/5 bg-[#0a0a0d]">
                    <Image 
                      src={placeholderImages.project3.url}
                      alt={placeholderImages.project3.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-102 filter brightness-90 group-hover:brightness-100"
                      data-ai-hint={placeholderImages.project3["data-ai-hint"]}
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight group-hover:underline">Vanguard Identity Lab</h3>
                      <p className="text-xs text-white/40 tracking-wider uppercase mt-1">Branding Estratégico • Identidad Visual</p>
                    </div>
                    <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Inmersivo y Monumental */}
        <section className="py-32 lg:py-48 bg-[#0a0a0d] border-t border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient from-white/[0.02] to-transparent opacity-60 pointer-events-none" />
          <div className="container mx-auto px-6 lg:px-12 text-center relative z-10 space-y-8">
            <span className="text-xs uppercase tracking-[0.3em] text-white/40 block">// INICIAR ALIANZA</span>
            <h2 className="text-4xl sm:text-7xl lg:text-8xl font-bold tracking-tighter max-w-5xl mx-auto leading-none">
              ¿Creamos algo legendario juntos?
            </h2>
            <p className="text-white/40 max-w-md mx-auto text-sm font-light">
              Estamos agendando proyectos selectos para el segundo trimestre del año. Hablemos de tu idea.
            </p>
            <div className="pt-4">
              <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-none px-12 py-8 text-sm uppercase tracking-widest font-bold">
                Agendar Consulta Directa
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Pie de Página Minimalista y Corporativo */}
      <footer id="contact" className="py-16 border-t border-white/5 bg-[#070709] text-xs text-white/50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-5 space-y-6">
              <h3 className="text-white font-bold tracking-wider text-base uppercase">ONYX STUDIO</h3>
              <p className="max-w-xs font-light leading-relaxed">
                Transformando ambiciones estéticas complejas en interfaces interactivas brutales y de altísimo rendimiento.
              </p>
            </div>
            
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-white font-semibold uppercase tracking-wider">Enlaces</h4>
              <ul className="space-y-2 font-light">
                <li><Link href="#studio" className="hover:text-white transition-colors">El Estudio</Link></li>
                <li><Link href="#services" className="hover:text-white transition-colors">Expertise</Link></li>
                <li><Link href="#work" className="hover:text-white transition-colors">Obras Seleccionadas</Link></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <h4 className="text-white font-semibold uppercase tracking-wider">Contacto Ejecutivo</h4>
              <ul className="space-y-2 font-light">
                <li className="text-white font-mono">partner@onyx.studio</li>
                <li>Oficina Central: Madrid, España</li>
                <li className="text-white/30 text-[10px]">Solo con cita previa o invitación comercial.</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-white/30 text-[11px]">
            <p>© 2026 Onyx Studio Corporate. Todos los derechos reservados bajo el código internacional.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition-colors">Privacidad Legada</Link>
              <Link href="#" className="hover:text-white transition-colors">Términos Operativos</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}