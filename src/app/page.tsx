'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import logoImg from '@/assets/logo.webp';

export default function HomePage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#080a0d] text-white selection:bg-[#38bdf8] selection:text-black relative overflow-hidden">
      {/* Luz de seguimiento del mouse (Spotlight Effect) */}
      {isMounted && (
        <div 
          className="fixed pointer-events-none z-50 w-[600px] h-[600px] rounded-full opacity-40 blur-[100px] transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)',
            left: `${mousePos.x - 300}px`,
            top: `${mousePos.y - 300}px`,
          }}
        />
      )}

      {/* Header: Anclado arriba (no fixed) */}
      <header className="w-full py-6 px-6 md:px-12 lg:px-16 relative z-50 bg-transparent" data-purpose="main-navigation">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <Link className="relative flex items-center group shrink-0" href="/">
            {/* Destello de luz detrás del logo */}
            <div className="absolute inset-0 bg-sky-500/30 blur-2xl rounded-full scale-150 opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <Image 
              src={logoImg} 
              alt="Onyx Logo" 
              width={100} 
              height={100} 
              className="relative object-contain drop-shadow-[0_0_15px_rgba(56,189,248,0.4)]"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium">
            <Link className="gradient-slate-text font-semibold transition-colors duration-200" href="#">Inicio</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#benefits">Nosotros</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#benefits">Servicios</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#how-it-works">Soluciones</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#contact-section">Precios</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#">Blog</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#contact-section">Contacto</Link>
          </nav>

          <div className="flex items-center space-x-6">
            <Link className="text-sm font-semibold text-white hover:text-sky-300 transition-colors" href="#">Registrarse</Link>
            <Link className="gradient-slate-button hover:opacity-95 text-slate-950 font-bold text-sm px-7 py-2.5 rounded-full transition-all duration-300 shadow-md shadow-sky-500/20" href="#">
              Iniciar Sesión
            </Link>
          </div>

        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-grow flex items-center pt-4 pb-16 md:pb-24 lg:pb-28 px-6 md:px-12 lg:px-16 relative" data-purpose="hero-content">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] md:w-[850px] h-[350px] bg-sky-500/10 blur-[140px] pointer-events-none -z-0"></div>
        <div className="max-w-7xl mx-auto w-full z-10">
          <div className="max-w-3xl flex flex-col items-start text-left space-y-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15] text-left">
              Automatiza tu negocio <br />
              <span className="gradient-slate-text font-semibold">con software a medida</span>, trabaja sin tareas manuales
            </h1>
            <p className="text-gray-300 text-base sm:text-lg font-normal max-w-2xl leading-relaxed text-left">
              Onyx Studio desarrolla sistemas para pedidos, citas e inventario. Más tiempo para tu negocio, menos esfuerzo.
            </p>
            <div className="pt-2">
              <Link className="inline-flex items-center justify-between pl-7 pr-2 py-2 rounded-full border border-slate-700/80 bg-slate-950/70 backdrop-blur hover:border-slate-500 transition-all duration-300 group shadow-lg shadow-sky-950/40" href="#benefits">
                <span className="text-white text-sm sm:text-base font-semibold mr-5">Explorar Soluciones</span>
                <span className="w-10 h-10 rounded-full gradient-slate-button flex items-center justify-center text-slate-950 font-bold group-hover:scale-105 transition-transform duration-200">
                  <svg fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 24 24" width="18">
                    <line x1="5" x2="19" y1="12" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </span>
              </Link>
            </div>

            <div className="pt-10 w-full max-w-2xl grid grid-cols-3 gap-6 sm:gap-10 border-t border-slate-800/80">
              <div className="text-left">
                <div className="text-2xl sm:text-4xl font-extrabold gradient-slate-text tracking-tight">
                  150<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">+</span>
                </div>
                <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">Proyectos exitosos</p>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-4xl font-extrabold gradient-slate-text tracking-tight">
                  99<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">%</span>
                </div>
                <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">Uptime garantizado</p>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-4xl font-extrabold gradient-slate-text tracking-tight">
                  50<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">+</span>
                </div>
                <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">Clientes felices</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-20 px-6 md:px-12 lg:px-16 relative bg-[#090c10] border-t border-slate-900" id="benefits">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-sky-600/5 blur-[150px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sky-400 font-semibold text-sm md:text-base tracking-wider uppercase">¿Por Qué Elegirnos?</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-3">
              Impulsa tu Eficiencia
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                  Software a la<br />Medida Exacta
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Desarrollamos herramientas que se adaptan a tus procesos, no al revés. Escalabilidad total.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <svg fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="14">
                  <line x1="5" x2="19" y1="12" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                  Automatización de<br />Procesos
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Elimina tareas repetitivas y errores humanos con sistemas inteligentes de gestión.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <svg fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="14">
                  <line x1="5" x2="19" y1="12" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                  Integración de<br />Sistemas
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Conectamos tus bases de datos, CRMs y apps externas en un solo ecosistema fluido.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <svg fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="14">
                  <line x1="5" x2="19" y1="12" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                  Soporte Técnico<br />Prioritario
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Tu negocio no se detiene. Contamos con ingenieros listos para asistirte en cualquier momento.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <svg fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="14">
                  <line x1="5" x2="19" y1="12" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#06080b] relative" id="contact-section">
        <div className="max-w-7xl mx-auto rounded-3xl bg-[#0f131a] border border-slate-800/80 p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 blur-[120px] pointer-events-none"></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 relative z-10">
            
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-8 font-medium">
                  <Link className="hover:text-sky-300 transition-colors" href="#">Términos y Condiciones</Link>
                  <span className="text-slate-600">|</span>
                  <Link className="hover:text-sky-300 transition-colors" href="#">Aviso de Privacidad</Link>
                </div>
                <div className="grid grid-cols-2 gap-8 mb-8 text-sm">
                  <div className="flex flex-col space-y-3 font-medium text-slate-300">
                    <Link className="hover:text-white transition-colors" href="#">Inicio</Link>
                    <Link className="hover:text-white transition-colors" href="#">Nosotros</Link>
                    <Link className="hover:text-white transition-colors" href="#">Servicios</Link>
                    <Link className="hover:text-white transition-colors" href="#">Soluciones</Link>
                    <Link className="hover:text-white transition-colors" href="#">Precios</Link>
                    <Link className="hover:text-white transition-colors" href="#">Blog</Link>
                    <Link className="hover:text-white transition-colors" href="#">Contacto</Link>
                  </div>
                  <div className="flex flex-col space-y-3 font-medium text-slate-300">
                    <Link className="hover:text-sky-300 transition-colors" href="#">Facebook</Link>
                    <Link className="hover:text-sky-300 transition-colors" href="#">Instagram</Link>
                    <Link className="hover:text-sky-300 transition-colors" href="#">Twitter / X</Link>
                    <Link className="hover:text-sky-300 transition-colors" href="#">LinkedIn</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-end">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
                ¡Hablemos de tu Proyecto!
              </h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors" placeholder="Nombre Completo" required type="text" />
                </div>
                <div>
                  <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors" placeholder="Correo Electrónico" required type="email" />
                </div>
                <div>
                  <textarea className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors resize-none" placeholder="Cuéntanos sobre tu necesidad de automatización" rows={3}></textarea>
                </div>
                <div className="pt-2">
                  <button className="w-full gradient-slate-button hover:opacity-95 text-slate-950 font-bold py-3.5 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 group cursor-pointer" type="submit">
                    <span>Enviar Solicitud</span>
                    <svg fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="16" className="group-hover:translate-x-1 transition-transform">
                      <line x1="5" x2="19" y1="12" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full py-5 px-6 md:px-12 text-right border-t border-slate-900 bg-[#06080b]">
        <span className="text-xs text-slate-500 font-normal">Onyx © 2026. Todos los derechos reservados.</span>
      </footer>
    </div>
  );
}
