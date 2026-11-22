
'use client';

import React from 'react';
import Image from 'next/image';
import { ChevronLeft, Landmark, Target, Eye } from 'lucide-react';
import logotipo from '@/assets/logotipo.webp';

export default function InstitucionPage() {
  return (
    <div className="min-h-screen bg-background text-slate-900">
      {/* Header Minimalista */}
      <header className="h-20 border-b border-slate-200 flex items-center px-6 md:px-12 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <a href="/" className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-[11px] hover:translate-x-[-4px] transition-transform">
          <ChevronLeft size={18} />
          Volver al Inicio
        </a>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-20 space-y-32">
        {/* Hero de Institución */}
        <section className="text-center space-y-8">
          <div className="inline-flex items-center gap-6 mb-8">
            <div className="relative w-40 h-20">
              <Image 
                src={logotipo} 
                alt="Alturia" 
                fill 
                className="object-contain"
              />
            </div>
            <div className="h-16 w-px bg-slate-300"></div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
              Nuestra <span className="text-primary">Institución</span>
            </h1>
          </div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            La Fundación Nacional por el Turismo Social — Alturia es el pilar fundamental para el desarrollo de un turismo inclusivo y humano en Venezuela.
          </p>
        </section>

        {/* Pilares */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="bg-white p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <Landmark size={32} />
            </div>
            <h2 className="text-2xl font-black text-slate-900">Propósito</h2>
            <p className="text-slate-600 leading-relaxed">
              Garantizar el derecho al descanso y la recreación para trabajadores públicos y estudiantes venezolanos, rompiendo las barreras económicas del turismo convencional.
            </p>
          </div>

          <div className="bg-white p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-6">
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
              <Target size={32} />
            </div>
            <h2 className="text-2xl font-black text-slate-900">Misión</h2>
            <p className="text-slate-600 leading-relaxed">
              Promover el desarrollo sustentable de las comunidades receptoras a través de un turismo responsable que valore la identidad nacional y la calidez humana.
            </p>
          </div>

          <div className="bg-white p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-6">
            <div className="w-16 h-16 bg-slate-900/10 rounded-2xl flex items-center justify-center text-slate-900">
              <Eye size={32} />
            </div>
            <h2 className="text-2xl font-black text-slate-900">Visión</h2>
            <p className="text-slate-600 leading-relaxed">
              Ser la institución líder en Venezuela reconocida por su eficiencia tecnológica y compromiso social, transformando cada viaje en una oportunidad de bienestar integral.
            </p>
          </div>
        </div>

        {/* Texto Institucional Largo */}
        <section className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-4xl space-y-8">
            <h3 className="text-3xl font-black tracking-tight">Compromiso con la Nación</h3>
            <p className="text-slate-300 text-lg leading-relaxed">
              En Alturia, entendemos que el turismo no es un lujo, sino una necesidad para la salud mental y el fortalecimiento de lazos sociales. Nuestra gestión se enfoca en optimizar recursos para que cada bolívar invertido se traduzca en una sonrisa y un recuerdo inolvidable para el pueblo venezolano.
            </p>
            <div className="flex items-center gap-4 text-primary font-black uppercase tracking-widest text-xs">
              <span>Eficiencia</span>
              <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
              <span>Transparencia</span>
              <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
              <span>Solidaridad</span>
            </div>
          </div>
          {/* Decoración sutil */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full -mr-48 -mt-48"></div>
        </section>
      </main>

      <footer className="py-12 border-t border-slate-200 text-center">
        <p className="text-[11px] text-slate-500 font-black uppercase tracking-[0.3em]">
          Fundación Nacional por el Turismo Social — Alturia 2024
        </p>
      </footer>
    </div>
  );
}
