'use client';

import { Search, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import heroImage from '@/assets/Inicio.webp';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-yellow-500 selection:text-black font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-[98%] mx-auto px-4 h-20 flex items-center justify-between">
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
      <section className="relative h-screen flex items-center overflow-hidden pt-20">
        <div className="max-w-[98%] mx-auto w-full pl-2 pr-4 grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-20 h-full items-center">
          
          {/* Left Content - Centrado verticalmente para estar al nivel de la imagen */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-8 z-20">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[0.9] uppercase max-w-2xl">
              <span className="gold-gradient-text block">Diseñamos el</span>
              <span className="gold-gradient-text block">futuro digital</span>
              <span className="text-white block">de tu empresa.</span>
            </h1>
            
            <div className="space-y-4 max-w-lg">
              <p className="text-lg md:text-xl font-bold text-white leading-tight">
                Ingeniería de software a medida. Arquitectura digital escalable.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed opacity-60">
                Transformamos procesos complejos en experiencias fluidas. Tu negocio, siempre en crecimiento y a la vanguardia tecnológica.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button className="gold-gradient-bg text-black font-black text-[10px] uppercase tracking-[0.2em] px-10 py-5 rounded-full flex items-center justify-center space-x-3 hover:shadow-[0_0_40px_rgba(234,179,8,0.25)] transition-all group">
                <span>Cotizar Proyecto</span>
                <ArrowRight size={16} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="border border-white/20 text-white font-black text-[10px] uppercase tracking-[0.2em] px-10 py-5 rounded-full hover:bg-white/5 transition-colors">
                Conoce el método
              </button>
            </div>
          </div>
        </div>

        {/* Right Content - Desplazado hacia abajo y con mayor altura para recortar el espacio interno y tocar el piso */}
        <div className="absolute right-0 -bottom-20 w-full lg:w-[70%] h-[125%] pointer-events-none z-10 flex items-end justify-end">
          <div className="relative w-full h-full">
            <Image 
              src={heroImage}
              fill
              className="object-contain object-bottom object-right"
              alt="Onyx Studio Hero Showcase"
              sizes="(max-width: 1024px) 100vw, 70vw"
              priority
            />
          </div>
        </div>
      </section>
    </div>
  );
}
