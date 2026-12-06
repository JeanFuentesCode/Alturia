'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  FolderOpen,
  ChevronDown,
  Menu,
  X,
  ShieldCheck,
  BrainCircuit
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
        <div className="w-full px-4 md:px-12 flex items-center justify-between">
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
                <span className="font-dancing-script text-2xl md:text-5xl font-bold tracking-tight leading-none bg-gradient-to-r from-[#F1D302] via-[#06379E] to-[#D80027] bg-clip-text text-transparent drop-shadow-sm">
                  Alturia
                </span>
                <span className="text-[9px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 whitespace-nowrap mt-1">
                  Viajar bien, Sin complicaciones
                </span>
              </div>
            </div>
          </a>
          
          <div className="flex items-center gap-4 md:gap-8">
            <nav className="hidden xl:flex items-center gap-8">
              <a href="/" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">Inicio</a>
              
              <div className="relative group py-4">
                <button className="flex items-center gap-1 text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                  Nosotros
                  <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute left-0 top-full hidden group-hover:block w-52 bg-white border border-slate-200 shadow-2xl rounded-2xl overflow-hidden py-2">
                  <a href="/institucion" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary">Identidad</a>
                  <a href="/organigrama" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary">Organigrama</a>
                  <a href="/sedes" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary">Nuestras Sedes</a>
                </div>
              </div>

              <div className="relative group py-4">
                <button className="flex items-center gap-1 text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                  Habilidades
                  <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute left-0 top-full hidden group-hover:block w-52 bg-white border border-slate-200 shadow-2xl rounded-2xl overflow-hidden py-2">
                  <a href="#tecnicas" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary">Habilidades Técnicas</a>
                  <a href="#blandas" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary">Habilidades Blandas</a>
                </div>
              </div>

              <a href={DRIVE_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.15em] text-primary hover:text-primary/80 transition-colors">
                <ShieldCheck size={14} /> Soporte Técnico
              </a>
              <a href="#contacto" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">Contacto</a>
            </nav>

            <div className="flex items-center gap-2 md:gap-4">
              <a href={DRIVE_LINK} target="_blank" rel="noopener noreferrer" className="hidden md:flex bg-primary text-white text-[11px] font-black px-6 py-3 rounded-full shadow-lg shadow-primary/30 hover:scale-105 transition-all uppercase tracking-[0.2em] items-center gap-2">
                <FolderOpen size={14} /> Drive
              </a>
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="xl:hidden p-2 text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menú Móvil Overlay */}
      <div className={`fixed inset-0 bg-white z-[9999] flex flex-col transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b border-slate-100 h-24 bg-white shrink-0">
          <div className="relative flex items-center h-16">
            <Image src={logotipo} alt="Alturia Logo" width={200} height={60} className="object-contain h-full w-auto" />
            <span className="font-dancing-script text-2xl font-bold ml-2 bg-gradient-to-r from-[#F1D302] via-[#06379E] to-[#D80027] bg-clip-text text-transparent">Alturia</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-950">
            <X size={32} />
          </button>
        </div>
        
        <div className="flex-grow overflow-y-auto p-8 flex flex-col space-y-10 bg-white">
          <nav className="flex flex-col space-y-10">
            <a href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-slate-950 uppercase tracking-tighter border-b-4 border-primary pb-2 w-fit">Inicio</a>
            
            <div className="space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Nosotros</p>
              <div className="flex flex-col space-y-6 pl-4 border-l-4 border-primary/20">
                <a href="/institucion" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 uppercase tracking-tight">Identidad</a>
                <a href="/organigrama" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 uppercase tracking-tight">Organigrama</a>
                <a href="/sedes" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 uppercase tracking-tight">Nuestras Sedes</a>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Habilidades</p>
              <div className="flex flex-col space-y-6 pl-4 border-l-4 border-[#F1D302]/20">
                <a href="#tecnicas" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 uppercase tracking-tight">Habilidades Técnicas</a>
                <a href="#blandas" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 uppercase tracking-tight">Habilidades Blandas</a>
              </div>
            </div>

            <a href={DRIVE_LINK} target="_blank" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-primary uppercase tracking-tight flex items-center gap-2">
              <ShieldCheck size={20} /> Soporte Técnico
            </a>
            <a href="#contacto" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-slate-950 uppercase tracking-tighter">Contacto</a>
          </nav>
          <div className="pt-8">
            <a href={DRIVE_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-primary text-white w-full py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20">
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
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10 w-full md:w-[70%]" />
            <div className="absolute inset-0 z-20 flex items-center px-6 md:px-12 lg:px-24">
              <div className="max-w-4xl space-y-6 md:space-y-8 text-center md:text-left mx-auto md:mx-0">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tighter">
                  Tu mejor opción <br className="hidden md:block" />
                  para descubrir el mundo.
                </h1>
                <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl leading-relaxed mx-auto md:mx-0">
                  En Alturia hacemos que cada experiencia sea única, memorable y que genere recuerdos.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="institucion" className="py-20 md:py-32 bg-background border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              <div className="shrink-0">
                <div className="relative flex items-center w-64 md:w-80 h-28 md:h-40">
                  <Image 
                    src={logotipo} 
                    alt="Alturia Branding Logo" 
                    width={400}
                    height={120}
                    className="object-contain h-full w-auto"
                  />
                  <div className="absolute left-[80px] md:left-[110px] top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                    <span className="font-dancing-script text-5xl md:text-8xl font-bold tracking-tight bg-gradient-to-r from-[#F1D302] via-[#06379E] to-[#D80027] bg-clip-text text-transparent drop-shadow-2xl">
                      Alturia
                    </span>
                  </div>
                </div>
              </div>

              <div className="max-w-4xl text-center lg:text-left">
                <p className="text-slate-800 text-xl md:text-3xl font-bold leading-snug tracking-tight">
                  La <span className="text-primary">Fundación Nacional por el Turismo Social — Alturia</span> garantiza el acceso al descanso y la recreación para trabajadores públicos y estudiantes en Venezuela.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contacto" className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="relative flex items-center w-64 h-16 brightness-0 invert opacity-90">
              <Image src={logotipo} alt="Alturia Footer Logo" width={300} height={100} className="object-contain h-full w-auto" />
              <div className="absolute left-[85px] top-1/2 -translate-y-1/2">
                <span className="font-dancing-script text-3xl font-bold">Alturia</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Dedicados a democratizar el turismo en Venezuela, brindando experiencias memorables a quienes construyen el país.
            </p>
            <div className="pt-6 border-t border-slate-800">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
                © 2026 Alturia. Todos los derechos reservados.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center p-2">
                <Image src={unetiLogo} alt="UNETI Logo" width={64} height={64} className="object-contain" />
              </div>
              <div>
                <h4 className="text-lg font-black leading-tight">UNETI</h4>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Proyecto Soporte Técnico</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-[12px]">
               <div><p className="font-bold text-slate-200">Jean Fuentes</p></div>
               <div><p className="font-bold text-slate-200">Terry Graterol</p></div>
               <div><p className="font-bold text-slate-200">Aldri Rios</p></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
