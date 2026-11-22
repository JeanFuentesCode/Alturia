
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  FolderOpen,
  ArrowRight,
  Mail,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import logotipo from '@/assets/logotipo.webp';
import unetiLogo from '@/assets/uneti.png';
import inicioImg from '@/assets/inicio.jpg';

export default function AlturiaCorporatePage() {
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

  // Bloquear scroll cuando el menú está abierto
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const DRIVE_LINK = "https://drive.google.com/drive/folders/1E5RRXgq-AxRK4xADrc7ZfjgwS5y_wEMl";

  return (
    <div className="min-h-screen flex flex-col bg-background text-slate-900 selection:bg-[#F1D302]/30 overflow-x-hidden">
      <header 
        className={`fixed top-0 w-full z-[100] bg-white py-4 border-b border-slate-200 h-24 flex items-center transition-transform duration-500 ease-in-out ${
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
                className="object-contain object-left h-full w-auto"
                priority
              />
              <div className="absolute left-[65px] md:left-[110px] top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                <span className="font-dancing-script text-2xl md:text-4xl font-bold tracking-tight leading-none select-none drop-shadow-sm mb-0.5 md:mb-1"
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
              <a href="/" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">Inicio</a>
              <div className="relative group py-4">
                <button className="flex items-center gap-1 text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                  Nosotros
                  <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-slate-200 shadow-xl rounded-2xl overflow-hidden py-2">
                  <a href="/institucion" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary">Identidad</a>
                  <a href="/organigrama" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary">Organigrama</a>
                  <a href="/sedes" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary">Nuestras Sedes</a>
                </div>
              </div>
              <a href="#" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary">Diagnóstico Tecnológico</a>
              <a href="#" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary">Habilidades</a>
              <a href="#" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary">Soporte Técnico</a>
              <a href="#contacto" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">Contacto</a>
            </nav>

            <div className="flex items-center gap-2 md:gap-4">
              <a href={DRIVE_LINK} target="_blank" rel="noopener noreferrer" className="hidden md:flex bg-primary text-white text-[11px] font-black px-6 py-3 rounded-full shadow-lg shadow-primary/30 hover:scale-105 transition-all uppercase tracking-[0.2em] items-center gap-2">
                <FolderOpen size={14} /> Drive
              </a>
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="xl:hidden p-2 text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Open menu"
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu Móvil Rediseñado (Pantalla Completa) */}
      <div className={`fixed inset-0 bg-white z-[9999] flex flex-col transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b border-slate-100 h-24">
          <div className="relative flex items-center h-16">
            <Image src={logotipo} alt="Alturia Logo" width={200} height={60} className="object-contain h-full w-auto" />
            <span className="font-dancing-script text-2xl font-bold ml-2 text-primary">Alturia</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-900" aria-label="Close menu">
            <X size={32} />
          </button>
        </div>
        
        <div className="flex-grow overflow-y-auto p-8 flex flex-col space-y-8 bg-white">
          <nav className="flex flex-col space-y-6">
            <a href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-black text-slate-950 uppercase tracking-tighter border-b-4 border-slate-50 pb-2">Inicio</a>
            
            <div className="space-y-4">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Nosotros</p>
              <div className="flex flex-col space-y-4 pl-4 border-l-2 border-primary/20">
                <a href="/institucion" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-800">Identidad</a>
                <a href="/organigrama" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-800">Organigrama</a>
                <a href="/sedes" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-800">Nuestras Sedes</a>
              </div>
            </div>

            <a href="#" className="text-lg font-black text-slate-950 uppercase tracking-tighter">Diagnóstico</a>
            <a href="#" className="text-lg font-black text-slate-950 uppercase tracking-tighter">Habilidades</a>
            <a href="#" className="text-lg font-black text-slate-950 uppercase tracking-tighter">Soporte</a>
            <a href="#contacto" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-black text-slate-950 uppercase tracking-tighter">Contacto</a>
          </nav>

          <div className="pt-8">
            <a href={DRIVE_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-primary text-white w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20">
              <FolderOpen size={20} /> Abrir Google Drive
            </a>
          </div>
        </div>
      </div>

      <main className="flex-grow pt-24">
        <section id="inicio" className="relative h-[calc(100vh-6rem)] w-full bg-slate-950 overflow-hidden">
          <div className="relative h-full w-full">
            <Image
              src={inicioImg}
              alt="Turismo Social Venezuela"
              fill
              className="object-cover object-center md:object-right"
              priority
              quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950 via-slate-950/80 md:via-slate-950/80 to-transparent z-10 w-full md:w-[70%]" />
            <div className="absolute inset-0 z-20 flex items-center px-6 md:px-12 lg:px-24">
              <div className="max-w-4xl space-y-6 md:space-y-8 text-center md:text-left mx-auto md:mx-0">
                <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tighter">
                  Tu mejor opción <br className="hidden md:block" />
                  para descubrir el mundo.
                </h1>
                <p className="text-base md:text-xl text-white font-medium max-w-2xl leading-relaxed opacity-95 mx-auto md:mx-0">
                  En Alturia hacemos que cada experiencia sea única, memorable y que genere recuerdos.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="institucion" className="py-16 md:py-24 bg-background border-b border-slate-200 overflow-hidden">
          <div className="max-w-[100rem] mx-auto px-6 md:px-12">
            <div className="flex flex-col items-center justify-center gap-8 md:gap-12">
              <div className="flex flex-col lg:flex-row items-center justify-center gap-8 md:gap-12 lg:gap-20">
                <div className="shrink-0 scale-75 md:scale-100">
                  <div className="relative flex items-center w-72 md:w-80 h-28 md:h-32">
                    <Image 
                      src={logotipo} 
                      alt="Alturia Branding Logo" 
                      width={400}
                      height={120}
                      className="object-contain opacity-95 h-full w-auto"
                    />
                    <div className="absolute left-[100px] md:left-[110px] top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                      <span className="font-dancing-script text-6xl md:text-7xl font-bold tracking-tight leading-none select-none drop-shadow-xl"
                            style={{
                              background: 'linear-gradient(to bottom, #F1D302 33%, #06379E 33%, #06379E 66%, #D80027 66%)',
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                            }}>
                        Alturia
                      </span>
                    </div>
                  </div>
                </div>

                <div className="max-w-6xl">
                  <p className="text-slate-800 text-lg md:text-3xl font-bold leading-[1.3] tracking-tight text-center lg:text-left text-balance px-4 md:px-0">
                    La <span className="text-primary">Fundación Nacional por el Turismo Social — Alturia</span> nace con el propósito fundamental de garantizar que el derecho al descanso, la recreación y el turismo sea accesible para todos los trabajadores de organismos públicos y la comunidad estudiantil de Venezuela.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 pt-6 md:pt-10 w-full sm:w-auto px-6 md:px-0">
                <a 
                  href={DRIVE_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-primary text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-black uppercase tracking-widest text-[10px] md:text-[11px] hover:scale-105 transition-all shadow-lg shadow-primary/30"
                >
                  <FolderOpen size={18} />
                  Ir al Drive
                </a>
                <a 
                  href="#contacto" 
                  className="flex items-center justify-center gap-3 bg-white text-slate-900 border border-slate-200 px-8 md:px-10 py-4 md:py-5 rounded-full font-black uppercase tracking-widest text-[10px] md:text-[11px] hover:bg-slate-50 hover:scale-105 transition-all group shadow-md"
                >
                  <Mail size={18} />
                  Contáctanos
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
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
                    <p className="text-[12px] md:text-[13px] font-bold text-slate-200">Jean Fuentes</p>
                    <p className="text-[9px] md:text-[10px] text-slate-400 font-medium tracking-wider">C.I. 31.549.489</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[12px] md:text-[13px] font-bold text-slate-200">Terry Graterol</p>
                    <p className="text-[9px] md:text-[10px] text-slate-400 font-medium tracking-wider">C.I. 30.953.846</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[12px] md:text-[13px] font-bold text-slate-200">Aldri Rios</p>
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
