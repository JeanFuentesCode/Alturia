'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Users, 
  Handshake, 
  Heart, 
  Zap, 
  Flag, 
  ArrowRight,
  Globe
} from 'lucide-react';
import images from '@/app/lib/placeholder-images.json';

export default function AlturiaPage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const values = [
    { icon: <Users size={24} />, name: "Accesibilidad", desc: "Turismo para todos." },
    { icon: <Handshake size={24} />, name: "Compromiso Social", desc: "Bienestar colectivo." },
    { icon: <Heart size={24} />, name: "Calidez Humana", desc: "Atención cercana." },
    { icon: <Zap size={24} />, name: "Eficiencia", desc: "Gestión moderna." },
    { icon: <Flag size={24} />, name: "Identidad Nacional", desc: "Orgullo venezolano." },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navegación */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-2xl font-light tracking-[0.3em] uppercase">Alturia</span>
            <span className="text-[8px] tracking-[0.1em] uppercase opacity-60 hidden md:block">Fundación Nacional por el Turismo Social</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-12">
            <a href="#" className="nav-link active">Inicio</a>
            <a href="#mision" className="nav-link">Misión</a>
            <a href="#vision" className="nav-link">Visión</a>
            <a href="#valores" className="nav-link">Valores</a>
          </nav>

          <button className="text-xs font-bold tracking-[0.2em] uppercase border border-primary/20 px-6 py-3 hover:bg-primary hover:text-white transition-all duration-500">
            Beneficiarios
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={images.hero_travel.url}
              alt="Alturia Hero"
              fill
              className="object-cover brightness-[0.9] animate-in fade-in duration-1000"
              priority
              quality={100}
              data-ai-hint="venezuela landscape nature"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/10 to-transparent" />
          </div>

          <div className="relative z-10 text-left w-full max-w-7xl px-8 md:px-16 mt-[-4rem]">
            <div className="max-w-3xl space-y-6">
              <p className="text-white/90 text-xs tracking-[0.5em] uppercase animate-in fade-in slide-in-from-left-4 duration-1000">
                Fundación Nacional por el Turismo Social
              </p>
              <h1 className="text-5xl md:text-7xl font-light text-white tracking-tight leading-[1.1] animate-in fade-in slide-in-from-left-8 duration-1000 delay-200">
                Viajar bien,<br />
                <span className="italic font-serif">sin complicaciones.</span>
              </h1>
              <div className="pt-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
                <a href="#mision" className="inline-flex items-center gap-6 text-white group">
                  <span className="text-sm tracking-[0.2em] uppercase border-b border-white/30 pb-2 group-hover:border-white transition-all">Explorar Planes</span>
                  <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all">
                    <ArrowRight size={18} />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Misión Section */}
        <section id="mision" className="py-32 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
                <Image
                  src={images.mission_img.url}
                  alt="Alturia Misión"
                  fill
                  className="object-cover"
                  data-ai-hint="happy group travel"
                />
              </div>
              <div className="space-y-10">
                <div className="space-y-4">
                  <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Nuestra Misión</span>
                  <h2 className="text-4xl md:text-5xl font-light leading-tight">
                    El descanso es un <span className="italic">derecho,</span> no un privilegio.
                  </h2>
                </div>
                <p className="text-slate-500 text-lg leading-relaxed font-light">
                  En <strong>Alturia</strong> hacemos que el descanso y la recreación sean fáciles, cómodos y accesibles para los trabajadores del sector público y la comunidad estudiantil. Organizamos planes vacacionales y experiencias turísticas cuidando cada detalle, impulsando las riquezas de cada región venezolana para que nuestra gente solo se preocupe por disfrutar al máximo.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-100">
                  <div>
                    <h4 className="font-bold text-[10px] uppercase tracking-widest text-accent mb-2">Alcance Social</h4>
                    <p className="text-slate-400 text-xs">Servidores públicos y estudiantes.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[10px] uppercase tracking-widest text-accent mb-2">Enfoque Local</h4>
                    <p className="text-slate-400 text-xs">Impulso a regiones venezolanas.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visión Section */}
        <section id="vision" className="py-32 px-8 bg-secondary/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1 space-y-10">
                <div className="space-y-4">
                  <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Nuestra Visión</span>
                  <h2 className="text-4xl md:text-5xl font-light leading-tight">
                    Referencia nacional en <span className="italic text-primary">turismo social.</span>
                  </h2>
                </div>
                <p className="text-slate-500 text-lg leading-relaxed font-light">
                  Consolidarnos como la institución de referencia en turismo social en Venezuela, reconocidos por la excelencia operativa, la calidez humana y la confianza de nuestros beneficiarios. Aspiramos a expandir nuestra cobertura en todo el territorio nacional mediante una gestión tecnológica moderna, eficiente y sostenible.
                </p>
                <div className="flex gap-4 pt-4">
                  <div className="px-4 py-2 bg-white shadow-sm border border-slate-100 text-[10px] tracking-widest uppercase font-bold text-slate-600">Excelencia</div>
                  <div className="px-4 py-2 bg-white shadow-sm border border-slate-100 text-[10px] tracking-widest uppercase font-bold text-slate-600">Sostenibilidad</div>
                </div>
              </div>
              <div className="order-1 lg:order-2 relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
                <Image
                  src={images.vision_img.url}
                  alt="Alturia Visión"
                  fill
                  className="object-cover"
                  data-ai-hint="modern technology travel"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Valores Section */}
        <section id="valores" className="py-32 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-20">
              <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Valores Corporativos</span>
              <h2 className="text-4xl font-light">Nuestros Pilares</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12">
              {values.map((v, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-4 group">
                  <div className="w-16 h-16 rounded-full border border-slate-100 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500">
                    {v.icon}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-xs uppercase tracking-widest">{v.name}</h3>
                    <p className="text-slate-400 text-[10px] uppercase tracking-[0.1em]">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="py-40 bg-primary text-white text-center px-8 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
          </div>
          <div className="max-w-3xl mx-auto space-y-8 relative z-10">
            <Globe className="mx-auto text-accent" size={40} />
            <h3 className="text-3xl md:text-5xl font-light italic font-serif">
              "Turismo accesible para fortalecer el alma de nuestra nación."
            </h3>
            <p className="text-white/40 text-[10px] tracking-[0.4em] uppercase">Gestión Moderna y Sostenible</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-slate-100 py-20 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-6">
            <div>
              <span className="text-xl font-light tracking-[0.3em] uppercase block">Alturia</span>
              <span className="text-[9px] tracking-[0.1em] uppercase opacity-50">Fundación Nacional por el Turismo Social</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
              Impulsando el derecho a la recreación y el bienestar de los trabajadores y estudiantes venezolanos.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em]">Enlaces</h4>
            <div className="flex flex-col gap-4">
              <a href="#" className="text-xs text-slate-500 hover:text-accent transition-colors">Planes Vacacionales</a>
              <a href="#" className="text-xs text-slate-500 hover:text-accent transition-colors">Sedes y Cobertura</a>
              <a href="#" className="text-xs text-slate-500 hover:text-accent transition-colors">Atención al Beneficiario</a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em]">Contacto</h4>
            <div className="flex flex-col gap-4">
              <p className="text-xs text-slate-500">Sede Principal: Caracas, Venezuela.</p>
              <p className="text-xs text-slate-500">contacto@alturia.gob.ve</p>
            </div>
            <div className="flex gap-6 pt-2">
              <a href="#" className="text-slate-400 hover:text-accent transition-colors"><Globe size={18} /></a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-50 flex justify-between items-center">
          <p className="text-slate-300 text-[9px] tracking-[0.2em] uppercase">© 2024 Alturia. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="text-slate-300 text-[9px] tracking-[0.2em] uppercase hover:text-accent">Privacidad</a>
            <a href="#" className="text-slate-300 text-[9px] tracking-[0.2em] uppercase hover:text-accent">Términos</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
