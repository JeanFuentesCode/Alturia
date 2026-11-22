
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  FolderOpen,
  ChevronDown,
  MapPin,
  Menu,
  X
} from 'lucide-react';

import logotipo from '@/assets/logotipo.webp';
import unetiLogo from '@/assets/uneti.png';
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
        <div className="w-full px-6 flex items-center justify-between">
          <a href="/" className="relative flex items-center h-16 md:h-20">
            <Image src={logotipo} alt="Alturia Logo" width={240} height={80} className="object-contain h-full w-auto" />
            <span className="font-dancing-script text-2xl font-bold text-primary ml-2">Alturia</span>
          </a>
          <button onClick={() => setIsMobileMenuOpen(true)} className="xl:hidden p-2 text-slate-900"><Menu size={28} /></button>
        </div>
      </header>

      {/* Full Screen Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-[9999] flex flex-col transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b h-24">
          <div className="flex items-center h-16">
            <Image src={logotipo} alt="Alturia Logo" width={180} height={50} className="object-contain h-full w-auto" />
            <span className="font-dancing-script text-xl font-bold ml-2 text-primary">Alturia</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-900"><X size={32} /></button>
        </div>
        <div className="p-8 flex flex-col space-y-6 flex-grow bg-white overflow-y-auto">
          <a href="/" className="text-2xl font-black text-slate-950 uppercase tracking-tighter">Inicio</a>
          <a href="/institucion" className="text-2xl font-black text-slate-950 uppercase tracking-tighter">Identidad</a>
          <a href="/sedes" className="text-2xl font-black text-primary uppercase tracking-tighter">Nuestras Sedes</a>
          <a href="#contacto" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-black text-slate-950 uppercase tracking-tighter">Contacto</a>
        </div>
      </div>

      <main className="pt-32 pb-16 space-y-24">
        <section className="max-w-7xl mx-auto px-6 text-center space-y-6">
          <h1 className="text-4xl md:text-8xl font-black tracking-tighter text-slate-950">Presencia <span className="text-primary">Nacional</span></h1>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
        </section>

        <section className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <div className="w-full space-y-8 flex flex-col items-center">
            <h3 className="text-xl md:text-2xl font-black uppercase tracking-widest text-center">Nuestra Red Nacional</h3>
            <Image src={mapaSedesImg} alt="Mapa Alturia" className="max-w-full h-auto" priority />
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 space-y-24 pt-10">
          {sedes.map((sede, idx) => (
            <div key={sede.id} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-10`}>
              <div className="w-full lg:w-3/5 space-y-6 text-center lg:text-left">
                <h2 className="text-4xl md:text-6xl font-black text-slate-900 relative inline-block">
                  {sede.name}
                  <span className="absolute -bottom-2 left-0 w-full h-1" style={{ backgroundColor: tricolorColors[idx % 3] }}></span>
                </h2>
                <p className="text-base md:text-xl text-slate-700 font-medium">{sede.desc}</p>
              </div>
              <div className="w-full lg:w-2/5 flex justify-center">
                <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl shadow-2xl">
                  <Image src={sede.image} alt={sede.name} fill className="object-cover" />
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
