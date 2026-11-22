'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Users, 
  Handshake, 
  Heart, 
  Zap, 
  Flag, 
  ChevronRight,
  MapPin,
  Globe
} from 'lucide-react';
import images from '@/app/lib/placeholder-images.json';

export default function AlturiaCorporatePage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const values = [
    { icon: <Users size={28} />, name: "Accesibilidad", desc: "Turismo para trabajadores y estudiantes sin barreras." },
    { icon: <Handshake size={28} />, name: "Compromiso Social", desc: "Priorizamos el bienestar colectivo sobre el interés particular." },
    { icon: <Heart size={28} />, name: "Calidez Humana", desc: "Atención cercana y empática en cada experiencia de viaje." },
    { icon: <Zap size={28} />, name: "Eficiencia Operativa", desc: "Gestión moderna y tecnológica de planes vacacionales." },
    { icon: <Flag size={28} />, name: "Identidad Nacional", desc: "Resaltamos y protegemos las riquezas de nuestra nación." },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-slate-900 font-sans">
      {/* Header flotante sobre la imagen */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/90 backdrop-blur-md py-3 shadow-lg border-b border-slate-200' 
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="w-full px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">A</div>
            <div className="flex flex-col">
              <span className={`text-xl font-bold tracking-tight leading-none transition-colors duration-300 ${isScrolled ? 'text-slate-800' : 'text-white'}`}>ALTURIA</span>
              <span className={`text-[10px] font-bold uppercase tracking-wider mt-1 transition-colors duration-300 ${isScrolled ? 'text-slate-500' : 'text-slate-200'}`}>Fundación Nacional por el Turismo Social</span>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <nav className={`hidden lg:flex items-center gap-8 border-r pr-8 mr-2 transition-colors duration-300 ${isScrolled ? 'border-slate-300/50' : 'border-white/20'}`}>
              {['Inicio', 'Institución', 'Valores', 'Sedes'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                    isScrolled ? 'text-slate-600 hover:text-primary' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button className={`hidden md:block text-sm font-bold px-5 py-2 rounded-md transition-all ${
                isScrolled ? 'text-primary hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}>
                Portal Beneficiarios
              </button>
              <button className="bg-primary text-white text-sm font-bold px-6 py-2.5 rounded-md shadow-lg shadow-primary/30 hover:bg-primary/90 hover:scale-105 transition-all">
                Contacto
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section sin padding superior para que la imagen cubra todo el fondo del menú */}
        <section id="inicio" className="relative h-screen flex items-center bg-slate-900 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={images.hero_corporate.url}
              alt="Turismo Social Venezuela"
              fill
              className="object-cover opacity-70 animate-in fade-in zoom-in-105 duration-1000"
              priority
              quality={100}
              sizes="100vw"
              data-ai-hint={images.hero_corporate.hint}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-background z-10" />

          <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-2xl space-y-6 -mt-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/30 backdrop-blur-sm border border-white/20 rounded-full">
                <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
                <span className="text-white text-[10px] font-bold uppercase tracking-widest">Institución del Estado Venezolano</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight">
                Viajar bien, <br/>
                <span className="text-sky-400">sin complicaciones.</span>
              </h1>
              <p className="text-slate-100 text-lg md:text-xl leading-relaxed max-w-xl font-medium drop-shadow-md">
                Garantizamos el derecho al descanso y la recreación de los trabajadores públicos y estudiantes venezolanos con excelencia operativa.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="bg-white text-slate-900 font-bold px-8 py-4 rounded-xl flex items-center gap-2 hover:bg-slate-100 transition-all shadow-xl">
                  Ver Planes Vacacionales <ChevronRight size={18} />
                </button>
                <button className="border-2 border-white/30 backdrop-blur-sm text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-all">
                  Nuestra Gestión
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="institucion" className="py-24 relative z-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-accent text-sm font-bold uppercase tracking-[0.2em]">Sobre Nosotros</h2>
                  <h3 className="text-4xl font-extrabold text-slate-800 tracking-tight">Misión Institucional</h3>
                  <div className="w-20 h-1.5 bg-primary rounded-full" />
                </div>
                <p className="text-slate-600 text-lg leading-relaxed text-balance">
                  En <strong>Alturia</strong> hacemos que el descanso y la recreación sean fáciles, cómodos y accesibles para los trabajadores del sector público y la comunidad estudiantil. Organizamos planes vacacionales y experiencias turísticas cuidando cada detalle, impulsando las riquezas de cada región venezolana.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-5 bg-white/60 border-l-4 border-primary rounded-r-xl shadow-md border border-white/40">
                    <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Enfoque</p>
                    <p className="text-sm font-bold text-slate-700">Trabajadores y Estudiantes</p>
                  </div>
                  <div className="p-5 bg-white/60 border-l-4 border-primary rounded-r-xl shadow-md border border-white/40">
                    <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Alcance</p>
                    <p className="text-sm font-bold text-slate-700">Territorio Nacional</p>
                  </div>
                </div>
              </div>
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border-[12px] border-white/80">
                <Image
                  src={images.mission_corporate.url}
                  alt="Misión Alturia"
                  fill
                  className="object-cover"
                  quality={100}
                  data-ai-hint={images.mission_corporate.hint}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-32">
              <div className="order-2 lg:order-1 relative aspect-square rounded-3xl overflow-hidden shadow-2xl border-[12px] border-white/80">
                <Image
                  src={images.vision_corporate.url}
                  alt="Visión Alturia"
                  fill
                  className="object-cover"
                  quality={100}
                  data-ai-hint={images.vision_corporate.hint}
                />
              </div>
              <div className="order-1 lg:order-2 space-y-8">
                <div className="space-y-4">
                  <h2 className="text-accent text-sm font-bold uppercase tracking-[0.2em]">Futuro</h2>
                  <h3 className="text-4xl font-extrabold text-slate-800 tracking-tight">Visión de Excelencia</h3>
                  <div className="w-20 h-1.5 bg-primary rounded-full" />
                </div>
                <p className="text-slate-600 text-lg leading-relaxed text-balance">
                  Consolidarnos como la institución de referencia en turismo social en Venezuela, reconocidos por la excelencia operativa, la calidez humana y la confianza de nuestros beneficiarios. Aspiramos a expandir nuestra cobertura mediante gestión moderna.
                </p>
                <ul className="space-y-4">
                  {['Liderazgo Nacional', 'Sostenibilidad', 'Innovación Tecnológica'].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-slate-700 font-bold bg-white/40 p-3 rounded-lg border border-white/20">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                        <ChevronRight size={16} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="valores" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 -skew-y-3 origin-right" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
              <h2 className="text-primary font-bold text-sm uppercase tracking-[0.3em]">Cultura Organizacional</h2>
              <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">Nuestros Valores Corporativos</h3>
              <p className="text-slate-500 font-medium">Los pilares que sostienen nuestra gestión diaria en pro del bienestar nacional.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
              {values.map((v, i) => (
                <div key={i} className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-white/60 hover:border-primary hover:-translate-y-2 transition-all duration-300 group">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white group-hover:rotate-6 transition-all duration-300">
                    {v.icon}
                  </div>
                  <h4 className="text-lg font-bold text-slate-800 mb-3">{v.name}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="sedes" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-16">
              <div className="space-y-4">
                <h2 className="text-accent text-sm font-bold uppercase tracking-[0.3em]">Cobertura</h2>
                <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">Presencia Nacional</h3>
              </div>
              <p className="text-slate-500 max-w-md font-medium">
                Contamos con sedes estratégicamente ubicadas para atender a todos nuestros beneficiarios en las principales regiones del país.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { city: "Caracas", type: "Sede Principal", address: "Av. Principal El Rosal, Edif. Alturia." },
                { city: "Mérida", type: "Sucursal Los Andes", address: "Sector Belén, C.C. Las Cumbres." },
                { city: "Nueva Esparta", type: "Sucursal Insular", address: "Porlamar, Av. 4 de Mayo." },
                { city: "Bolívar", type: "Sucursal Guayana", address: "Puerto Ordaz, Alta Vista." }
              ].map((sede, i) => (
                <div key={i} className="flex gap-4 p-8 bg-white/70 backdrop-blur-sm rounded-2xl shadow-md border border-white/60 hover:shadow-xl transition-all">
                  <div className="mt-1 text-primary">
                    <MapPin size={24} />
                  </div>
                  <div className="space-y-2">
                    <h5 className="font-extrabold text-slate-800 text-lg">{sede.city}</h5>
                    <p className="text-primary text-[10px] font-black uppercase tracking-widest bg-primary/10 px-2 py-1 rounded inline-block">{sede.type}</p>
                    <p className="text-slate-500 text-sm leading-snug">{sede.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-20 rounded-t-[3rem] mt-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">A</div>
              <span className="text-2xl font-bold tracking-tight">ALTURIA</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Fundación Nacional por el Turismo Social. Garantizando el derecho constitucional a la recreación con calidad y calidez.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-slate-800 rounded-xl hover:bg-primary transition-all"><Globe size={20} aria-label="Sitio Web Global" /></a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 border-b border-slate-800 pb-4">Institución</h4>
            <nav className="flex flex-col gap-4 text-sm text-slate-400 font-bold">
              <a href="#" className="hover:text-primary transition-colors">Transparencia</a>
              <a href="#" className="hover:text-primary transition-colors">Organigrama</a>
              <a href="#" className="hover:text-primary transition-colors">Marco Legal</a>
              <a href="#" className="hover:text-primary transition-colors">Sedes Regionales</a>
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 border-b border-slate-800 pb-4">Servicios</h4>
            <nav className="flex flex-col gap-4 text-sm text-slate-400 font-bold">
              <a href="#" className="hover:text-primary transition-colors">Planes para Trabajadores</a>
              <a href="#" className="hover:text-primary transition-colors">Rutas Estudiantiles</a>
              <a href="#" className="hover:text-primary transition-colors">Convenios Hoteleros</a>
              <a href="#" className="hover:text-primary transition-colors">Seguro de Viaje</a>
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 border-b border-slate-800 pb-4">Atención Ciudadana</h4>
            <div className="space-y-4 text-sm text-slate-400 font-bold">
              <p className="flex items-center gap-3"><MapPin size={18} className="text-primary" /> Caracas, El Rosal.</p>
              <p className="flex items-center gap-3">contacto@alturia.gob.ve</p>
              <p className="flex items-center gap-3 text-primary text-lg">0800-ALTURIA</p>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">
          <p>© 2024 Fundación Nacional por el Turismo Social. República Bolivariana de Venezuela.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
          </div>
        </div>
      </footer>
    </div>
  );
}