'use client';

import { Search, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import heroImage from '@/assets/Inicio.webp';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-yellow-500 selection:text-black font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col select-none">
            <span className="text-xl md:text-2xl font-black tracking-tighter leading-none">ONYX</span>
            <span className="text-[8px] md:text-[10px] tracking-[0.4em] text-gray-500 font-bold -mt-1 ml-0.5">STUDIO</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6 text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase">
              <a href="#" className="hover:text-white transition-colors">Servicios</a>
              <a href="#" className="hover:text-white transition-colors">Trabajos</a>
              <a href="#" className="hover:text-white transition-colors">Agencia</a>
              <a href="#" className="hover:text-white transition-colors">Contacto</a>
            </div>
            <div className="flex items-center space-x-6">
              <button className="text-gray-400 hover:text-white transition-colors">
                <Search size={18} />
              </button>
              <button className="gold-gradient-bg text-black text-[10px] font-black uppercase tracking-[0.15em] px-6 py-2.5 rounded-full hover:scale-105 transition-transform shadow-lg shadow-yellow-500/10">
                Cotizar Proyecto
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-20">
          
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col space-y-6 md:space-y-8 py-12 lg:py-0">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] uppercase">
              <span className="gold-gradient-text block">Diseñamos el</span>
              <span className="gold-gradient-text block">futuro digital</span>
              <span className="text-white block">de tu empresa.</span>
            </h1>
            
            <div className="space-y-4 max-w-xl">
              <p className="text-lg md:text-xl font-bold text-gray-200">
                Ingeniería de software a medida. Arquitectura digital escalable.
              </p>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                Transformamos procesos complejos en experiencias fluidas. Tu negocio, siempre en crecimiento y a la vanguardia tecnológica.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="gold-gradient-bg text-black font-black text-[10px] md:text-xs uppercase tracking-[0.2em] px-8 py-5 rounded-full flex items-center justify-center space-x-3 hover:gap-5 transition-all group shadow-xl shadow-yellow-500/20">
                <span>Cotizar Proyecto</span>
                <ArrowRight size={16} strokeWidth={3} />
              </button>
              
              <button className="border border-white/20 text-white font-black text-[10px] md:text-xs uppercase tracking-[0.2em] px-8 py-5 rounded-full hover:bg-white/5 transition-colors">
                Conoce el método
              </button>
            </div>
          </div>
        </div>

        {/* Right Content - Visual Hero Image (Background layer) */}
        <div className="absolute right-0 bottom-0 w-full lg:w-[60%] h-full pointer-events-none z-10 flex items-end justify-end">
          <div className="relative w-full h-[80%] lg:h-[90%] transform translate-x-[15%] lg:translate-x-[20%] lg:scale-[1.4] origin-bottom-right">
            <Image 
              src={heroImage}
              fill
              className="object-contain object-bottom"
              alt="Onyx Studio Hero Showcase"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />
          </div>
        </div>
      </section>

      {/* Stats Section / Footer Info */}
      <div className="absolute bottom-10 left-6 md:left-12 z-30 hidden md:block">
        <div className="flex items-center space-x-8 text-gray-500">
          <div className="flex flex-col">
            <span className="text-white font-black text-xl">01</span>
            <span className="text-[8px] uppercase tracking-[0.3em] font-bold">Concepto</span>
          </div>
          <div className="w-12 h-px bg-white/10"></div>
          <div className="flex flex-col opacity-30">
            <span className="font-black text-xl">02</span>
            <span className="text-[8px] uppercase tracking-[0.3em] font-bold">Diseño</span>
          </div>
          <div className="flex flex-col opacity-30">
            <span className="font-black text-xl">03</span>
            <span className="text-[8px] uppercase tracking-[0.3em] font-bold">Software</span>
          </div>
        </div>
      </div>
    </div>
  );
}
