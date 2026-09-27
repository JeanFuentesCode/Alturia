'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);
  
  // Estados para controlar las animaciones al hacer scroll
  const [heroInView, setHeroInView] = useState(false);
  const [statsInView, setStatsInView] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const handleIntersect = (setInView: (val: boolean) => void) => (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        setInView(entry.isIntersecting);
      });
    };

    const heroObserver = new IntersectionObserver(handleIntersect(setHeroInView), observerOptions);
    const statsObserver = new IntersectionObserver(handleIntersect(setStatsInView), observerOptions);

    if (heroRef.current) heroObserver.observe(heroRef.current);
    if (statsRef.current) statsObserver.observe(statsRef.current);

    return () => {
      heroObserver.disconnect();
      statsObserver.disconnect();
    };
  }, [isMounted]);

  if (!isMounted) return <div className="min-h-screen bg-[#080a0d]" />;

  return (
    <div className="min-h-screen flex flex-col bg-[#080a0d] text-white selection:bg-[#38bdf8] selection:text-black relative overflow-x-hidden font-sans">
      
      {/* Seccion Hero */}
      <div className="min-h-screen flex flex-col justify-between relative bg-[#080a0d]">
        {/* Iluminación ambiental */}
        <div className="absolute top-1/4 right-0 w-[500px] md:w-[800px] h-[500px] bg-sky-500/10 blur-[150px] pointer-events-none rounded-full -z-0 translate-x-1/4"></div>
        <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-sky-500/5 blur-[120px] pointer-events-none -z-0 -translate-x-1/4"></div>

        <header className="w-full pt-10 pb-4 px-6 md:px-12 lg:px-16 relative z-50 bg-transparent" data-purpose="main-navigation">
          <div className="max-w-7xl mx-auto flex items-center justify-between relative">
            
            {/* Logo - Flex 1 para empujar al centro */}
            <div className="flex-1 flex items-center justify-start z-10">
              <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
                <div className="w-8 h-8 bg-sky-400 rounded-lg rotate-12"></div>
                <span className="text-white">ONYX</span>
                <span className="text-sky-400">STUDIO</span>
              </div>
            </div>

            {/* Menú Centrado Absoluto */}
            <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center space-x-10 text-[13px] font-bold text-slate-300 bg-transparent uppercase tracking-[0.2em] z-0">
              <a className="text-[#38bdf8] hover:text-white transition-colors duration-300" href="#">Inicio</a>
              <a className="hover:text-white transition-colors duration-300" href="#benefits">Nosotros</a>
              <a className="hover:text-white transition-colors duration-300" href="#benefits">Servicios</a>
              <a className="hover:text-white transition-colors duration-300" href="#contact-section">Precios</a>
            </nav>

            {/* Accesos - Flex 1 para empujar al centro */}
            <div className="flex-1 flex items-center justify-end space-x-6 md:space-x-8 z-10">
              <a className="text-[13px] font-bold text-slate-200 hover:text-white transition-colors uppercase tracking-[0.2em] whitespace-nowrap" href="#">
                Registrarse
              </a>
              <a className="gradient-slate-button text-slate-950 font-bold text-[13px] px-8 py-3.5 rounded-full transition-all duration-300 hover:scale-105 shadow-md shadow-sky-500/10 block uppercase tracking-[0.2em] whitespace-nowrap" href="#">
                Iniciar Sesión
              </a>
            </div>
          </div>
        </header>

        <section className="flex-grow flex flex-col justify-center px-6 md:px-12 lg:px-16 relative z-10 mt-[-5vh]" data-purpose="hero-content">
          <div className="max-w-7xl mx-auto w-full">
            
            <div 
              ref={heroRef}
              className="max-w-4xl flex flex-col items-start text-left space-y-8"
            >
              <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-medium tracking-tighter text-white leading-[1] text-left transform transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${heroInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
                Automatiza tu negocio <br />
                <span className="gradient-slate-text font-bold">con software a medida</span>,<br />
                trabaja sin tareas manuales
              </h1>
              
              <p className={`text-slate-400 text-base sm:text-lg font-normal max-w-xl leading-relaxed text-left tracking-wide opacity-90 transform transition-all duration-1000 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${heroInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
                Onyx Studio desarrolla sistemas para pedidos, citas e inventario. Más tiempo para tu negocio, menos esfuerzo.
              </p>
              
              <div className={`pt-4 transform transition-all duration-1000 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${heroInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                <a className="inline-flex items-center justify-start pl-9 rounded-full border border-slate-800/80 bg-[#080a0d] hover:border-sky-400/50 transition-colors duration-700 group w-80 shadow-2xl relative overflow-hidden h-14" href="#benefits">
                  <div className="absolute inset-0 bg-sky-400 translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] z-0 will-change-transform rounded-full" />
                  <div className="absolute right-0 top-0 w-14 h-14 bg-sky-400 rounded-full z-10" />
                  <span className="relative z-20 text-white group-hover:opacity-0 transition-opacity duration-500 ease-out text-[13px] font-bold tracking-[0.15em] uppercase select-none will-change-opacity">
                    Explorar Soluciones
                  </span>
                  <div className="absolute right-0 top-0 w-14 h-14 flex items-center justify-center text-slate-950 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] z-20 will-change-transform group-hover:-translate-x-[132px]">
                    <svg fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} viewBox="0 0 24 24" width="20">
                      <line x1="5" x2="19" y1="12" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                </a>
              </div>
            </div>

            {/* Estadísticas */}
            <div 
              ref={statsRef}
              className={`w-full max-w-7xl grid grid-cols-3 gap-6 sm:gap-10 border-t border-slate-800/80 pt-12 pb-16 mt-20 transform transition-all duration-1000 delay-400 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${statsInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
            >
              <div className="text-left">
                <div className="text-2xl sm:text-5xl font-bold gradient-slate-text tracking-tighter">150<span className="text-xl sm:text-3xl align-top ml-0.5 text-sky-400">+</span></div>
                <p className="text-gray-400 text-[10px] sm:text-xs font-bold mt-2 uppercase tracking-[0.2em]">Sistemas desplegados</p>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-5xl font-bold gradient-slate-text tracking-tighter">99.9<span className="text-xl sm:text-3xl align-top ml-0.5 text-sky-400">%</span></div>
                <p className="text-gray-400 text-[10px] sm:text-xs font-bold mt-2 uppercase tracking-[0.2em]">Uptime garantizado</p>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-5xl font-bold gradient-slate-text tracking-tighter">40<span className="text-xl sm:text-3xl align-top ml-0.5 text-sky-400">%</span></div>
                <p className="text-gray-400 text-[10px] sm:text-xs font-bold mt-2 uppercase tracking-[0.2em]">Ahorro operativo</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Sección de Beneficios */}
      <section className="py-24 px-6 md:px-12 lg:px-16 relative bg-[#080a0d]" id="benefits">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 blur-[150px] pointer-events-none rounded-full -z-0 -translate-x-1/3"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <p className="text-sky-400 font-bold text-xs md:text-sm tracking-[0.3em] uppercase mb-4">¿Por Qué Elegirnos?</p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white font-sans">
              Potenciamos tu crecimiento
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#11141a]/60 border border-white/5 rounded-[2.5rem] p-10 flex flex-col justify-between min-h-[320px] transition-all duration-500 hover:scale-[1.02] hover:border-sky-500/20">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-tight">Garantía Real</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Optimizamos tus flujos con software que realmente funciona desde el primer día.</p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-800/50 flex items-center justify-between text-[10px] font-bold text-sky-400 uppercase tracking-widest">
                <span>Detalles</span>
                <span>→</span>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-sky-400 to-blue-600 rounded-[2.5rem] p-10 flex flex-col justify-between min-h-[320px] transition-all duration-500 hover:scale-[1.02] shadow-[0_0_50px_-10px_rgba(56,189,248,0.3)]">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mb-4 leading-tight">Pagos Flexibles</h3>
                <p className="text-slate-900 text-sm leading-relaxed font-semibold">Modelos de inversión escalables adaptados a la realidad de tu negocio.</p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-950/20 flex items-center justify-between text-[10px] font-bold text-slate-950 uppercase tracking-widest">
                <span>Conocer más</span>
                <span>→</span>
              </div>
            </div>

            <div className="bg-[#11141a]/60 border border-white/5 rounded-[2.5rem] p-10 flex flex-col justify-between min-h-[320px] transition-all duration-500 hover:scale-[1.02] hover:border-sky-500/20">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-tight">Nube Segura</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Sistemas escalables en la nube para que nunca te detengas por fallos técnicos.</p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-800/50 flex items-center justify-between text-[10px] font-bold text-sky-400 uppercase tracking-widest">
                <span>Infraestructura</span>
                <span>→</span>
              </div>
            </div>

            <div className="bg-[#11141a]/60 border border-white/5 rounded-[2.5rem] p-10 flex flex-col justify-between min-h-[320px] transition-all duration-500 hover:scale-[1.02] hover:border-sky-500/20">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-tight">Soporte 24/7</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Acompañamiento técnico continuo tras el despliegue para asegurar el éxito.</p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-800/50 flex items-center justify-between text-[10px] font-bold text-sky-400 uppercase tracking-widest">
                <span>Contacto</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Contacto */}
      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-16 bg-[#080a0d] relative" id="contact-section">
        <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-sky-500/10 blur-[150px] pointer-events-none rounded-full -z-0 translate-x-1/3"></div>

        <div className="max-w-7xl mx-auto rounded-[3rem] bg-[#0f131a] border border-slate-800/80 p-8 sm:p-14 lg:p-20 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8 tracking-tighter">Hablemos de tu próximo gran proyecto.</h2>
                <div className="grid grid-cols-2 gap-12 text-xs sm:text-sm">
                  <div className="flex flex-col space-y-4 font-bold text-slate-400 uppercase tracking-[0.2em]">
                    <a className="hover:text-white transition-colors" href="#">Proyectos</a>
                    <a className="hover:text-white transition-colors" href="#">Servicios</a>
                    <a className="hover:text-white transition-colors" href="#">Equipo</a>
                  </div>
                  <div className="flex flex-col space-y-4 font-bold text-slate-400 uppercase tracking-[0.2em]">
                    <a className="hover:text-sky-400 transition-colors" href="#">LinkedIn</a>
                    <a className="hover:text-sky-400 transition-colors" href="#">Instagram</a>
                  </div>
                </div>
              </div>
              <div className="mt-20">
                <span className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.3em]">© 2026 Onyx Studio.</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors" placeholder="Nombre" required type="text" />
                  <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors" placeholder="Empresa" required type="text" />
                </div>
                <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors" placeholder="Correo Electrónico" required type="email" />
                <textarea className="w-full bg-[#161a22] border border-slate-700/80 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors resize-none" placeholder="Cuéntanos tu idea..." rows={5}></textarea>
                <button className="w-full gradient-slate-button text-slate-950 font-bold py-5 rounded-2xl transition-all shadow-xl shadow-sky-500/20 uppercase tracking-[0.2em] text-sm" type="submit">
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full py-12 px-6 md:px-12 text-center md:text-right bg-[#080a0d]">
        <span className="text-[10px] text-slate-700 font-bold uppercase tracking-[0.3em]">Diseñamos el futuro pixel a pixel. Todos los derechos reservados.</span>
      </footer>
    </div>
  );
}
