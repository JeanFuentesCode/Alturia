
import Image from 'next/image';
import Link from 'next/link';
import { LayoutGrid, Palette, Terminal, ArrowRight, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/app/lib/placeholder-images.json';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tighter">
            ONYX<span className="text-muted-foreground">STUDIO</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="#services" className="hover:text-muted-foreground transition-colors">Servicios</Link>
            <Link href="#work" className="hover:text-muted-foreground transition-colors">Proyectos</Link>
            <Link href="#contact" className="hover:text-muted-foreground transition-colors">Contacto</Link>
            <Button size="sm" variant="default">Empecemos</Button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="pt-40 pb-20 md:pt-60 md:pb-40">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl">
              <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
                Diseñamos el futuro <br /> 
                <span className="text-muted-foreground italic">pixel a pixel.</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-12">
                Onyx Studio es una agencia creativa especializada en experiencias digitales que combinan estética minimalista con tecnología de vanguardia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full px-8">
                  Ver Proyectos <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8">
                  Nuestros Servicios
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Image Section */}
        <section className="container mx-auto px-6 mb-32">
          <div className="relative aspect-[21/9] rounded-2xl overflow-hidden border border-border">
            <Image 
              src={placeholderImages.hero.url}
              alt={placeholderImages.hero.alt}
              fill
              className="object-cover"
              data-ai-hint={placeholderImages.hero["data-ai-hint"]}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-secondary/30">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground mb-6">
                  <Palette className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold">Branding & Diseño</h3>
                <p className="text-muted-foreground">Creamos identidades visuales únicas que capturan la esencia de tu marca y conectan con tu audiencia.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground mb-6">
                  <Terminal className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold">Desarrollo Web</h3>
                <p className="text-muted-foreground">Aplicaciones modernas construidas con Next.js y React, optimizadas para rendimiento y SEO.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground mb-6">
                  <LayoutGrid className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold">UX / UI Strategy</h3>
                <p className="text-muted-foreground">Interfaces intuitivas diseñadas bajo principios de usabilidad para mejorar la conversión y retención.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Work / Portfolio Section */}
        <section id="work" className="py-32">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Proyectos <br />Seleccionados</h2>
              <Link href="#" className="text-sm font-semibold underline underline-offset-4 hover:text-muted-foreground transition-colors">Explorar Galería Completa</Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group cursor-pointer">
                <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-border">
                  <Image 
                    src={placeholderImages.project1.url}
                    alt={placeholderImages.project1.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint={placeholderImages.project1["data-ai-hint"]}
                  />
                </div>
                <p className="text-sm text-muted-foreground mb-1">E-Commerce • 2024</p>
                <h4 className="text-2xl font-semibold">Lumina Store Experience</h4>
              </div>
              
              <div className="group cursor-pointer md:mt-24">
                <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-border">
                  <Image 
                    src={placeholderImages.project2.url}
                    alt={placeholderImages.project2.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint={placeholderImages.project2["data-ai-hint"]}
                  />
                </div>
                <p className="text-sm text-muted-foreground mb-1">Fintech • 2023</p>
                <h4 className="text-2xl font-semibold">Onyx Dashboard 2.0</h4>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 border-t border-border">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-5xl md:text-7xl font-bold mb-12 tracking-tighter">¿Listo para crear algo increíble?</h2>
            <Button size="lg" variant="default" className="rounded-full px-12 py-8 text-xl">
              Hablemos ahora
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <h3 className="text-3xl font-bold tracking-tighter mb-8">ONYX STUDIO</h3>
              <p className="text-primary-foreground/60 max-w-sm mb-8 text-lg">
                Transformando visiones complejas en realidades digitales simples y poderosas.
              </p>
              <div className="flex gap-4">
                <Link href="#" className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground hover:text-primary transition-colors">
                  <Github className="w-5 h-5" />
                </Link>
                <Link href="#" className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground hover:text-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </Link>
                <Link href="#" className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground hover:text-primary transition-colors">
                  <Linkedin className="w-5 h-5" />
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Explorar</h4>
              <ul className="space-y-4 text-primary-foreground/60">
                <li><Link href="#services" className="hover:text-primary-foreground transition-colors">Servicios</Link></li>
                <li><Link href="#work" className="hover:text-primary-foreground transition-colors">Proyectos</Link></li>
                <li><Link href="#" className="hover:text-primary-foreground transition-colors">Sobre Nosotros</Link></li>
                <li><Link href="#" className="hover:text-primary-foreground transition-colors">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Contacto</h4>
              <ul className="space-y-4 text-primary-foreground/60">
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4" />
                  hello@onyx.studio
                </li>
                <li>Madrid, España</li>
                <li>Calle Mayor 1, 28013</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/40">
            <p>© 2024 Onyx Studio Creative Agency. Todos los derechos reservados.</p>
            <div className="flex gap-8">
              <Link href="#" className="hover:text-primary-foreground transition-colors">Privacidad</Link>
              <Link href="#" className="hover:text-primary-foreground transition-colors">Términos</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
