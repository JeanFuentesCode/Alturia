'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Package
} from 'lucide-react';

import logotipo from '@/assets/logotipo.webp';
import mapaSedesImg from '@/assets/sedes/sedes.png';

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

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const tricolorColors = ["#F1D302", "#06379E", "#D80027"];
  const DRIVE_LINK = "https://drive.google.com/drive/folders/1E5RRXgq-AxRK4xADrc7ZfjgwS5y_wEMl";

  const sedes = [
    { id: "caracas", name: "Distrito Capital", type: "Sede Principal", desc: "Ubicada en el corazón de la capital, nuestra sede principal coordina las operaciones nacionales y lidera los proyectos de innovación tecnológica.", image: imgCaracas },
    { id: "merida", name: "Mérida", type: "Sede Regional", desc: "Desde los Andes venezolanos, nos especializamos en el turismo de montaña y aventura, promoviendo la riqueza cultural de la región.", image: imgMerida },
    { id: "nueva-esparta", name: "Nueva Esparta", type: "Sede Regional", desc: "En la Perla del Caribe, gestionamos planes vacacionales en la Isla de Margarita, Coche y Cubagua.", image: imgNuevaEsparta },
    { id: "bolivar", name: "Bolívar", type: "Sede Regional", desc: "Puerta de entrada a la majestuosidad de la Gran Sabana y los tepuyes, fomentando un turismo consciente.", image: imgBolivar }
  ];

  return (
    <div className="min-h-screen bg-background text-slate-900 selection:bg-[#F1D302]/30 overflow-x-hidden">
      <header 
        className={`fixed top-0 w-full z-[100] bg-white py-4 border-b h-24 flex items-center transition-transform duration-500 ${
          showHeader ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="w-full px-4 md:px-12 flex items-center justify-between">
          <a href="/" className="relative flex items-center h-16 md:h-20">
            <div className="relative w-48 md:w-80 h-full flex items-center">
              <Image src={logotipo} alt="Alturia Logo" width={240} height={80} className="object-contain h-full w-auto" />
              <div className="absolute left-[50px] md:left-[80px] top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                <span className="font-dancing-script text-xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-[#F1D302] via-[#06379E] to-[#D80027] bg-clip-text text-transparent drop-shadow-sm">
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
                <button className="flex items-center gap-1 text-[11px] font-black uppercase tracking-[0.15em] text-primary transition-colors">
                  Nosotros
                  <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-slate-200 shadow-xl rounded-2xl overflow-hidden py-2 animate-in fade-in slide-in-from-top-2">
                  <a href="/institucion" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors">Identidad</a>
                  <a href="/organigrama" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors">Organigrama</a>
                  <a href="/sedes" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-primary hover:bg-slate-50 transition-colors">Nuestras Sedes</a>
                </div>
              </div>

              <div className="relative group py-4">
                <button className="flex items-center gap-1 text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 hover:text-primary transition-colors">
                  Habilidades
                  <ChevronDown size={12} className="group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-slate-200 shadow-xl rounded-2xl overflow-hidden py-2 animate-in fade-in slide-in-from-top-2">
                  <a href="#tecnicas" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors">Habilidades Técnicas</a>
                  <a href="#blandas" className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors">Habilidades Blandas</a>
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
        <div className="flex items-center justify-between p-6 border-b h-24 bg-white shrink-0">
          <div className="flex items-center h-16">
            <Image src={logotipo} alt="Alturia Logo" width={180} height={50} className="object-contain h-full w-auto" />
            <span className="font-dancing-script text-xl font-bold ml-2 bg-gradient-to-r from-[#F1D302] via-[#06379E] to-[#D80027] bg-clip-text text-transparent">Alturia</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-950"><X size={32} /></button>
        </div>
        <div className="p-8 flex flex-col space-y-10 flex-grow bg-white overflow-y-auto">
          <nav className="flex flex-col space-y-10">
            <a href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-slate-950 uppercase tracking-tighter border-b-4 border-primary pb-2 w-fit">Inicio</a>
            <div className="space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Nosotros</p>
              <div className="flex flex-col space-y-6 pl-4 border-l-4 border-primary/20">
                <a href="/institucion" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800">Identidad</a>
                <a href="/organigrama" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800">Organigrama</a>
                <a href="/sedes" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-primary">Nuestras Sedes</a>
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

      <main className="pt-32 pb-16 space-y-24">
        <section className="max-w-7xl mx-auto px-6 text-center space-y-6">
          <h1 className="text-4xl md:text-8xl font-black tracking-tighter text-slate-950">Presencia <span className="text-primary">Nacional</span></h1>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
        </section>

        <section className="max-w-7xl mx-auto px-6 flex justify-center">
           <Image src={mapaSedesImg} alt="Mapa Alturia" width={1200} height={800} className="max-w-full h-auto" priority />
        </section>

        <section className="max-w-7xl mx-auto px-6 space-y-24 pt-10">
          {sedes.map((sede, idx) => (
            <div key={sede.id} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-10`}>
              <div className="w-full lg:w-3/5 space-y-6 text-center lg:text-left">
                <div className="flex flex-col items-center lg:items-start">
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 relative inline-block mx-auto lg:mx-0">
                    {sede.name}
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-full h-1" style={{ backgroundColor: tricolorColors[idx % 3] }}></span>
                  </h2>
                </div>
                <p className="text-base md:text-xl text-slate-700 leading-relaxed font-medium">
                  {sede.desc}
                </p>
              </div>
              <div className="w-full lg:w-2/5 flex justify-center">
                <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden rounded-[2.5rem] shadow-2xl group border-8 border-white">
                  <Image src={sede.image} alt={sede.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 border-4 pointer-events-none rounded-[2rem]" style={{ borderColor: tricolorColors[idx % 3] + '40' }}></div>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}