'use client';

import { Search, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import heroImage from '@/assets/Inicio.webp';

export default function HomePage() {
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
            <div className="flex space-x-8 text-[9px] font-medium tracking-[0.2em] text-white uppercase">
              {['Servicios', 'Trabajos', 'Agencia', 'Contacto'].map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  className="relative py-1 group transition-colors duration-300"
                >
                  <span className="relative z-10 group-hover:text-yellow-600 transition-colors duration-300">{item}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-yellow-700 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
            <div className="flex items-center space-x-6">
              <button className="text-gray-400 hover:text-white transition-colors">
                <Search size={14} />
              </button>
              <button className="gold-gradient-bg text-black text-[8px] font-medium uppercase tracking-[0.15em] px-4 py-1.5 rounded-full hover:scale-105 transition-transform">
                Cotizar Proyecto
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        
        {/* Background Image - Anclada a la derecha y abajo */}
        <div className="absolute inset-0 w-full h-full z-10 overflow-hidden">
          <div className="absolute inset-0 w-full h-full translate-x-[4%]">
            <Image 
              src={heroImage}
              fill
              className="object-cover object-right-bottom"
              alt="Onyx Studio Background"
              priority
            />
          </div>
          {/* Overlay gradiente */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-11"></div>
        </div>

        {/* Foreground Content */}
        <div className="max-w-[98%] mx-auto w-full px-6 relative z-20">
          <div className="max-w-xl space-y-4">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium tracking-tighter leading-[1.1] uppercase">
              <span className="gold-gradient-text block">Diseñamos el</span>
              <span className="gold-gradient-text block">futuro digital</span>
              <span className="text-white block">de tu empresa.</span>
            </h1>
            
            <div className="space-y-2 max-w-sm">
              <p className="text-[10px] md:text-xs font-medium text-white/90 leading-tight">
                Ingeniería de software a medida. <br />
                Arquitectura digital escalable.
              </p>
              <p className="text-gray-400 text-[8px] leading-relaxed opacity-80 max-w-xs">
                Transformamos procesos complejos en experiencias fluidas. Tu negocio, siempre en crecimiento y a la vanguardia tecnológica.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button className="gold-gradient-bg text-black font-medium text-[8px] uppercase tracking-[0.2em] px-5 py-2.5 rounded-full flex items-center justify-center space-x-3 hover:opacity-90 transition-all group">
                <span>Cotizar Proyecto</span>
                <ArrowRight size={10} strokeWidth={2} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="border border-white/20 text-white font-medium text-[8px] uppercase tracking-[0.2em] px-5 py-2.5 rounded-full hover:bg-white/5 backdrop-blur-sm transition-colors">
                Conoce el método
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
