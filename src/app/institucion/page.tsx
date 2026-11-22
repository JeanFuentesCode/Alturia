
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  FolderOpen,
  Landmark, 
  Target, 
  Eye 
} from 'lucide-react';
import logotipo from '@/assets/logotipo.webp';
import unetiLogo from '@/assets/uneti.png';

export default function InstitucionPage() {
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
    <div className="min-h-screen bg-background text-slate-900">
      <header 
        className={`fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md py-4 border-b border-slate-300 h-24 flex items-center transition-transform duration-500 ease-in-out ${
          showHeader ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="w-full px-6 md:px-12 flex items-center justify-between">
          <a href="/" className="relative flex items-center shrink-0 cursor-pointer h-20">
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
          </a>
          
          <div className="flex items-center gap-8">
            <nav className="hidden xl:flex items-center gap-6">
              <a href="/" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Inicio
              </a>
              <a href="/institucion" className="nav-link-underline text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                Institución
              </a>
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

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-32 space-y-32">
        <section className="text-center space-y-8 pt-10">
          <div className="inline-flex items-center gap-6 mb-8">
            <div className="relative w-40 h-20">
              <Image 
                src={logotipo} 
                alt="Alturia" 
                fill 
                className="object-contain"
              />
            </div>
            <div className="h-16 w-px bg-slate-300"></div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
              Nuestra <span className="text-primary">Institución</span>
            </h1>
          </div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            La Fundación Nacional por el Turismo Social — Alturia es el pilar fundamental para el desarrollo de un turismo inclusivo y humano en Venezuela.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="bg-white p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <Landmark size={32} />
            </div>
            <h2 className="text-2xl font-black text-slate-900">Propósito</h2>
            <p className="text-slate-600 leading-relaxed">
              Garantizar el derecho al descanso y la recreación para trabajadores públicos y estudiantes venezolanos, rompiendo las barreras económicas del turismo convencional.
            </p>
          </div>

          <div className="bg-white p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-6">
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
              <Target size={32} />
            </div>
            <h2 className="text-2xl font-black text-slate-900">Misión</h2>
            <p className="text-slate-600 leading-relaxed">
              Promover el desarrollo sustentable de las comunidades receptoras a través de un turismo responsable que valore la identidad nacional y la calidez humana.
            </p>
          </div>

          <div className="bg-white p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-6">
            <div className="w-16 h-16 bg-slate-900/10 rounded-2xl flex items-center justify-center text-slate-900">
              <Eye size={32} />
            </div>
            <h2 className="text-2xl font-black text-slate-900">Visión</h2>
            <p className="text-slate-600 leading-relaxed">
              Ser la institución líder en Venezuela reconocida por su eficiencia tecnológica y compromiso social, transformando cada viaje en una oportunidad de bienestar integral.
            </p>
          </div>
        </div>

        <section className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-4xl space-y-8">
            <h3 className="text-3xl font-black tracking-tight">Compromiso con la Nación</h3>
            <p className="text-slate-300 text-lg leading-relaxed">
              En Alturia, entendemos que el turismo no es un lujo, sino una necesidad para la salud mental y el fortalecimiento de lazos sociales. Nuestra gestión se enfoca en optimizar recursos para que cada bolívar invertido se traduzca en una sonrisa y un recuerdo inolvidable para el pueblo venezolano.
            </p>
            <div className="flex items-center gap-4 text-primary font-black uppercase tracking-widest text-xs">
              <span>Eficiencia</span>
              <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
              <span>Transparencia</span>
              <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
              <span>Solidaridad</span>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full -mr-48 -mt-48"></div>
        </section>
      </main>

      <footer id="contacto" className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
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

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shrink-0 p-2 overflow-hidden">
                <Image 
                  src={unetiLogo} 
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

            <div className="space-y-6 pt-4">
              <div>
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest block mb-4">Autores del Proyecto</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <p className="text-[13px] font-bold text-slate-200">Jean Fuentes</p>
                    <p className="text-[10px] text-slate-400 font-medium tracking-wider">C.I. 31.549.489</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[13px] font-bold text-slate-200">Terry Graterol</p>
                    <p className="text-[10px] text-slate-400 font-medium tracking-wider">C.I. 30.953.846</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[13px] font-bold text-slate-200">Aldi Rios</p>
                    <p className="text-[10px] text-slate-400 font-medium tracking-wider">C.I. (Pendiente)</p>
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 leading-relaxed font-medium">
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
