
'use client';

import { Search, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import heroImage from '@/assets/Inicio.webp';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-yellow-500 selection:text-black font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 solid-nav bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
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
              <button className="gold-gradient-bg text-black text-[11px] font-black uppercase tracking-[0.15em] px-8 py-3 rounded-full hover:scale-105 transition-transform shadow-lg shadow-yellow-500/10">
                Cotizar Proyecto
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center bg-[#000000]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full px-6 relative">
          
          {/* Left Content - Layered on TOP */}
          <div className="flex flex-col space-y-8 py-20 lg:py-0 relative z-20">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] uppercase">
              <span className="gold-gradient-text">Diseñamos el futuro</span>
              <br />
              <span className="text-white">digital de tu empresa.</span>
            </h1>
            
            <div className="space-y-4 max-w-lg">
              <p className="text-xl font-bold text-gray-200">
                Ingeniería de software a medida. Arquitectura digital escalable.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Transformamos procesos complejos en experiencias fluidas. Tu negocio, siempre en crecimiento.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button className="gold-gradient-bg text-black font-black text-xs uppercase tracking-[0.2em] px-10 py-6 rounded-full flex items-center justify-center space-x-3 hover:gap-6 transition-all group shadow-xl shadow-yellow-500/20">
                <span>Cotizar Proyecto</span>
                <ArrowRight size={18} strokeWidth={3} />
              </button>
              
              <button className="border-2 border-white/10 text-white font-black text-xs uppercase tracking-[0.2em] px-10 py-6 rounded-full hover:bg-white/5 transition-colors">
                Conoce el método
              </button>
            </div>
          </div>

          {/* Right Content - Visual Hero Image (Large, Behind, and Shifted Right) */}
          <div className="absolute right-0 bottom-0 w-full lg:w-3/4 h-screen flex items-end justify-end pointer-events-none z-10 overflow-visible">
            <div className="w-full h-full relative transition-transform duration-1000 ease-out lg:scale-[2.4] lg:translate-x-[20%] lg:translate-y-[5%] origin-bottom-right">
              <Image 
                src={heroImage}
                fill
                className="object-contain object-bottom lg:object-right-bottom"
                alt="Onyx Studio Hero Showcase"
                sizes="100vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer info indicator */}
      <div className="fixed bottom-8 left-8 z-50">
        <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center text-gray-500 hover:text-white hover:border-white/30 transition-all cursor-pointer group bg-black/50 backdrop-blur-sm">
          <span className="text-[10px] font-black group-hover:scale-110 transition-transform">04</span>
        </div>
      </div>
    </div>
  );
}
