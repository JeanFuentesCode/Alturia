
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  FolderOpen,
  ChevronDown,
  MapPin,
  Menu,
  X
} from 'lucide-react';

import logotipo from '@/assets/logotipo.webp';
import unetiLogo from '@/assets/uneti.png';
import mapaSedesImg from '@/assets/sedes/sedes.png';

// Importación de imágenes de sedes locales
import imgCaracas from '@/assets/sedes/caracas.jpg';
import imgMerida from '@/assets/sedes/merida.jpg';
import imgNuevaEsparta from '@/assets/sedes/nueva esparta.jpg';
import imgBolivar from '@/assets/sedes/bolivar.jpg';

export default function SedesPage() {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const controlHeader = () => {
      if (typeof window !== 'undefined') {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          setShowHeader(false);
        } else {
          setShowHeader(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener('scroll', controlHeader);
    return () => window.removeEventListener('scroll', controlHeader);
  }, [lastScrollY]);

  const DRIVE_LINK = "https://drive.google.com/drive/folders/1E5RRXgq-AxRK4xADrc7ZfjgwS5y_wEMl";
  const VZLA_YELLOW = "#F1D302";
  const VZLA_BLUE = "#06379E";
  const VZLA_RED = "#D80027";

  const tricolorColors = [VZLA_YELLOW, VZLA_BLUE, VZLA_RED];

  const sedes = [
    {
      id: "caracas",
      name: "Distrito Capital",
      type: "Sede Principal (Equipo IT)",
      desc: "Ubicada en el corazón de la capital, nuestra sede principal coordina las operaciones nacionales y lidera los proyectos de innovación tecnológica y soporte técnico para garantizar que cada viaje sea perfecto.",
      image: imgCaracas
    },
    {
      id: "merida",
      name: "Mérida",
      type: "Sede Regional",
      desc: "Desde los Andes venezolanos, nuestra sede en Mérida se especializa en el turismo de montaña y aventura, promoviendo la riqueza cultural y los paisajes gélidos que caracterizan a esta región.",
      image: imgMerida
    },
    {
      id: "nueva-esparta",
      name: "Nueva Esparta",
      type: "Sede Regional",
      desc: "En la Perla del Caribe, gestionamos planes vacacionales en la Isla de Margarita, Coche y Cubagua, enfocados en el disfrute de nuestras hermosas playas y el desarrollo del turismo insular.",
      image: imgNuevaEsparta
    },
    {
      id: "bolivar",
      name: "Bolívar",
      type: "Sede Regional",
      desc: "Nuestra sede en el estado Bolívar es la puerta de entrada a la majestuosidad de la Gran Sabana y los tepuyes, fomentando un turismo consciente y respetuoso con nuestras raíces ancestrales.",
      image: imgBolivar
    }
  ];

  return (
    <div className="min-h-screen bg-background text-slate-900 selection:bg-[#F1D302]/30 overflow-x-hidden">
      <header 
        className={`fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md py-4 border-b border-slate-300 h-24 flex items-center transition-transform duration-500 ease-in-out ${
          showHeader ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="w-full px-6 md:px-12 flex items-center justify-between">
          <a href="/" className="relative flex items-center shrink-0 cursor-pointer h-16 md:h-20">
            <div className="relative w-48 md:w-80 h-full flex items-center">
              <Image 
                src={logotipo} 
                alt="Alturia Logo" 
                width={300}
                height={100}
                className="object-contain object-left opacity-90 h-full w-auto"
                priority
              />
              <div className="absolute left-[65px] md:left-[110px] top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                <span className="font-dancing-script text-2xl md:text-4xl font-bold tracking-tight leading-none select-none drop-shadow-md mb-0.5 md:mb-1"
                      style={{
                        background: 'linear-gradient(to bottom, #F1D302 33%, #06379E 33%, #06379E 66%, #D80027 66%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}>
                  Alturia
                </span>
                <span className="text-[7px] md:text-[10px] font-black uppercase tracking-[0.1em] text-slate-900 whitespace-nowrap">
                  Viajar bien, Sin complicaciones
                </span>
              </div>
            </div>
          </a>
          
          <div className="flex items-center gap-4 md:gap-8">
            <nav className="hidden xl:flex items-center gap-6">
              <a href="/" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Inicio
              </a>
              
              <div className="relative group py-4">
                <button className="flex items-center gap-1 text-[11px] font-black uppercase tracking-[0.15em] text-primary transition-colors">
                  Nosotros
                  <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-slate-200 shadow-xl rounded-2xl overflow-hidden py-2 animate-in fade-in slide-in-from-top-2">
                  <a href="/institucion" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors">
                    Identidad
                  </a>
                  <a href="/organigrama" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors">
                    Organigrama
                  </a>
                  <a href="/sedes" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-primary bg-slate-50 transition-colors border-l-2 border-primary">
                    Nuestras Sedes
                  </a>
                </div>
              </div>

              <a href="#" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Diagnóstico Tecnológico
              </a>
              <a href="#" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Habilidades
              </a>
              <a href="#" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Soporte Técnico
              </a>
              <a href="#contacto" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Contacto
              </a>
            </nav>

            <div className="flex items-center gap-2 md:gap-4">
              <a 
                href={DRIVE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex bg-primary text-white text-[11px] font-black px-6 py-3 rounded-full shadow-lg shadow-primary/30 hover:bg-primary/90 hover:scale-105 transition-all uppercase tracking-[0.2em] items-center gap-2"
              >
                <FolderOpen size={14} />
                Drive
              </a>

              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="xl:hidden p-2 text-slate-900 hover:bg-slate-100 rounded-lg transition-colors z-[110]"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu - CORREGIDO FONDO SÓLIDO Y OPACO */}
        <div className={`xl:hidden fixed inset-0 top-24 bg-white z-[100] transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col p-6 space-y-4 h-full bg-white overflow-y-auto">
            <a href="/" className="text-sm font-black uppercase tracking-widest text-slate-900 py-4 border-b border-slate-100">Inicio</a>
            <div className="py-4 border-b border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Sobre Nosotros</p>
              <div className="flex flex-col pl-4 space-y-4">
                <a href="/institucion" className="text-base font-bold text-slate-700 hover:text-primary">Identidad</a>
                <a href="/organigrama" className="text-base font-bold text-slate-700 hover:text-primary">Organigrama</a>
                <a href="/sedes" className="text-base font-bold text-primary">Nuestras Sedes</a>
              </div>
            </div>
            <a href="#" className="text-sm font-black uppercase tracking-widest text-slate-900 py-4 border-b border-slate-100">Diagnóstico</a>
            <a href="#" className="text-sm font-black uppercase tracking-widest text-slate-900 py-4 border-b border-slate-100">Habilidades</a>
            <a href="#" className="text-sm font-black uppercase tracking-widest text-slate-900 py-4 border-b border-slate-100">Soporte</a>
            <a href="#contacto" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-black uppercase tracking-widest text-slate-900 py-4 border-b border-slate-100">Contacto</a>
            <a 
              href={DRIVE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white text-center py-4 rounded-xl font-black uppercase tracking-widest text-xs mt-4 shadow-lg shadow-primary/30"
            >
              Abrir Drive
            </a>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-16 md:pb-24 space-y-16 md:space-y-24">
        <section className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6 md:space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-8xl font-black tracking-tighter text-slate-950">
              Presencia <span className="text-primary">Nacional</span>
            </h1>
            <div className="w-16 md:w-24 h-1 md:h-1.5 bg-accent mx-auto rounded-full"></div>
          </div>
          <p className="text-lg md:text-2xl text-slate-600 max-w-4xl mx-auto font-medium leading-relaxed px-4 md:px-0">
            Estamos donde nos necesites, cubriendo los destinos más emblemáticos de Venezuela.
          </p>
        </section>

        {/* Mapa de Sedes */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
          <div className="w-full space-y-8 md:space-y-12">
            <div className="flex items-center justify-center gap-3 md:gap-4 text-slate-900">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <MapPin size={24} />
              </div>
              <h3 className="text-xl md:text-2xl font-black uppercase tracking-widest text-center">Nuestra Red Nacional</h3>
            </div>
            
            <div className="flex justify-center w-full px-4 md:px-0">
              <Image 
                src={mapaSedesImg}
                alt="Mapa de Sedes Alturia"
                className="max-w-full h-auto select-none"
                priority
              />
            </div>
          </div>
        </section>

        {/* Listado de Sedes Alternado */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-24 md:space-y-40 pt-10 md:pt-20">
          {sedes.map((sede, idx) => (
            <div key={sede.id} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-10 lg:gap-24`}>
              <div className="w-full lg:w-3/5 space-y-6 md:space-y-8 text-center lg:text-left">
                <div className="space-y-2">
                  <span className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs">{sede.type}</span>
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 relative inline-block mx-auto lg:mx-0">
                    {sede.name}
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-full h-1" style={{ backgroundColor: tricolorColors[idx % 3] }}></span>
                  </h2>
                </div>
                <p className="text-base md:text-xl text-slate-700 leading-relaxed font-medium px-4 md:px-0">
                  {sede.desc}
                </p>
              </div>
              
              <div className="w-full lg:w-2/5 flex justify-center">
                <div className="relative p-4 md:p-6 group w-full max-w-md">
                  <div className="absolute top-0 left-0 w-8 md:w-12 h-8 md:h-12 border-t-4 md:border-t-8 border-l-4 md:border-l-8 z-10 rounded-tl-xl" style={{ borderColor: VZLA_YELLOW }}></div>
                  <div className="absolute top-0 right-0 w-8 md:w-12 h-8 md:h-12 border-t-4 md:border-t-8 border-r-4 md:border-r-8 z-10 rounded-tr-xl" style={{ borderColor: VZLA_BLUE }}></div>
                  <div className="absolute bottom-0 left-0 w-8 md:w-12 h-8 md:h-12 border-b-4 md:border-b-8 border-l-4 md:border-l-8 z-10 rounded-bl-xl" style={{ borderColor: VZLA_RED }}></div>
                  <div className="absolute bottom-0 right-0 w-8 md:w-12 h-8 md:h-12 border-b-4 md:border-b-8 border-r-4 md:border-r-8 z-10 rounded-br-xl" style={{ borderColor: VZLA_YELLOW }}></div>
                  
                  <div className="relative aspect-[4/3] overflow-hidden shadow-2xl rounded-2xl bg-slate-100">
                    <Image 
                      src={sede.image} 
                      alt={`Sede ${sede.name}`} 
                      fill 
                      className="object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer id="contacto" className="bg-slate-900 text-white pt-16 md:pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
          <div className="space-y-6 md:space-y-8">
            <div className="relative flex items-center w-64 md:w-72 h-16 md:h-20 brightness-0 invert opacity-90">
              <Image 
                src={logotipo} 
                alt="Alturia Footer Logo" 
                width={300}
                height={100}
                className="object-contain object-left h-full w-auto"
              />
              <div className="absolute left-[90px] md:left-[110px] top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                <span className="font-dancing-script text-3xl md:text-4xl font-bold tracking-tight leading-none">
                  Alturia
                </span>
                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.1em] whitespace-nowrap">
                  Viajar bien, Sin complicaciones
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-xs md:text-sm max-w-sm leading-relaxed">
              Dedicados a democratizar el turismo en Venezuela, brindando experiencias memorables a quienes construyen el país.
            </p>
            <div className="pt-4 border-t border-slate-800">
              <p className="text-[9px] md:text-[11px] text-slate-500 font-black uppercase tracking-[0.3em]">
                © 2026 Alturia. Todos los derechos reservados.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-xl flex items-center justify-center shrink-0 p-2 overflow-hidden">
                <Image 
                  src={unetiLogo} 
                  alt="UNETI Logo" 
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <div className="space-y-1 md:space-y-2">
                <h4 className="text-base md:text-lg font-black text-white leading-tight">
                  Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI)
                </h4>
                <p className="text-white text-[9px] md:text-[11px] font-bold uppercase tracking-widest">
                  Proyecto Sociotecnológico I • Soporte Técnico
                </p>
              </div>
            </div>

            <div className="space-y-6 pt-4">
              <div>
                <span className="text-[9px] md:text-[10px] text-slate-500 font-black uppercase tracking-widest block mb-4">Autores del Proyecto</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                  <div className="space-y-1">
                    <p className="text-[12px] md:text-[13px] font-bold text-white">Jean Fuentes</p>
                    <p className="text-[9px] md:text-[10px] text-slate-400 font-medium tracking-wider">C.I. 31.549.489</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[12px] md:text-[13px] font-bold text-white">Terry Graterol</p>
                    <p className="text-[9px] md:text-[10px] text-slate-400 font-medium tracking-wider">C.I. 30.953.846</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[12px] md:text-[13px] font-bold text-white">Aldri Rios</p>
                    <p className="text-[9px] md:text-[10px] text-slate-400 font-medium tracking-wider">C.I. 30.850.874</p>
                  </div>
                </div>
              </div>

              <div className="text-[10px] md:text-[11px] text-slate-400 leading-relaxed font-medium">
                <span className="text-slate-200 font-bold">Sede Principal:</span> Dto. Capital (Equipo IT)<br />
                <span className="text-slate-200 font-bold">Sedes Regionales:</span> Mérida, Nueva Esparta y Bolívar
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
