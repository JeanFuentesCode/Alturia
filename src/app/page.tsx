'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Users, 
  Handshake, 
  Heart, 
  Zap, 
  Flag, 
  ChevronRight,
  MapPin,
  ChevronDown,
  MonitorCheck,
  Settings,
  BrainCircuit,
  LifeBuoy
} from 'lucide-react';
import images from '@/app/lib/placeholder-images.json';
import logotipo from '@/assets/logotipo.webp';

export default function AlturiaCorporatePage() {
  const values = [
    { icon: <Users size={28} />, name: "Accesibilidad", desc: "Turismo para trabajadores y estudiantes sin barreras." },
    { icon: <Handshake size={28} />, name: "Compromiso Social", desc: "Priorizamos el bienestar colectivo sobre el interés particular." },
    { icon: <Heart size={28} />, name: "Calidez Humana", desc: "Atención cercana y empática en cada experiencia de viaje." },
    { icon: <Zap size={28} />, name: "Eficiencia Operativa", desc: "Gestión moderna y tecnológica de planes vacacionales." },
    { icon: <Flag size={28} />, name: "Identidad Nacional", desc: "Resaltamos y protegemos las riquezas de nuestra nación." },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Header Corporativo */}
      <header className="sticky top-0 w-full z-50 bg-white/95 backdrop-blur-md py-4 border-b border-slate-100 h-24 flex items-center">
        <div className="w-full px-6 md:px-12 flex items-center justify-between">
          
          {/* Brand Area: Logo + Texto Tricolor */}
          <div className="relative flex items-center shrink-0 cursor-pointer h-20">
            <div className="relative w-56 h-20">
              <Image 
                src={logotipo} 
                alt="Alturia Logo" 
                fill
                className="object-contain object-left opacity-90"
                priority
              />
              
              {/* Texto Alturia Superpuesto: Fuente Corrida Tricolor */}
              <div className="absolute left-20 top-1/2 -translate-y-1/2 flex flex-col pointer-events-none">
                <span className="font-dancing-script text-4xl font-bold tracking-tight mb-0.5 leading-none select-none drop-shadow-md"
                      style={{
                        background: 'linear-gradient(to bottom, #F1D302 33%, #06379E 33%, #06379E 66%, #D80027 66%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}>
                  Alturia
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-600 whitespace-nowrap drop-shadow-sm">
                  Viajar bien, Sin complicaciones
                </span>
              </div>
            </div>
          </div>
          
          {/* Navegación y Contacto a la derecha */}
          <div className="flex items-center gap-8">
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#inicio" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-600 hover:text-primary transition-colors">
                Inicio
              </a>
              <a href="#diagnostico" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-600 hover:text-primary transition-colors">
                Diagnóstico Tecnológico
              </a>
              
              {/* Dropdown Habilidades */}
              <div className="relative group">
                <button className="flex items-center gap-1 text-[11px] font-black uppercase tracking-[0.15em] text-slate-600 hover:text-primary transition-colors group">
                  Habilidades
                  <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-slate-100 shadow-xl rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform origin-top scale-95 group-hover:scale-100 py-2">
                  <a href="#tecnicas" className="flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors">
                    <MonitorCheck size={16} className="text-primary" />
                    Técnicas
                  </a>
                  <a href="#blandas" className="flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors">
                    <BrainCircuit size={16} className="text-primary" />
                    Blandas
                  </a>
                </div>
              </div>

              <a href="#soporte" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-600 hover:text-primary transition-colors">
                Soporte Técnico
              </a>
            </nav>

            <div className="flex items-center gap-4">
              {/* Botón Google Drive */}
              <button className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-black px-5 py-3 rounded-full transition-all uppercase tracking-widest">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.42 2H8.58L2 13.4L5.42 19.4H18.58L22 13.4L15.42 2Z" fill="#0066DA" stroke="#0066DA" strokeWidth="0.5" strokeLinejoin="round"/>
                  <path d="M12 9.5L8.58 15.4H15.42L12 9.5Z" fill="white"/>
                  <path d="M8.58 15.4H15.42L18.58 19.4H5.42L8.58 15.4Z" fill="#00AC47"/>
                  <path d="M12 9.5L15.42 15.4L18.58 13.4L15.42 2L12 9.5Z" fill="#FFBA00"/>
                </svg>
                Drive
              </button>

              <button className="bg-primary text-white text-[11px] font-black px-8 py-3.5 rounded-full shadow-lg shadow-primary/30 hover:bg-primary/90 hover:scale-105 transition-all uppercase tracking-[0.2em]">
                Contacto
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="inicio" className="relative h-[calc(100vh-6rem)] flex items-center bg-slate-900 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={images.hero_corporate.url}
              alt="Turismo Social Venezuela"
              fill
              className="object-cover opacity-80"
              priority
              quality={100}
              data-ai-hint={images.hero_corporate.hint}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/20 to-transparent z-10" />

          <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full">
            <div className="max-w-2xl space-y-6">
              <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight">
                Viajar bien, <br/>
                <span className="text-sky-400">sin complicaciones.</span>
              </h1>
              <p className="text-slate-200 text-lg md:text-xl leading-relaxed max-w-xl font-medium drop-shadow-md">
                Garantizamos el derecho al descanso y la recreación con excelencia operativa y calidez humana.
              </p>
            </div>
          </div>
        </section>

        {/* Misión y Visión */}
        <section id="institucion" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-primary font-bold text-sm uppercase tracking-[0.2em]">Sobre Nosotros</h2>
                  <h3 className="text-4xl font-extrabold text-slate-800 tracking-tight">Misión Institucional</h3>
                  <div className="w-20 h-1.5 bg-primary rounded-full" />
                </div>
                <p className="text-slate-700 text-lg leading-relaxed">
                  En <strong>Alturia</strong> hacemos que el descanso y la recreación sean fáciles, cómodos y accesibles. Organizamos planes vacacionales y experiencias turísticas cuidando cada detalle, impulsando las riquezas de cada región.
                </p>
              </div>
              <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={images.mission_corporate.url}
                  alt="Misión Alturia"
                  fill
                  className="object-cover"
                  quality={90}
                  data-ai-hint={images.mission_corporate.hint}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-32">
              <div className="order-2 lg:order-1 relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={images.vision_corporate.url}
                  alt="Visión Alturia"
                  fill
                  className="object-cover"
                  quality={90}
                  data-ai-hint={images.vision_corporate.hint}
                />
              </div>
              <div className="order-1 lg:order-2 space-y-8">
                <div className="space-y-4">
                  <h2 className="text-primary font-bold text-sm uppercase tracking-[0.2em]">Futuro</h2>
                  <h3 className="text-4xl font-extrabold text-slate-800 tracking-tight">Visión de Excelencia</h3>
                  <div className="w-20 h-1.5 bg-primary rounded-full" />
                </div>
                <p className="text-slate-700 text-lg leading-relaxed">
                  Consolidarnos como la referencia en turismo social, reconocidos por la excelencia operativa, la calidez humana y la confianza de nuestros beneficiarios.
                </p>
                <ul className="space-y-4">
                  {['Liderazgo Nacional', 'Sostenibilidad', 'Innovación Tecnológica'].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-slate-700 font-bold bg-slate-50 p-3 rounded-lg border border-slate-100">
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

        {/* Valores */}
        <section id="valores" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
              <h2 className="text-primary font-bold text-sm uppercase tracking-[0.3em]">Cultura Organizacional</h2>
              <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">Nuestros Valores Corporativos</h3>
              <p className="text-slate-500 font-medium">Los pilares que sostienen nuestra gestión diaria.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
              {values.map((v, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-primary hover:-translate-y-2 transition-all duration-300 group">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {v.icon}
                  </div>
                  <h4 className="text-lg font-bold text-slate-800 mb-3">{v.name}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sedes */}
        <section id="sedes" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-16">
              <div className="space-y-4">
                <h2 className="text-primary font-bold text-sm uppercase tracking-[0.3em]">Cobertura</h2>
                <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">Presencia Nacional</h3>
              </div>
              <p className="text-slate-600 max-w-md font-medium">
                Contamos con sedes estratégicamente ubicadas para atender a todos nuestros beneficiarios.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { city: "Caracas", type: "Sede Principal", address: "Av. Principal El Rosal, Edif. Alturia." },
                { city: "Mérida", type: "Sucursal Los Andes", address: "Sector Belén, C.C. Las Cumbres." },
                { city: "Nueva Esparta", type: "Sucursal Insular", address: "Porlamar, Av. 4 de Mayo." },
                { city: "Bolívar", type: "Sucursal Guayana", address: "Puerto Ordaz, Alta Vista." }
              ].map((sede, i) => (
                <div key={i} className="flex gap-4 p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-all">
                  <div className="mt-1 text-primary">
                    <MapPin size={24} />
                  </div>
                  <div className="space-y-2">
                    <h5 className="font-extrabold text-slate-800 text-lg">{sede.city}</h5>
                    <p className="text-primary text-[10px] font-black uppercase tracking-widest bg-primary/10 px-2 py-1 rounded inline-block">{sede.type}</p>
                    <p className="text-slate-600 text-sm leading-snug">{sede.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20">
          <div className="space-y-6 text-left">
            <div className="relative w-40 h-12">
              <Image 
                src={logotipo} 
                alt="Alturia Footer Logo" 
                fill
                className="object-contain object-left brightness-0 invert"
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Viajar bien, Sin complicaciones. Garantizando el derecho a la recreación con calidad y calidez.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 border-b border-slate-800 pb-4">Institución</h4>
            <nav className="flex flex-col gap-4 text-sm text-slate-400 font-bold">
              <a href="#" className="hover:text-primary transition-colors">Transparencia</a>
              <a href="#" className="hover:text-primary transition-colors">Organigrama</a>
              <a href="#" className="hover:text-primary transition-colors">Marco Legal</a>
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 border-b border-slate-800 pb-4">Servicios</h4>
            <nav className="flex flex-col gap-4 text-sm text-slate-400 font-bold">
              <a href="#" className="hover:text-primary transition-colors">Planes para Trabajadores</a>
              <a href="#" className="hover:text-primary transition-colors">Rutas Estudiantiles</a>
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 border-b border-slate-800 pb-4">Atención</h4>
            <div className="space-y-4 text-sm text-slate-400 font-bold">
              <p className="flex items-center gap-3"><MapPin size={18} className="text-primary" /> Caracas, El Rosal.</p>
              <p className="flex items-center gap-3 text-primary text-lg">0800-ALTURIA</p>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">
          <p>© 2024 Alturia. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
