
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  FolderOpen,
  ChevronDown,
  Download,
  Maximize2,
  Menu,
  X
} from 'lucide-react';

import logotipo from '@/assets/logotipo.webp';
import unetiLogo from '@/assets/uneti.png';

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

  const DRIVE_LINK = "https://drive.google.com/drive/folders/1E5RRXgq-AxRK4xADrc7ZfjgwS5y_wEMl";
  const ORGANIGRAMA_EMBED_LINK = "https://drive.google.com/file/d/1u64M1lO_pRdFZzXSltZaFWkGzfy4XWsg/preview";

  return (
    <div className="min-h-screen bg-background text-slate-900 selection:bg-[#F1D302]/30 overflow-x-hidden">
      <header 
        className={`fixed top-0 w-full z-[100] bg-white py-4 border-b border-slate-200 h-24 flex items-center transition-transform duration-500 ease-in-out ${
          showHeader ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="w-full px-6 md:px-12 flex items-center justify-between">
          <a href="/" className="relative flex items-center h-16 md:h-20">
            <Image src={logotipo} alt="Alturia Logo" width={300} height={100} className="object-contain h-full w-auto" />
            <span className="font-dancing-script text-2xl md:text-4xl font-bold text-primary ml-2">Alturia</span>
          </a>
          <div className="flex items-center gap-4">
            <nav className="hidden xl:flex items-center gap-6">
              <a href="/" className="text-[11px] font-black uppercase tracking-widest text-slate-900">Inicio</a>
              <a href="/institucion" className="text-[11px] font-black uppercase tracking-widest text-slate-900">Nosotros</a>
              <a href="#contacto" className="text-[11px] font-black uppercase tracking-widest text-slate-900">Contacto</a>
            </nav>
            <button onClick={() => setIsMobileMenuOpen(true)} className="xl:hidden p-2 text-slate-900"><Menu size={28} /></button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-[9999] flex flex-col transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b h-24">
          <div className="flex items-center h-16">
            <Image src={logotipo} alt="Alturia Logo" width={200} height={60} className="object-contain h-full w-auto" />
            <span className="font-dancing-script text-2xl font-bold ml-2 text-primary">Alturia</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-900"><X size={32} /></button>
        </div>
        <div className="p-8 flex flex-col space-y-6 bg-white flex-grow overflow-y-auto">
          <a href="/" className="text-2xl font-black text-slate-950 uppercase tracking-tighter">Inicio</a>
          <a href="/institucion" className="text-2xl font-black text-slate-950 uppercase tracking-tighter">Identidad</a>
          <a href="/organigrama" className="text-2xl font-black text-primary uppercase tracking-tighter">Organigrama</a>
          <a href="/sedes" className="text-2xl font-black text-slate-950 uppercase tracking-tighter">Nuestras Sedes</a>
        </div>
      </div>

      <main className="pt-32 pb-24">
        <section className="max-w-7xl mx-auto px-6 text-center space-y-6 mb-12">
          <h1 className="text-4xl md:text-8xl font-black tracking-tighter text-slate-950">Estructura <span className="text-primary">Organizativa</span></h1>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
        </section>

        <section className="max-w-[90rem] mx-auto px-4">
          <div className="flex flex-col gap-8">
            <div className="relative w-full aspect-[3/4] md:aspect-[16/10] bg-white/40 backdrop-blur-sm rounded-[2.5rem] overflow-hidden border border-slate-300 shadow-inner">
              <iframe src={ORGANIGRAMA_EMBED_LINK} className="w-full h-full border-none"></iframe>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
