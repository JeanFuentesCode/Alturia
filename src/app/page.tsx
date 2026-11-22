'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Users, 
  Handshake, 
  Heart, 
  Zap, 
  Flag, 
  ChevronDown,
  MonitorCheck,
  BrainCircuit
} from 'lucide-react';
import logotipo from '@/assets/logotipo.webp';
import inicioImg from '@/assets/inicio.jpg';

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

  const values = [
    { icon: <Users size={28} />, name: "Accesibilidad", desc: "Turismo para trabajadores y estudiantes sin barreras." },
    { icon: <Handshake size={28} />, name: "Compromiso Social", desc: "Priorizamos el bienestar colectivo sobre el interés particular." },
    { icon: <Heart size={28} />, name: "Calidez Humana", desc: "Atención cercana y empática en cada experiencia de viaje." },
    { icon: <Zap size={28} />, name: "Eficiencia Operativa", desc: "Gestión moderna y tecnológica de planes vacacionales." },
    { icon: <Flag size={28} />, name: "Identidad Nacional", desc: "Resaltamos y protegemos las riquezas de nuestra nación." },
  ];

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
            <div className="relative w-72 h-20 flex items-center">
              <Image 
                src={logotipo} 
                alt="Alturia Logo" 
                width={300}
                height={100}
                className="object-contain object-left opacity-90 h-full w-auto"
                priority
              />
              <div className="absolute left-20 top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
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
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#inicio" className="nav-link-underline text-[13px] font-black uppercase tracking-[0.2em] text-slate-900 hover:text-primary transition-colors">
                Inicio
              </a>
              <a href="#institucion" className="nav-link-underline text-[13px] font-black uppercase tracking-[0.2em] text-slate-900 hover:text-primary transition-colors">
                Institución
              </a>
              <a href="#diagnostico" className="nav-link-underline text-[13px] font-black uppercase tracking-[0.2em] text-slate-900 hover:text-primary transition-colors">
                Diagnóstico Tecnológico
              </a>
              <div className="relative group">
                <button className="flex items-center gap-1 text-[13px] font-black uppercase tracking-[0.2em] text-slate-900 hover:text-primary transition-colors group">
                  Habilidades
                  <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
                </button>
                <div className="absolute top-full right-0 lg:left-0 mt-2 w-52 bg-white border border-slate-200 shadow-xl rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform origin-top scale-95 group-hover:scale-100 py-2">
                  <a href="#tecnicas" className="flex items-center gap-3 px-4 py-3 text-[11px] font-black uppercase tracking-widest text-slate-800 hover:bg-slate-50 hover:text-primary transition-colors">
                    <MonitorCheck size={16} className="text-primary" />
                    Habilidades Técnicas
                  </a>
                  <a href="#blandas" className="flex items-center gap-3 px-4 py-3 text-[11px] font-black uppercase tracking-widest text-slate-800 hover:bg-slate-50 hover:text-primary transition-colors">
                    <BrainCircuit size={16} className="text-primary" />
                    Habilidades Blandas
                  </a>
                </div>
              </div>
              <a href="#soporte" className="nav-link-underline text-[13px] font-black uppercase tracking-[0.2em] text-slate-900 hover:text-primary transition-colors">
                Soporte Técnico
              </a>
            </nav>
            <div className="flex items-center gap-4">
              <a 
                href={DRIVE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-900 text-[12px] font-black px-5 py-3 rounded-full transition-all uppercase tracking-widest shadow-sm"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.42 2H8.58L2 13.4L5.42 19.4H18.58L22 13.4L15.42 2Z" fill="#0066DA" stroke="#0066DA" strokeWidth="0.5" strokeLinejoin="round"/>
                  <path d="M12 9.5L8.58 15.4H15.42L12 9.5Z" fill="white"/>
                  <path d="M8.58 15.4H15.42L18.58 19.4H5.42L8.58 15.4Z" fill="#00AC47"/>
                  <path d="M12 9.5L15.42 15.4L18.58 13.4L15.42 2L12 9.5Z" fill="#FFBA00"/>
                </svg>
                Drive
              </a>
              <button className="bg-primary text-white text-[12px] font-black px-8 py-3.5 rounded-full shadow-lg shadow-primary/30 hover:bg-primary/90 hover:scale-105 transition-all uppercase tracking-[0.2em]">
                Contacto
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-24">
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
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent z-10 w-[70%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/20 z-10" />
            <div className="absolute inset-0 z-20 flex items-center px-6 md:px-12 lg:px-24">
              <div className="max-w-4xl space-y-8">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] tracking-tighter">
                  Tu mejor opción <br />
                  para descubrir el mundo.
                </h1>
                <p className="text-xl md:text-2xl text-white font-medium max-w-2xl leading-relaxed opacity-90">
                  En Alturia hacemos que cada experiencia sea única, memorable y que genere recuerdos.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="institucion" className="py-24 bg-background border-b border-slate-200 overflow-hidden">
          <div className="w-full px-6 md:px-12">
            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
              {/* Branding Section - Empujado a la izquierda */}
              <div className="flex flex-col items-center lg:items-start shrink-0">
                <div className="relative w-80 h-32 flex items-center">
                  <Image 
                    src={logotipo} 
                    alt="Alturia Branding Logo" 
                    width={400}
                    height={120}
                    className="object-contain object-left opacity-95 h-full w-auto"
                  />
                  <div className="absolute left-24 top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                    <span className="font-dancing-script text-7xl font-bold tracking-tight leading-none select-none drop-shadow-xl"
                          style={{
                            background: 'linear-gradient(to bottom, #F1D302 33%, #06379E 33%, #06379E 66%, #D80027 66%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                          }}>
                      Alturia
                    </span>
                    <span className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-900 mt-2 whitespace-nowrap">
                      Viajar bien, Sin complicaciones
                    </span>
                  </div>
                </div>
              </div>

              {/* Description Section - Más amplio para limitar líneas */}
              <div className="flex-grow max-w-5xl">
                <p className="text-slate-800 text-2xl md:text-3xl font-bold leading-[1.4] tracking-tight text-center lg:text-left">
                  La <span className="text-primary">Fundación Nacional por el Turismo Social — Alturia</span> nace con el propósito fundamental de garantizar que el derecho al descanso, la recreación y el turismo sea accesible para todos los trabajadores de organismos públicos y la comunidad estudiantil de Venezuela.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="valores" className="py-24 bg-slate-200/40">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
              <h2 className="text-primary font-black text-xs uppercase tracking-[0.3em]">Cultura</h2>
              <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">Valores Corporativos</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
              {values.map((v, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:border-primary hover:-translate-y-2 transition-all duration-300 group">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {v.icon}
                  </div>
                  <h4 className="text-lg font-black text-slate-900 mb-3">{v.name}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="relative w-32 h-10">
            <Image 
              src={logotipo} 
              alt="Alturia Footer Logo" 
              fill
              className="object-contain object-left brightness-0 invert"
            />
          </div>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">
            © 2024 Alturia. Viajar bien, sin complicaciones.
          </p>
        </div>
      </footer>
    </div>
  );
}
