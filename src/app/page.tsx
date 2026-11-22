
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  ChevronDown,
  MonitorCheck,
  BrainCircuit,
  FileText,
  FolderOpen,
  ArrowRight,
  Wrench,
  Mail
} from 'lucide-react';
import logotipo from '@/assets/logotipo.webp';
import inicioImg from '@/assets/inicio.jpg';
import placeholderData from '@/app/lib/placeholder-images.json';

export default function AlturiaCorporatePage() {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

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

  return (
    <div className="min-h-screen flex flex-col bg-background text-slate-900 selection:bg-[#F1D302]/30">
      <header 
        className={`fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md py-4 border-b border-slate-300 h-24 flex items-center transition-transform duration-500 ease-in-out ${
          showHeader ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="w-full px-6 md:px-12 flex items-center justify-between">
          <div className="relative flex items-center shrink-0 cursor-pointer h-20">
            <div className="relative w-80 h-20 flex items-center">
              <Image 
                src={logotipo} 
                alt="Alturia Logo" 
                width={300}
                height={100}
                className="object-contain object-left opacity-90 h-full w-auto"
                priority
              />
              <div className="absolute left-[110px] top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                <span className="font-dancing-script text-4xl font-bold tracking-tight leading-none select-none drop-shadow-md mb-1"
                      style={{
                        background: 'linear-gradient(to bottom, #F1D302 33%, #06379E 33%, #06379E 66%, #D80027 66%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}>
                  Alturia
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.1em] text-slate-900 whitespace-nowrap">
                  Viajar bien, Sin complicaciones
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <nav className="hidden xl:flex items-center gap-6">
              <a href="#inicio" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Inicio
              </a>
              <a href="/institucion" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Institución
              </a>
              <a href="#diagnostico" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Diagnóstico Tecnológico
              </a>
              <a href="#habilidades" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Habilidades
              </a>
              <a href="#soporte" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Soporte Técnico
              </a>
              <a href="#contacto" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Contacto
              </a>
            </nav>
            <div className="flex items-center gap-4">
              <a 
                href={DRIVE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white text-[11px] font-black px-6 py-3 rounded-full shadow-lg shadow-primary/30 hover:bg-primary/90 hover:scale-105 transition-all uppercase tracking-[0.2em] flex items-center gap-2"
              >
                <FolderOpen size={14} />
                Drive
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-24">
        {/* Sección Hero */}
        <section id="inicio" className="relative h-[calc(100vh-6rem)] w-full bg-slate-950 overflow-hidden">
          <div className="relative h-full w-full">
            <Image
              src={inicioImg}
              alt="Turismo Social Venezuela"
              fill
              className="object-cover object-right"
              priority
              quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10 w-[70%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/20 z-10" />
            <div className="absolute inset-0 z-20 flex items-center px-6 md:px-12 lg:px-24">
              <div className="max-w-4xl space-y-8">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tighter">
                  Tu mejor opción <br />
                  para descubrir el mundo.
                </h1>
                <p className="text-lg md:text-xl text-white font-medium max-w-2xl leading-relaxed opacity-95">
                  En Alturia hacemos que cada experiencia sea única, memorable y que genere recuerdos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sección Información Institucional */}
        <section id="institucion" className="py-24 bg-background border-b border-slate-200 overflow-hidden">
          <div className="max-w-[100rem] mx-auto px-6 md:px-12">
            <div className="flex flex-col items-center justify-center gap-12">
              <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
                <div className="shrink-0">
                  <div className="relative flex items-center w-80 h-32">
                    <Image 
                      src={logotipo} 
                      alt="Alturia Branding Logo" 
                      width={400}
                      height={120}
                      className="object-contain opacity-95 h-full w-auto"
                    />
                    <div className="absolute left-[110px] top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                      <span className="font-dancing-script text-7xl font-bold tracking-tight leading-none select-none drop-shadow-xl"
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
                  <p className="text-slate-800 text-2xl md:text-3xl font-bold leading-[1.3] tracking-tight text-center lg:text-left">
                    La <span className="text-primary">Fundación Nacional por el Turismo Social — Alturia</span> nace con el propósito fundamental de garantizar que el derecho al descanso, la recreación y el turismo sea accesible para todos los trabajadores de organismos públicos y la comunidad estudiantil de Venezuela.
                  </p>
                </div>
              </div>

              {/* Botones de acción debajo de la información */}
              <div className="flex flex-wrap justify-center gap-6 pt-10">
                <a href="#diagnostico" className="flex items-center gap-3 bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-black uppercase tracking-widest text-[11px] hover:bg-primary hover:text-white transition-all group shadow-md">
                  <FileText size={18} />
                  Diagnóstico Tecnológico
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#habilidades" className="flex items-center gap-3 bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-black uppercase tracking-widest text-[11px] hover:bg-primary hover:text-white transition-all group shadow-md">
                  <BrainCircuit size={18} />
                  Habilidades
                </a>
                <a href="#soporte" className="flex items-center gap-3 bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-black uppercase tracking-widest text-[11px] hover:bg-primary hover:text-white transition-all group shadow-md">
                  <Wrench size={18} />
                  Soporte Técnico
                </a>
                <a href={DRIVE_LINK} target="_blank" className="flex items-center gap-3 bg-accent text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-[11px] hover:brightness-110 transition-all shadow-lg shadow-accent/20">
                  <FolderOpen size={18} />
                  Carpeta Drive
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Sección Placeholder para Diagnóstico */}
        <section id="diagnostico" className="py-24 bg-white/50">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-black uppercase tracking-widest text-slate-300">Sección de Diagnóstico Tecnológico</h2>
          </div>
        </section>

        {/* Sección Placeholder para Habilidades */}
        <section id="habilidades" className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-black uppercase tracking-widest text-slate-300">Sección de Habilidades</h2>
          </div>
        </section>

        {/* Sección Placeholder para Soporte */}
        <section id="soporte" className="py-24 bg-white/50">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-black uppercase tracking-widest text-slate-300">Sección de Soporte Técnico</h2>
          </div>
        </section>
      </main>

      <footer id="contacto" className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Lado Izquierdo: Alturia Branding */}
          <div className="space-y-8">
            <div className="relative flex items-center w-72 h-20 brightness-0 invert opacity-90">
              <Image 
                src={logotipo} 
                alt="Alturia Footer Logo" 
                width={300}
                height={100}
                className="object-contain object-left h-full w-auto"
              />
              <div className="absolute left-[110px] top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                <span className="font-dancing-script text-4xl font-bold tracking-tight leading-none">
                  Alturia
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.1em] whitespace-nowrap">
                  Viajar bien, Sin complicaciones
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Dedicados a democratizar el turismo en Venezuela, brindando experiencias memorables a quienes construyen el país.
            </p>
            <div className="pt-4 border-t border-slate-800">
              <p className="text-[11px] text-slate-500 font-black uppercase tracking-[0.3em]">
                © 2024 Alturia. Todos los derechos reservados.
              </p>
            </div>
          </div>

          {/* Lado Derecho: Info Universitaria */}
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shrink-0 p-2 overflow-hidden">
                <Image 
                  src={placeholderData.uneti_logo.url} 
                  alt="UNETI Logo" 
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-black text-white leading-tight">
                  Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI)
                </h4>
                <p className="text-primary text-[11px] font-bold uppercase tracking-widest">
                  Proyecto Sociotecnológico I • Soporte Técnico
                </p>
              </div>
            </div>

            <div className="space-y-6 pt-4 border-t border-slate-700/50">
              <div>
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest block mb-4">Autores del Proyecto</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <p className="text-[13px] font-bold text-slate-200">Jean Fuentes</p>
                    <p className="text-[10px] text-slate-400 font-medium tracking-wider">C.I. 31.549.489</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[13px] font-bold text-slate-200">Terry Graterol</p>
                    <p className="text-[10px] text-slate-400 font-medium tracking-wider">C.I. (Pendiente)</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[13px] font-bold text-slate-200">Aldi Rios</p>
                    <p className="text-[10px] text-slate-400 font-medium tracking-wider">C.I. (Pendiente)</p>
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 leading-relaxed font-medium">
                Sede Principal • Dto. Capital, Venezuela <br />
                Aragua, Carabobo y Yaracuy
              </div>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
