'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import logo from '@/assets/logo.webp';

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);
  
  // Estados para controlar las animaciones repetitivas al hacer scroll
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
      rootMargin: '0px 0px -40px 0px'
    };

    const heroObserver = new IntersectionObserver(([entry]) => {
      setHeroInView(entry.isIntersecting);
    }, observerOptions);

    const statsObserver = new IntersectionObserver(([entry]) => {
      setStatsInView(entry.isIntersecting);
    }, observerOptions);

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
      
      {/* Primera Pantalla (Hero) con Punto de Iluminación en el Lado Derecho */}
      <div className="min-h-screen flex flex-col justify-between relative bg-[#080a0d]">
        {/* Iluminación ambiental lado derecho */}
        <div className="absolute top-1/3 right-0 w-[500px] md:w-[700px] h-[400px] bg-sky-500/10 blur-[130px] pointer-events-none rounded-full -z-0 translate-x-1/4"></div>
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[300px] bg-sky-500/5 blur-[120px] pointer-events-none -z-0"></div>

        <header className="w-full pt-8 pb-4 px-6 md:px-12 lg:px-16 relative z-50 bg-transparent" data-purpose="main-navigation">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            
            {/* Columna Izquierda: Logo */}
            <div className="flex items-center justify-start relative select-none w-96 h-28 overflow-visible">
              <Image 
                src={logo} 
                alt="Onyx Studio Logo" 
                width={420} 
                height={130} 
                className="h-full w-full object-contain object-left scale-125 transition-transform duration-500"
                priority
              />
            </div>

            {/* Columna Central: Menú Centrado Absoluto */}
            <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center space-x-10 text-[14px] font-bold text-slate-300 bg-transparent uppercase tracking-[0.2em]">
              <a className="text-[#38bdf8] hover:text-white transition-colors duration-300" href="#">Inicio</a>
              <a className="hover:text-white transition-colors duration-300" href="#benefits">Nosotros</a>
              <a className="hover:text-white transition-colors duration-300" href="#benefits">Servicios</a>
              <a className="hover:text-white transition-colors duration-300" href="#contact-section">Precios</a>
              <a className="hover:text-white transition-colors duration-300" href="#contact-section">Contacto</a>
            </nav>

            {/* Columna Derecha: Accesos */}
            <div className="flex items-center space-x-8 relative z-10">
              <a className="text-[14px] font-bold text-slate-200 hover:text-white transition-colors uppercase tracking-[0.2em]" href="#">
                Registrarse
              </a>
              <a className="gradient-slate-button text-slate-950 font-bold text-[14px] px-9 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-md shadow-sky-500/10 block uppercase tracking-[0.2em]" href="#">
                Iniciar Sesión
              </a>
            </div>
          </div>
        </header>

        <section className="flex-grow flex flex-col justify-between pt-2 pb-0 px-6 md:px-12 lg:px-16 relative z-10" data-purpose="hero-content">
          <div className="max-w-7xl mx-auto w-full flex-grow flex flex-col justify-between">
            
            {/* Contenedor animado del Titular y el Botón */}
            <div 
              ref={heroRef}
              className="max-w-4xl flex flex-col items-start text-left space-y-6 pt-12"
            >
              <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tighter text-white leading-[1.1] text-left font-sans transform transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${heroInView ? 'opacity-100 translate-x-0 blur-0' : 'opacity-0 -translate-x-16 blur-sm'}`}>
                Automatiza tu negocio <br />
                <span className="gradient-slate-text font-semibold">con software a medida</span>,<br />
                trabaja sin tareas manuales
              </h1>
              
              <p className={`text-slate-400 text-sm sm:text-base font-normal max-w-xl leading-relaxed text-left tracking-wide opacity-90 transform transition-all duration-1000 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${heroInView ? 'opacity-100 translate-x-0 blur-0' : 'opacity-0 -translate-x-12 blur-sm'}`}>
                Onyx Studio desarrolla sistemas para pedidos, citas e inventario. Más tiempo para tu negocio, menos esfuerzo.
              </p>
              
              <div className={`pt-6 transform transition-all duration-1000 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${heroInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
                <a className="inline-flex items-center justify-start pl-9 rounded-full border border-slate-800/80 bg-[#080a0d] hover:border-sky-400/50 transition-all duration-700 group w-80 shadow-2xl relative overflow-hidden h-14" href="#benefits">
                  
                  {/* Fondo azul que inunda el botón */}
                  <div className="absolute inset-0 bg-sky-400 translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] z-0 will-change-transform rounded-full" />
                  
                  {/* Círculo uniforme azul de referencia */}
                  <div className="absolute right-0 top-0 w-14 h-14 bg-sky-400 rounded-full z-10" />

                  {/* Texto del botón */}
                  <span className="relative z-20 text-white group-hover:opacity-0 transition-opacity duration-500 ease-out text-[13px] font-bold tracking-[0.15em] uppercase select-none will-change-opacity">
                    Explorar Soluciones
                  </span>
                  
                  {/* Flecha sincronizada de ida y vuelta continua */}
                  <div className="absolute right-0 top-0 w-14 h-14 flex items-center justify-center text-slate-950 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] z-20 will-change-transform group-hover:-translate-x-[132px]">
                    <svg fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} viewBox="0 0 24 24" width="20">
                      <line x1="5" x2="19" y1="12" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>

                </a>
              </div>
            </div>

            {/* Estadísticas pegadas al borde inferior con animación integrada de scroll */}
            <div 
              ref={statsRef}
              className={`w-full max-w-7xl grid grid-cols-3 gap-6 sm:gap-10 border-t border-slate-800/80 pt-8 pb-10 mt-auto transform transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${statsInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
            >
              <div className="text-left">
                <div className="text-2xl sm:text-4xl font-bold gradient-slate-text tracking-tighter">150<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">+</span></div>
                <p className="text-gray-400 text-[10px] sm:text-xs font-bold mt-1 uppercase tracking-[0.2em]">Sistemas desplegados</p>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-4xl font-bold gradient-slate-text tracking-tighter">99.9<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">%</span></div>
                <p className="text-gray-400 text-[10px] sm:text-xs font-bold mt-1 uppercase tracking-[0.2em]">Uptime garantizado</p>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-4xl font-bold gradient-slate-text tracking-tighter">40<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">%</span></div>
                <p className="text-gray-400 text-[10px] sm:text-xs font-bold mt-1 uppercase tracking-[0.2em]">Ahorro operativo</p>
              </div>
            </div>

          </div>
        </section>
      </div>

      {/* Sección de Beneficios con Punto de Iluminación en el Lado Izquierdo */}
      <section className="py-24 px-6 md:px-12 lg:px-16 relative bg-[#080a0d]" id="benefits">
        {/* Iluminación ambiental lado izquierdo */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/10 blur-[140px] pointer-events-none rounded-full -z-0 -translate-x-1/3"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-[#38bdf8] font-bold text-xs md:text-sm tracking-[0.25em] uppercase mb-4">¿Por Qué Elegirnos?</p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white font-sans">
              Beneficios de nuestro programa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-[#11141a]/60 border border-white/5 rounded-[2rem] p-10 flex flex-col justify-between min-h-[320px] transition-all duration-500 hover:scale-[1.02] hover:border-sky-500/20">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-tight">Garantía de Resultados</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Optimizamos tus flujos de trabajo con software que realmente funciona, o ajustamos hasta lograrlo.</p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-800/50 flex items-center justify-between text-[10px] font-bold text-sky-400 uppercase tracking-widest">
                <span>Saber más</span>
                <span>→</span>
              </div>
            </div>
            
            {/* Card 2 (Highlighted Gradient) */}
            <div className="bg-gradient-to-br from-sky-400 to-blue-600 rounded-[2rem] p-10 flex flex-col justify-between min-h-[320px] transition-all duration-500 hover:scale-[1.02] shadow-[0_0_50px_-10px_rgba(56,189,248,0.25)]">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mb-4 leading-tight">Pagos Flexibles</h3>
                <p className="text-slate-900 text-sm leading-relaxed font-medium">Modelos de inversión adaptados al tamaño de tu negocio y retorno de inversión claro.</p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-950/20 flex items-center justify-between text-[10px] font-bold text-slate-950 uppercase tracking-widest">
                <span>Saber más</span>
                <span>→</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#11141a]/60 border border-white/5 rounded-[2rem] p-10 flex flex-col justify-between min-h-[320px] transition-all duration-500 hover:scale-[1.02] hover:border-sky-500/20">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-tight">Arquitectura Cloud</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Sistemas escalables y seguros en la nube para que nunca te detengas por fallos técnicos.</p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-800/50 flex items-center justify-between text-[10px] font-bold text-sky-400 uppercase tracking-widest">
                <span>Saber más</span>
                <span>→</span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-[#11141a]/60 border border-white/5 rounded-[2rem] p-10 flex flex-col justify-between min-h-[320px] transition-all duration-500 hover:scale-[1.02] hover:border-sky-500/20">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-tight">Soporte Continuo</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Acompañamiento técnico 24/7 tras el despliegue para asegurar que todo fluya correctamente.</p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-800/50 flex items-center justify-between text-[10px] font-bold text-sky-400 uppercase tracking-widest">
                <span>Saber más</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Contacto con Punto de Iluminación en el Lado Derecho */}
      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-16 bg-[#080a0d] relative" id="contact-section">
        {/* Iluminación ambiental lado derecho */}
        <div className="absolute bottom-1/4 right-0 w-[550px] h-[550px] bg-sky-500/10 blur-[150px] pointer-events-none rounded-full -z-0 translate-x-1/3"></div>

        <div className="max-w-7xl mx-auto rounded-[2.5rem] bg-[#0f131a] border border-slate-800/80 p-8 sm:p-14 lg:p-16 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-6 text-[10px] text-slate-500 mb-12 font-bold uppercase tracking-[0.3em]">
                  <a className="hover:text-sky-300 transition-colors" href="#">Términos</a>
                  <span className="text-slate-700">|</span>
                  <a className="hover:text-sky-300 transition-colors" href="#">Privacidad</a>
                </div>
                <div className="grid grid-cols-2 gap-12 mb-10 text-xs sm:text-sm">
                  <div className="flex flex-col space-y-4 font-bold text-slate-400 uppercase tracking-[0.2em]">
                    <a className="hover:text-white transition-colors" href="#">Inicio</a>
                    <a className="hover:text-white transition-colors" href="#">Nosotros</a>
                    <a className="hover:text-white transition-colors" href="#">Servicios</a>
                    <a className="hover:text-white transition-colors" href="#">Contacto</a>
                  </div>
                  <div className="flex flex-col space-y-4 font-bold text-slate-400 uppercase tracking-[0.2em]">
                    <a className="hover:text-sky-300 transition-colors" href="#">LinkedIn</a>
                    <a className="hover:text-sky-300 transition-colors" href="#">Instagram</a>
                    <a className="hover:text-sky-300 transition-colors" href="#">Twitter</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8 tracking-tight font-sans">
                ¡Comienza Hoy!
              </h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-4 text-xs sm:text-sm text-white focus:outline-none focus:border-sky-400 transition-colors" placeholder="Nombre Completo" required type="text" />
                <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-4 text-xs sm:text-sm text-white focus:outline-none focus:border-sky-400 transition-colors" placeholder="Correo Electrónico" required type="email" />
                <div className="relative">
                  <select defaultValue="" className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-4 text-xs sm:text-sm text-slate-400 focus:outline-none focus:border-sky-400 transition-colors appearance-none">
                    <option disabled value="">Selecciona tu interés</option>
                    <option value="software">Software a Medida</option>
                    <option value="automation">Automatización de Procesos</option>
                    <option value="consultancy">Consultoría Técnica</option>
                  </select>
                </div>
                <textarea className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-4 text-xs sm:text-sm text-white focus:outline-none focus:border-sky-400 transition-colors resize-none" placeholder="Tu mensaje" rows={4}></textarea>
                <button className="w-full gradient-slate-button text-slate-950 font-bold py-4 rounded-xl transition-all shadow-lg shadow-sky-500/25 uppercase tracking-[0.2em] text-xs sm:text-sm" type="submit">
                  Enviar Solicitud
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full py-8 px-6 md:px-12 text-right bg-[#080a0d]">
        <span className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.3em]">© 2026 Onyx Studio. Todos los derechos reservados.</span>
      </footer>
    </div>
  );
}
