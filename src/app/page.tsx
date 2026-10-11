'use client';

import { Search, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import heroImage from '@/assets/Inicio.webp';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-yellow-500 selection:text-black font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-[95%] mx-auto px-4 h-20 flex items-center justify-between">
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
        <div className="max-w-[95%] mx-auto w-full px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-20">
          
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col space-y-8 py-12 lg:py-0">
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] uppercase max-w-3xl">
              <span className="gold-gradient-text block">Diseñamos el</span>
              <span className="gold-gradient-text block">futuro digital</span>
              <span className="text-white block">de tu empresa.</span>
            </h1>
            
            <div className="space-y-6 max-w-lg">
              <p className="text-lg md:text-xl font-bold text-white leading-tight">
                Ingeniería de software a medida. Arquitectura digital escalable.
              </p>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed opacity-80">
                Transformamos procesos complejos en experiencias fluidas. Tu negocio, siempre en crecimiento y a la vanguardia tecnológica.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <button className="gold-gradient-bg text-black font-black text-[11px] md:text-xs uppercase tracking-[0.2em] px-10 py-5 rounded-full flex items-center justify-center space-x-3 hover:shadow-[0_0_30px_rgba(234,179,8,0.3)] transition-all group">
                <span>Cotizar Proyecto</span>
                <ArrowRight size={18} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="border border-white/20 text-white font-black text-[11px] md:text-xs uppercase tracking-[0.2em] px-10 py-5 rounded-full hover:bg-white/5 transition-colors">
                Conoce el método
              </button>
            </div>
          </div>
        </div>

        {/* Right Content - Hero Image adjusted to bottom and slightly detached from right */}
        <div className="absolute right-[2%] bottom-0 w-full lg:w-[65%] h-full pointer-events-none z-10 flex items-end justify-end">
          <div className="relative w-full h-[85%] lg:h-[95%] transform translate-x-[5%]">
            <Image 
              src={heroImage}
              fill
              className="object-contain object-bottom object-right"
              alt="Onyx Studio Hero Showcase"
              sizes="(max-width: 1024px) 100vw, 65vw"
              priority
            />
          </div>
        </div>
      </section>
    </div>
  );
}
