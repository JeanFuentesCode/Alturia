'use client';

import { Search, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import heroImage from '@/assets/Inicio.webp';
import { useState } from 'react';

export default function HomePage() {
  const [activeItem, setActiveItem] = useState('Inicio');

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-yellow-500 selection:text-black font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/5">
        <div className="max-w-[98%] mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex flex-col select-none">
            <span className="text-base md:text-lg font-medium tracking-tighter leading-none">ONYX</span>
            <span className="text-[6px] md:text-[7px] tracking-[0.4em] text-gray-500 font-medium -mt-0.5 ml-0.5">STUDIO</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-8 text-[10px] font-normal tracking-[0.2em] uppercase">
              {['Servicios', 'Trabajos', 'Agencia', 'Contacto'].map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveItem(item);
                  }}
                  className="group relative py-1 transition-colors duration-300"
                >
                  <span className={`relative z-10 transition-colors duration-300 ${activeItem === item ? 'text-yellow-700' : 'text-white'}`}>
                    {item}
                  </span>
                  <span className={`absolute bottom-0 left-0 h-[1.5px] bg-yellow-700 transition-all duration-300 ${activeItem === item ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </a>
              ))}
            </div>
            <div className="flex items-center space-x-6">
              <button className="text-gray-400 hover:text-white transition-colors" aria-label="Buscar en el sitio">
                <Search size={14} />
              </button>
              <button className="gold-gradient-bg text-black text-[9px] font-medium uppercase tracking-[0.15em] px-5 py-2 rounded-full hover:scale-105 transition-transform">
                Cotizar Proyecto
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        
        {/* Background Image Container with Animation */}
        <div className="absolute inset-0 w-full h-full z-10 overflow-hidden">
          <div className="absolute inset-0 w-full h-full animate-in fade-in zoom-in-105 duration-1000 ease-out fill-mode-both">
            <Image 
              src={heroImage}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-right-bottom"
              alt="Onyx Studio Background"
              priority
              quality={90}
            />
          </div>
          {/* Gradiente optimizado: se desvanece antes para no opacar la imagen a la derecha */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-11 pointer-events-none"></div>
        </div>

        {/* Foreground Content */}
        <div className="max-w-[98%] mx-auto w-full px-6 relative z-20 -mt-20">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-medium tracking-tighter leading-[1.1] uppercase">
              <span className="gold-gradient-text block">Diseñamos el futuro</span>
              <span className="text-white block">Digital de tu empresa.</span>
            </h1>
            
            <div className="space-y-3 max-w-xl">
              <p className="text-xs md:text-sm font-normal text-white/90 leading-tight">
                Ingeniería de software a medida y arquitectura digital escalable.
              </p>
              <p className="text-gray-400 text-[10px] md:text-xs font-normal leading-relaxed opacity-80 max-w-xs">
                Transformamos procesos complejos en experiencias fluidas. Tu negocio, siempre en crecimiento.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button className="gold-gradient-bg text-black font-medium text-[9px] uppercase tracking-[0.2em] px-6 py-3 rounded-full flex items-center justify-center space-x-3 hover:opacity-90 transition-all group">
                <span>Cotizar Proyecto</span>
                <ArrowRight size={12} strokeWidth={2} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="border border-white/20 text-white font-medium text-[9px] uppercase tracking-[0.2em] px-6 py-3 rounded-full hover:bg-white/5 backdrop-blur-sm transition-colors">
                Conoce el método
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
