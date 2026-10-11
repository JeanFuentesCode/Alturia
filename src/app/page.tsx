'use client';

import { Search, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import heroImage from '@/assets/Inicio.webp';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-yellow-500 selection:text-black font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 solid-nav">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col select-none">
            <span className="text-2xl font-black tracking-tighter leading-none">ONYX</span>
            <span className="text-[10px] tracking-[0.4em] text-gray-500 font-bold -mt-1 ml-0.5">STUDIO</span>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            <div className="flex space-x-8 text-[11px] font-bold tracking-[0.2em] text-gray-400 uppercase">
              <a href="#" className="hover:text-white transition-colors">Servicios</a>
              <a href="#" className="hover:text-white transition-colors">Trabajos</a>
              <a href="#" className="hover:text-white transition-colors">Agencia</a>
              <a href="#" className="hover:text-white transition-colors">Contacto</a>
            </div>
            <div className="flex items-center space-x-6">
              <button className="text-gray-400 hover:text-white transition-colors">
                <Search size={18} />
              </button>
              <button className="gold-gradient-bg text-black text-[11px] font-black uppercase tracking-[0.15em] px-8 py-3 rounded-full hover:scale-105 transition-transform">
                Cotizar Proyecto
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden min-h-screen flex items-center bg-[#000000]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          
          {/* Left Content */}
          <div className="relative z-10 flex flex-col space-y-8">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.05] uppercase">
              <span className="gold-gradient-text">Diseñamos el futuro</span>
              <br />
              <span className="text-white">digital de tu empresa.</span>
            </h1>
            
            <div className="space-y-4 max-w-lg">
              <p className="text-lg font-bold text-gray-200">
                Ingeniería de software a medida. Arquitectura digital escalable.
              </p>
              <p className="text-gray-400 text-base leading-relaxed">
                Transformamos procesos complejos en experiencias fluidas. Tu negocio, siempre en crecimiento.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button className="gold-gradient-bg text-black font-black text-xs uppercase tracking-widest px-8 py-5 rounded-full flex items-center justify-center space-x-3 hover:gap-5 transition-all group">
                <span>Cotizar Proyecto</span>
                <ArrowRight size={16} strokeWidth={3} />
              </button>
              
              <button className="border-2 border-white/20 text-white font-black text-xs uppercase tracking-widest px-8 py-5 rounded-full hover:bg-white/5 transition-colors">
                Conoce el método
              </button>
            </div>
          </div>

          {/* Right Content - Visual Hero Image */}
          <div className="relative aspect-square flex items-center justify-center">
            {/* Glow Effect Background - Sutil para no romper el negro absoluto */}
            <div className="absolute inset-0 bg-yellow-500/5 blur-[120px] rounded-full pointer-events-none" />
            
            {/* Image Container */}
            <div className="w-full h-full relative group">
              <div className="w-full h-full relative transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                <Image 
                  src={heroImage}
                  fill
                  className="object-contain"
                  alt="Onyx Studio Hero Showcase"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer info indicator */}
      <div className="fixed bottom-8 left-8 z-50">
        <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer group">
          <span className="text-[10px] font-bold group-hover:scale-110 transition-transform">4</span>
        </div>
      </div>
    </div>
  );
}
