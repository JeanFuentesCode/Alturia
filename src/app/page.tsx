
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Compass, Globe, Map, HeartHandshake, ChevronRight, ArrowRight } from 'lucide-react';
import images from '@/app/lib/placeholder-images.json';

export default function AlturiaPage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navegación Minimalista */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-light tracking-[0.3em] uppercase">Alturia</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-12">
            <a href="#" className="nav-link active">Inicio</a>
            <a href="#nosotros" className="nav-link">Nosotros</a>
            <a href="#experiencias" className="nav-link">Experiencias</a>
            <a href="#contacto" className="nav-link">Contacto</a>
          </nav>

          <button className="text-xs font-bold tracking-[0.2em] uppercase border border-primary/20 px-6 py-3 hover:bg-primary hover:text-white transition-all duration-500">
            Reservar
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section Editorial */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={images.hero_travel.url}
              alt="Alturia Travel"
              fill
              className="object-cover brightness-[0.85]"
              priority
              quality={100}
              data-ai-hint={images.hero_travel.hint}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background" />
          </div>

          <div className="relative z-10 text-center space-y-8 max-w-4xl px-6">
            <p className="text-white/80 text-xs tracking-[0.5em] uppercase animate-in fade-in slide-in-from-bottom-4 duration-1000">
              Explora el mundo con distinción
            </p>
            <h1 className="text-5xl md:text-8xl font-light text-white tracking-tight leading-none animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
              Viaja sin límites, <br />
              <span className="italic font-serif">disfruta el camino.</span>
            </h1>
            <div className="pt-8 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
              <a href="#nosotros" className="inline-flex items-center gap-4 text-white group">
                <span className="text-sm tracking-[0.2em] uppercase border-b border-white/30 pb-1 group-hover:border-white transition-all">Descubrir Alturia</span>
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </div>
        </section>

        {/* Misión y Visión - Diseño de Revista */}
        <section id="nosotros" className="py-32 px-8 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              
              {/* Misión */}
              <div className="space-y-12 order-2 lg:order-1">
                <div className="space-y-4">
                  <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Nuestra Misión</span>
                  <h2 className="text-4xl md:text-5xl font-light leading-tight text-balance">
                    Hacemos que viajar sea <span className="italic">fácil, cómodo y accesible.</span>
                  </h2>
                </div>
                <p className="text-slate-500 text-lg leading-relaxed font-light">
                  En Alturia organizamos viajes y experiencias para nuestros clientes, cuidando cada detalle para que solo se preocupen por disfrutar al máximo. Nos encargamos de que cada cliente reciba la mejor atención y viva la mejor experiencia posible.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-200">
                  <div className="space-y-2">
                    <HeartHandshake className="text-accent" size={24} />
                    <h4 className="font-bold text-xs uppercase tracking-widest">Atención</h4>
                    <p className="text-slate-400 text-xs">Personalizada y cercana.</p>
                  </div>
                  <div className="space-y-2">
                    <Compass className="text-accent" size={24} />
                    <h4 className="font-bold text-xs uppercase tracking-widest">Detalle</h4>
                    <p className="text-slate-400 text-xs">Excelencia en cada paso.</p>
                  </div>
                </div>
              </div>

              <div className="relative aspect-[4/5] order-1 lg:order-2 overflow-hidden rounded-sm shadow-2xl">
                <Image
                  src={images.mission_img.url}
                  alt="Misión Alturia"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-1000"
                  data-ai-hint={images.mission_img.hint}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mt-40">
              {/* Visión */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
                <Image
                  src={images.vision_img.url}
                  alt="Visión Alturia"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-1000"
                  data-ai-hint={images.vision_img.hint}
                />
              </div>

              <div className="space-y-12">
                <div className="space-y-4">
                  <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Nuestra Visión</span>
                  <h2 className="text-4xl md:text-5xl font-light leading-tight text-balance">
                    Ser referentes turísticos en <span className="italic">Venezuela y el mundo.</span>
                  </h2>
                </div>
                <p className="text-slate-500 text-lg leading-relaxed font-light">
                  Queremos crecer de forma sólida y sostenible, convirtiéndonos en una empresa de referencia reconocida por la calidad de nuestro servicio y por la confianza que nuestros clientes depositan en nosotros. Aspiramos a ampliar destinos y experiencias, manteniendo siempre la cercanía y el compromiso.
                </p>
                <ul className="space-y-4 pt-8 border-t border-slate-200">
                  {['Crecimiento Sostenible', 'Confianza Garantizada', 'Excelencia Global'].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm tracking-widest uppercase text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Frase de Cierre */}
        <section className="py-40 bg-primary text-white text-center px-8">
          <div className="max-w-3xl mx-auto space-y-8">
            <Globe className="mx-auto text-accent/60" size={40} />
            <h3 className="text-3xl md:text-5xl font-light italic font-serif">
              "Tu única preocupación será elegir el próximo destino."
            </h3>
            <p className="text-white/40 text-xs tracking-[0.4em] uppercase">Alturia Travel & Experiences</p>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t border-slate-200 py-20 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <span className="text-xl font-light tracking-[0.3em] uppercase block mb-2">Alturia</span>
            <p className="text-slate-400 text-[10px] tracking-[0.2em] uppercase">© 2024 Todos los derechos reservados.</p>
          </div>
          
          <div className="flex gap-12">
            <a href="#" className="text-[10px] tracking-[0.2em] uppercase hover:text-accent transition-colors">Instagram</a>
            <a href="#" className="text-[10px] tracking-[0.2em] uppercase hover:text-accent transition-colors">LinkedIn</a>
            <a href="#" className="text-[10px] tracking-[0.2em] uppercase hover:text-accent transition-colors">WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
