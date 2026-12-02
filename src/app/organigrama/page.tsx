'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  ChevronDown,
  Menu,
  X,
  ShieldCheck
} from 'lucide-react';

import logotipo from '@/assets/logotipo.webp';

export default function OrganigramaPage() {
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

  const ORGANIGRAMA_EMBED_LINK = "https://drive.google.com/file/d/1u64M1lO_pRdFZzXSltZaFWkGzfy4XWsg/preview";
  const DRIVE_LINK = "https://drive.google.com/drive/folders/1E5RRXgq-AxRK4xADrc7ZfjgwS5y_wEMl";

  return (
    <div className="min-h-screen bg-background text-slate-900 selection:bg-[#F1D302]/30 overflow-x-hidden">
      <header 
        className={`fixed top-0 w-full z-[100] bg-white py-4 border-b border-slate-200 h-24 flex items-center transition-transform duration-500 ease-in-out ${
          showHeader ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="w-full px-4 md:px-12 flex items-center justify-between">
          <a href="/" className="relative flex items-center h-16 md:h-20">
            <div className="relative w-48 md:w-80 h-full flex items-center">
              <Image src={logotipo} alt="Alturia Logo" width={300} height={100} className="object-contain h-full w-auto" />
              <div className="absolute left-[65px] md:left-[110px] top-1/2 -translate-y-1/2 flex flex-col pointer-events-none items-start">
                <span className="font-dancing-script text-2xl md:text-5xl font-bold tracking-tight leading-none bg-gradient-to-r from-[#F1D302] via-[#06379E] to-[#D80027] bg-clip-text text-transparent drop-shadow-sm">
                  Alturia
                </span>
                <span className="text-[7px] md:text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500 whitespace-nowrap mt-1">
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
                  <a href="/institucion" className="block px-6 py-3 text-[10px] font-bold text-slate-700">Identidad</a>
                  <a href="/organigrama" className="block px-6 py-3 text-[10px] font-bold text-primary">Organigrama</a>
                  <a href="/sedes" className="block px-6 py-3 text-[10px] font-bold text-slate-700">Nuestras Sedes</a>
                </div>
              </div>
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
        <div className="flex items-center justify-between p-6 border-b h-24 bg-white">
          <div className="flex items-center h-16">
            <Image src={logotipo} alt="Alturia Logo" width={180} height={50} className="object-contain h-full w-auto" />
            <span className="font-dancing-script text-xl font-bold ml-2 bg-gradient-to-r from-[#F1D302] via-[#06379E] to-[#D80027] bg-clip-text text-transparent">Alturia</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-950"><X size={32} /></button>
        </div>
        <div className="p-8 flex flex-col space-y-8 flex-grow bg-white overflow-y-auto">
          <nav className="flex flex-col space-y-8">
            <a href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-slate-950 uppercase tracking-tighter border-b-4 border-primary pb-2 w-fit">Inicio</a>
            <div className="space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Nosotros</p>
              <div className="flex flex-col space-y-6 pl-4 border-l-4 border-primary/20">
                <a href="/institucion" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800">Identidad</a>
                <a href="/organigrama" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-primary">Organigrama</a>
                <a href="/sedes" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-slate-800">Nuestras Sedes</a>
              </div>
            </div>
            <a href={DRIVE_LINK} target="_blank" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-primary uppercase tracking-tight flex items-center gap-2">
              <ShieldCheck size={20} /> Soporte Técnico
            </a>
            <a href="#contacto" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black text-slate-950 uppercase tracking-tighter">Contacto</a>
          </nav>
        </div>
      </div>

      <main className="pt-32 pb-24">
        <section className="max-w-7xl mx-auto px-6 text-center space-y-6 mb-12">
          <h1 className="text-4xl md:text-8xl font-black tracking-tighter text-slate-950">Estructura <span className="text-primary">Organizativa</span></h1>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
        </section>

        <section className="max-w-[95rem] mx-auto px-4">
          <div className="relative w-full aspect-[3/4] md:aspect-[16/10] bg-white rounded-[2.5rem] overflow-hidden border border-slate-300 shadow-2xl">
            <iframe src={ORGANIGRAMA_EMBED_LINK} className="w-full h-full border-none"></iframe>
          </div>
        </section>
      </main>
    </div>
  );
}
