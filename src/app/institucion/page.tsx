'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  ChevronDown,
  Menu,
  X,
  ShieldCheck,
  Package
} from 'lucide-react';

import logotipo from '@/assets/logotipo.webp';
import misionImg from '@/assets/mision.jpg';
import visionImg from '@/assets/vision.jpg';

import imgAccesibilidad from '@/assets/valores/accesibilidad.webp';
import imgCompromisoSocial from '@/assets/valores/compromiso social.webp';
import imgCalidezHumana from '@/assets/valores/calidez humana.webp';
import imgEficienciaOperativa from '@/assets/valores/eficiencia operativa.webp';
import imgIdentidadNacional from '@/assets/valores/identidad nacional.webp';

export default function InstitucionPage() {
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

  const valores = [
    { title: "Accesibilidad", desc: "Garantizamos el turismo para todos, eliminando barreras y democratizando el descanso.", color: "bg-[#F1D302]/10", image: imgAccesibilidad },
    { title: "Compromiso Social", desc: "Priorizamos el bienestar colectivo sobre cualquier interés, construyendo país desde el servicio.", color: "bg-[#06379E]/10", image: imgCompromisoSocial },
    { title: "Calidez Humana", desc: "Atención cercana y empática que hace sentir a cada beneficiario parte de nuestra familia.", color: "bg-[#D80027]/10", image: imgCalidezHumana },
    { title: "Eficiencia Operativa", desc: "Optimización constante de procesos para brindar la mejor experiencia tecnológica y logística.", color: "bg-[#F1D302]/10", image: imgEficienciaOperativa },
    { title: "Identidad Nacional", desc: "Orgullo profundo por nuestras raíces, promoviendo con pasión las bellezas de Venezuela.", color: "bg-[#06379E]/10", image: imgIdentidadNacional }
  ];

  const DRIVE_LINK = "https://drive.google.com/drive/folders/1E5RRXgq-AxRK4xADrc7ZfjgwS5y_wEMl";

  return (
    <div className="min-h-screen bg-background text-slate-900 selection:bg-[#F1D302]/30 overflow-x-hidden">
      <header 
        className={`fixed top-0 w-full z-[100] bg-white py-4 border-b border-slate-200 h-24 flex items-center transition-transform duration-500 ease-in-out ${
          showHeader ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="w-full px-4 md:px-12 flex items-center justify-between">
          <a href="/" className="relative flex items-center shrink-0 cursor-pointer h-16 md:h-20">
            <div className="relative w-48 md:w-80 h-full flex items-center">
              <Image src={logotipo} alt="Alturia Logo" width={300} height={100} className="object-contain h-full w-auto" />
              <div className="absolute left-[65px] md:left-[110px] top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                <span className="font-dancing-script text-2xl md:text-5xl font-bold tracking-tight leading-none bg-gradient-to-r from-[#F1D302] via-[#06379E] to-[#D80027] bg-clip-text text-transparent drop-shadow-sm">
                  Alturia
                </span>
                <span className="text-[9px] md:text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 whitespace-nowrap mt-1">
                  Viajar bien, Sin complicaciones
                </span>
              </div>
            </div>
          </a>
          
          <div className="flex items-center gap-4">
            <nav className="hidden xl:flex items-center gap-8">
              <a href="/" className="text-[11px] font-black uppercase tracking-widest text-slate-900">Inicio</a>
              
              <div className="relative group py-4">
                <button className="text-[11px] font-black uppercase tracking-widest text-slate-900 flex items-center gap-1">Nosotros <ChevronDown size={12} /></button>
                <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-slate-200 shadow-xl rounded-xl py-2">
                  <a href="/institucion" className="block px-6 py-3 text-[10px] font-bold text-primary">Identidad</a>
                  <a href="/organigrama" className="block px-6 py-3 text-[10px] font-bold text-slate-700">Organigrama</a>
                  <a href="/sedes" className="block px-6 py-3 text-[10px] font-bold text-slate-700">Nuestras Sedes</a>
                </div>
              </div>

              <div className="relative group py-4">
                <button className="text-[11px] font-black uppercase tracking-widest text-slate-900 flex items-center gap-1">Habilidades <ChevronDown size={12} /></button>
                <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-slate-200 shadow-xl rounded-xl py-2">
                  <a href="#tecnicas" className="block px-6 py-3 text-[10px] font-bold text-slate-700 hover:text-primary">Habilidades Técnicas</a>
                  <a href="#blandas" className="block px-6 py-3 text-[10px] font-bold text-slate-700 hover:text-primary">Habilidades Blandas</a>
                </div>
              </div>

              <a href="/inventario" className="text-[11px] font-black uppercase tracking-widest text-slate-900">Inventario</a>

              <a href={DRIVE_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.15em] text-primary hover:text-primary/80 transition-colors">
                <ShieldCheck size={14} /> Soporte Técnico
              </a>
              <a href="#contacto" className="text-[11px] font-black uppercase tracking-widest text-slate-900">Contacto</a>
            </nav>
            <button onClick={() => setIsMobileMenuOpen(true)} className="xl:hidden p-2 text-slate-900"><Menu size={28} /></button>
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
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-950"><X size={32} /></button>
        </div>
        <div className="flex-grow overflow-y-auto p-8 flex flex-col space-y-10 bg-white">
          <nav className="flex flex-col space-y-10">
            <a href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-slate-950 uppercase tracking-tighter border-b-4 border-primary pb-2 w-fit">Inicio</a>
            <div className="space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Nosotros</p>
              <div className="flex flex-col space-y-6 pl-4 border-l-4 border-primary/20">
                <a href="/institucion" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-primary">Identidad</a>
                <a href="/organigrama" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800">Organigrama</a>
                <a href="/sedes" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800">Nuestras Sedes</a>
              </div>
            </div>
            <div className="space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Habilidades</p>
              <div className="flex flex-col space-y-6 pl-4 border-l-4 border-[#F1D302]/20">
                <a href="#tecnicas" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 uppercase tracking-tight">Habilidades Técnicas</a>
                <a href="#blandas" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800 uppercase tracking-tight">Habilidades Blandas</a>
              </div>
            </div>
            
            <a href="/inventario" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-slate-950 uppercase tracking-tighter">Inventario</a>

            <a href={DRIVE_LINK} target="_blank" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-primary uppercase tracking-tight flex items-center gap-2">
              <ShieldCheck size={20} /> Soporte Técnico
            </a>
            <a href="#contacto" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-slate-950 uppercase tracking-tighter">Contacto</a>
          </nav>
        </div>
      </div>

      <main className="pt-32 pb-24 space-y-24 md:space-y-40">
        <section className="max-w-7xl mx-auto px-6 text-center space-y-6">
          <h1 className="text-4xl md:text-8xl font-black tracking-tighter text-slate-950">Nuestra <span className="text-primary">Identidad</span></h1>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
          <p className="text-lg md:text-2xl text-slate-600 max-w-4xl mx-auto font-medium">Descubre los pilares que sustentan nuestra labor en Alturia.</p>
        </section>

        <section className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 text-center lg:text-left">
            <div className="w-full lg:w-3/5 space-y-6">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900">Misión</h2>
              <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-medium">
                En <span className="font-black text-primary">Alturia</span> hacemos que el descanso y la recreación sean fáciles, cómodos y accesibles para los trabajadores del sector público y la comunidad estudiantil.
              </p>
            </div>
            <div className="w-full lg:w-2/5 flex justify-center">
              <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl shadow-2xl">
                <Image src={misionImg} alt="Misión Alturia" fill className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-24 text-center lg:text-left">
            <div className="w-full lg:w-3/5 space-y-6">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900">Visión</h2>
              <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-medium">
                Consolidarnos como la institución de referencia en turismo social en Venezuela, reconocidos por la excelencia operativa y la calidez humana.
              </p>
            </div>
            <div className="w-full lg:w-2/5 flex justify-center">
              <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl shadow-2xl">
                <Image src={visionImg} alt="Visión Alturia" fill className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-7xl font-black text-slate-900">Valores <span className="text-primary">Corporativos</span></h2>
            <p className="text-slate-500 uppercase tracking-[0.4em] text-xs font-black">Nuestra esencia en cada acción</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {valores.map((valor, idx) => (
              <div key={idx} className={`p-8 rounded-[2.5rem] ${valor.color} flex flex-col items-center text-center space-y-6 shadow-xl`}>
                <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden bg-white/50 p-2">
                  <Image src={valor.image} alt={valor.title} fill className="object-cover rounded-2xl" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{valor.title}</h3>
                <p className="text-slate-700 font-medium">{valor.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}