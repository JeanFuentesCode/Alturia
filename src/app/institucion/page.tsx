'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  FolderOpen,
  ChevronDown
} from 'lucide-react';

// Importación de activos generales
import logotipo from '@/assets/logotipo.webp';
import unetiLogo from '@/assets/uneti.png';
import misionImg from '@/assets/mision.jpg';
import visionImg from '@/assets/vision.jpg';

// Importación de imágenes de valores
import imgAccesibilidad from '@/assets/valores/accesibilidad.webp';
import imgCompromisoSocial from '@/assets/valores/compromiso social.webp';
import imgCalidezHumana from '@/assets/valores/calidez humana.webp';
import imgEficienciaOperativa from '@/assets/valores/eficiencia operativa.webp';
import imgIdentidadNacional from '@/assets/valores/identidad nacional.webp';
import imgExcelencia from '@/assets/valores/excelencia.webp';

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

  const VZLA_YELLOW = "#F1D302";
  const VZLA_BLUE = "#06379E";
  const VZLA_RED = "#D80027";

  const tricolorColors = [VZLA_YELLOW, VZLA_BLUE, VZLA_RED];

  const valores = [
    { 
      title: "Accesibilidad", 
      desc: "Garantizamos el turismo para todos, eliminando barreras y democratizando el descanso.",
      color: "bg-[#F1D302]/10",
      image: imgAccesibilidad
    },
    { 
      title: "Compromiso Social", 
      desc: "Priorizamos el bienestar colectivo sobre cualquier interés, construyendo país desde el servicio.",
      color: "bg-[#06379E]/10",
      image: imgCompromisoSocial
    },
    { 
      title: "Calidez Humana", 
      desc: "Atención cercana y empática que hace sentir a cada beneficiario parte de nuestra familia.",
      color: "bg-[#D80027]/10",
      image: imgCalidezHumana
    },
    { 
      title: "Eficiencia Operativa", 
      desc: "Optimización constante de procesos para brindar la mejor experiencia tecnológica y logística.",
      color: "bg-[#F1D302]/10",
      image: imgEficienciaOperativa
    },
    { 
      title: "Identidad Nacional", 
      desc: "Orgullo profundo por nuestras raíces, promoviendo con pasión las bellezas de Venezuela.",
      color: "bg-[#06379E]/10",
      image: imgIdentidadNacional
    },
    { 
      title: "Excelencia", 
      desc: "Búsqueda incansable de la calidad en cada detalle de nuestras experiencias turísticas.",
      color: "bg-[#D80027]/10",
      image: imgExcelencia
    },
  ];

  return (
    <div className="min-h-screen bg-background text-slate-900 selection:bg-[#F1D302]/30">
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
              
              <div className="relative group py-4">
                <button className="flex items-center gap-1 text-[11px] font-black uppercase tracking-[0.15em] text-primary transition-colors">
                  Nosotros
                  <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-slate-200 shadow-xl rounded-2xl overflow-hidden py-2 animate-in fade-in slide-in-from-top-2">
                  <a href="/institucion" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-primary bg-slate-50 transition-colors border-l-2 border-primary">
                    Identidad
                  </a>
                  <a href="#" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors">
                    Organigrama
                  </a>
                  <a href="#" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors">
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

      <main className="pt-32 pb-24 space-y-40">
        <section className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-950">
              Nuestra <span className="text-primary">Identidad</span>
            </h1>
            <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
          </div>
          <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto font-medium leading-relaxed">
            Descubre los pilares que sustentan nuestra labor en Alturia.
          </p>
        </section>

        {/* Sección Misión */}
        <section className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="w-full lg:w-3/5 space-y-8 text-center lg:text-left">
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 relative inline-block mx-auto lg:mx-0">
                Misión
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-full h-1 bg-primary"></span>
              </h2>
              <p className="text-xl text-slate-700 leading-relaxed font-medium">
                En <span className="font-black text-primary">Alturia</span> (Fundación Nacional por el Turismo Social) hacemos que el descanso y la recreación sean fáciles, cómodos y accesibles para los trabajadores del sector público y la comunidad estudiantil. Organizamos planes vacacionales y experiencias turísticas cuidando cada detalle, impulsando las riquezas de cada región venezolana para que nuestra gente solo se preocupe por disfrutar al máximo.
              </p>
            </div>
            
            <div className="w-full lg:w-2/5 flex justify-center">
              <div className="relative p-6 group w-full max-w-md">
                <div className="absolute top-0 left-0 w-12 h-12 border-t-8 border-l-8 z-10 rounded-tl-xl" style={{ borderColor: VZLA_YELLOW }}></div>
                <div className="absolute top-0 right-0 w-12 h-12 border-t-8 border-r-8 z-10 rounded-tr-xl" style={{ borderColor: VZLA_BLUE }}></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-8 border-l-8 z-10 rounded-bl-xl" style={{ borderColor: VZLA_RED }}></div>
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-8 border-r-8 z-10 rounded-br-xl" style={{ borderColor: VZLA_YELLOW }}></div>
                
                <div className="relative aspect-[4/3] overflow-hidden shadow-2xl rounded-2xl bg-slate-100">
                  <Image 
                    src={misionImg} 
                    alt="Misión Alturia" 
                    fill 
                    className="object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección Visión */}
        <section className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="w-full lg:w-2/5 flex justify-center order-2 lg:order-1">
              <div className="relative p-6 group w-full max-w-md">
                <div className="absolute top-0 left-0 w-12 h-12 border-t-8 border-l-8 z-10 rounded-tl-xl" style={{ borderColor: VZLA_YELLOW }}></div>
                <div className="absolute top-0 right-0 w-12 h-12 border-t-8 border-r-8 z-10 rounded-tr-xl" style={{ borderColor: VZLA_BLUE }}></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-8 border-l-8 z-10 rounded-bl-xl" style={{ borderColor: VZLA_RED }}></div>
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-8 border-r-8 z-10 rounded-br-xl" style={{ borderColor: VZLA_YELLOW }}></div>
                
                <div className="relative aspect-[4/3] overflow-hidden shadow-2xl rounded-2xl bg-slate-100">
                  <Image 
                    src={visionImg} 
                    alt="Visión Alturia" 
                    fill 
                    className="object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

            <div className="w-full lg:w-3/5 space-y-8 text-center lg:text-left order-1 lg:order-2">
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 relative inline-block mx-auto lg:mx-0">
                Visión
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-full h-1 bg-accent"></span>
              </h2>
              <p className="text-xl text-slate-700 leading-relaxed font-medium">
                Consolidarnos como la institución de referencia en turismo social en Venezuela, reconocidos por la excelencia operativa, la calidez humana y la confianza de nuestros beneficiarios. Aspiramos a expandir nuestra cobertura en todo el territorio nacional mediante una gestión tecnológica moderna, eficiente y sostenible.
              </p>
            </div>
          </div>
        </section>

        {/* Sección Valores */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-24">
          <div className="text-center space-y-6">
            <h2 className="text-5xl md:text-7xl font-black text-slate-900">
              Valores <span className="text-primary">Corporativos</span>
            </h2>
            <p className="text-slate-500 uppercase tracking-[0.4em] text-xs font-black">Nuestra esencia en cada acción</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {valores.map((valor, idx) => (
              <div key={idx} className={`group p-8 md:p-10 rounded-[2.5rem] ${valor.color} border-none shadow-xl shadow-slate-200/40 hover:scale-[1.03] transition-all duration-500 flex flex-col items-center`}>
                <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden mb-10 shadow-lg bg-white/50 p-2">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <Image 
                      src={valor.image} 
                      alt={valor.title} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
                
                <div className="text-center mb-6 space-y-4 w-full">
                  <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
                    {valor.title}
                  </h3>
                  <div 
                    className="h-1.5 mx-auto rounded-full transition-all duration-500 w-16 group-hover:w-32"
                    style={{ backgroundColor: tricolorColors[idx % 3] }}
                  ></div>
                </div>
                
                <p className="text-slate-700 font-medium leading-relaxed text-center px-2">
                  {valor.desc}
                </p>
              </div>
            ))}
          </div>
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
                © 2026 Alturia. Todos los derechos reservados.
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
                <p className="text-white text-[11px] font-bold uppercase tracking-widest">
                  Proyecto Sociotecnológico I • Soporte Técnico
                </p>
              </div>
            </div>

            <div className="space-y-6 pt-4">
              <div>
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest block mb-4 text-white">Autores del Proyecto</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <p className="text-[13px] font-bold text-white">Jean Fuentes</p>
                    <p className="text-[10px] text-slate-400 font-medium tracking-wider">C.I. 31.549.489</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[13px] font-bold text-white">Terry Graterol</p>
                    <p className="text-[10px] text-slate-400 font-medium tracking-wider">C.I. 30.953.846</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[13px] font-bold text-white">Aldri Rios</p>
                    <p className="text-[10px] text-slate-400 font-medium tracking-wider">C.I. 30.850.874</p>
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