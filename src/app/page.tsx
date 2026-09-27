'use client';

import { useState, useEffect, useRef } from 'react';

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        containerRef.current.style.setProperty('--mouse-x', `${e.clientX}px`);
        containerRef.current.style.setProperty('--mouse-y', `${e.clientY}px`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="min-h-screen flex flex-col justify-between bg-[#080a0d] text-white selection:bg-[#38bdf8] selection:text-black relative overflow-hidden"
      style={{
        '--mouse-x': '-999px',
        '--mouse-y': '-999px',
      } as React.CSSProperties}
    >
      {/* Luz de seguimiento de mouse de alto rendimiento con CSS variables */}
      {isMounted && (
        <div 
          className="fixed pointer-events-none z-30 w-[750px] h-[750px] rounded-full opacity-75 blur-[100px] will-change-transform"
          style={{
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(96, 165, 250, 0.08) 50%, transparent 75%)',
            transform: 'translate3d(calc(var(--mouse-x) - 375px), calc(var(--mouse-y) - 375px), 0)',
          }}
        />
      )}

      {/* BEGIN: MainHeader (Anclado estático al inicio de la página, sin perseguir) */}
      <header className="w-full py-7 px-6 md:px-12 lg:px-16 relative z-50 bg-transparent" data-purpose="main-navigation">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo: Onyx con destello azul parpadeante de alta intensidad y mayor tamaño */}
          <a className="relative flex items-center gap-3.5 text-3xl font-extrabold tracking-tight text-white group" href="#">
            <div className="absolute inset-0 bg-sky-500/40 blur-3xl rounded-full scale-175 opacity-90 animate-pulse pointer-events-none"></div>
            
            <span className="inline-flex items-center justify-center relative z-10 transform scale-125">
              <svg fill="none" height="32" viewBox="0 0 34 26" width="40" xmlns="http://www.w3.org/2000/svg">
                <rect fill="#38bdf8" height="9" rx="1.5" width="9" x="0" y="3"></rect>
                <rect fill="#60a5fa" fill-opacity="0.8" height="9" rx="1.5" width="9" x="11" y="3"></rect>
                <rect fill="#94a3b8" height="9" rx="1.5" width="9" x="6" y="14"></rect>
              </svg>
            </span>
            <span className="text-3xl font-black tracking-tight text-white font-sans relative z-10">Onyx</span>
          </a>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium">
            <a className="gradient-slate-text font-semibold transition-colors duration-200" href="#">Inicio</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#benefits">Nosotros</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#benefits">Bootcamp / Servicios</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#how-it-works">Mentores</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#contact-section">Precios</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#">Blog</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#contact-section">Contacto</a>
          </nav>

          {/* Right Auth Actions */}
          <div className="flex items-center space-x-6">
            <a className="text-sm font-semibold text-white hover:text-sky-300 transition-colors" href="#">Registrarse</a>
            <a className="gradient-slate-button hover:opacity-95 text-slate-950 font-bold text-sm px-7 py-2.5 rounded-full transition-all duration-300 shadow-md shadow-sky-500/20" href="#">
              Iniciar Sesión
            </a>
          </div>
        </div>
      </header>
      {/* END: MainHeader */}

      {/* BEGIN: HeroSection (Texto más arriba, limpio y elevado) */}
      <section className="flex-grow flex items-center pt-2 pb-16 md:pb-24 lg:pb-28 px-6 md:px-12 lg:px-16 relative" data-purpose="hero-content">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] md:w-[850px] h-[350px] bg-sky-500/10 blur-[140px] pointer-events-none -z-0"></div>
        <div className="max-w-7xl mx-auto w-full z-10">
          <div className="max-w-3xl flex flex-col items-start text-left space-y-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15] text-left">
              Automatiza tu negocio <br />
              <span className="gradient-slate-text font-display">con software a medida</span>, trabaja sin tareas manuales
            </h1>
            <p className="text-gray-300 text-base sm:text-lg font-normal max-w-2xl leading-relaxed text-left">
              Onyx Studio desarrolla sistemas para pedidos, citas e inventario. Más tiempo para tu negocio, menos esfuerzo.
            </p>
            
            {/* Botón con animación interactiva avanzada de la flecha que se expande hacia adelante cubriendo el botón */}
            <div className="pt-2">
              <a className="inline-flex items-center justify-between pl-7 pr-2 py-2 rounded-full border border-slate-700/80 bg-slate-950/70 backdrop-blur hover:border-slate-400 transition-all duration-300 group shadow-lg shadow-sky-950/40 relative overflow-hidden" href="#benefits">
                <span className="text-white text-sm sm:text-base font-semibold mr-5 select-none z-10 group-hover:opacity-20 transition-opacity duration-300">Explorar Programas</span>
                <span className="w-10 h-10 rounded-full gradient-slate-button flex items-center justify-center text-slate-950 font-bold transition-all duration-500 overflow-hidden relative z-20 group-hover:w-[220px] group-hover:rounded-full group-hover:absolute group-hover:right-1 group-hover:left-1 group-hover:mx-auto">
                  <svg 
                    fill="none" 
                    height="18" 
                    stroke="currentColor" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="3" 
                    viewBox="0 0 24 24" 
                    width="18"
                    className="transform transition-all duration-300 group-hover:scale-[1.9] group-hover:translate-x-6 group-hover:opacity-0 absolute"
                  >
                    <line x1="5" x2="19" y1="12" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                  {/* Flecha magnificada que señala firmemente el camino al expandirse */}
                  <svg 
                    fill="none" 
                    height="22" 
                    stroke="currentColor" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="3.5" 
                    viewBox="0 0 24 24" 
                    width="22"
                    className="transform transition-all duration-500 opacity-0 -translate-x-12 group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-125 absolute text-slate-950"
                  >
                    <line x1="3" x2="21" y1="12" y2="12"></line>
                    <polyline points="13 4 21 12 13 20"></polyline>
                  </svg>
                </span>
              </a>
            </div>

            {/* Estadísticas adaptadas */}
            <div className="pt-10 w-full max-w-2xl grid grid-cols-3 gap-6 sm:gap-10 border-t border-slate-800/80">
              <div className="text-left">
                <div className="text-2xl sm:text-4xl font-extrabold gradient-slate-text tracking-tight font-display">150<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">+</span></div>
                <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">Sistemas desplegados</p>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-4xl font-extrabold gradient-slate-text tracking-tight font-display">99.9<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">%</span></div>
                <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">Uptime de automatización</p>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-4xl font-extrabold gradient-slate-text tracking-tight font-display">40<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">%</span></div>
                <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">Ahorro en tiempo manual</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END: HeroSection */}

      {/* BEGIN: Section 1 - Benefits */}
      <section className="py-20 px-6 md:px-12 lg:px-16 relative bg-[#090c10] border-t border-slate-900/60" id="benefits">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-sky-600/5 blur-[150px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sky-400 font-semibold text-sm md:text-base tracking-wider uppercase">¿Por Qué Elegirnos?</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-3 font-display">
              Beneficios de nuestro programa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug font-display">
                  Garantía de Empleo o<br />Devolución de Dinero
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Obtén apoyo completo de colocación laboral con nuestros socios o te devolvemos tu dinero, ¡garantizado!
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <span className="text-sm font-bold">→</span>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug font-display">
                  Opciones de Pago<br />Flexibles
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Elige un plan de financiamiento adaptado a tus necesidades y comienza a estudiar sin preocupaciones financieras.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <span className="text-sm font-bold">→</span>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug font-display">
                  Formación Técnica de<br />Alto Rendimiento
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Domina habilidades de programación en alta demanda con proyectos prácticos guiados por líderes técnicos.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <span className="text-sm font-bold">→</span>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug font-display">
                  Acceso Exclusivo a<br />Eventos y Red
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Accede sin coste a talleres especializados, masterclasses privadas y a nuestra amplia red alumni internacional.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <span className="text-sm font-bold">→</span>
              </div>
            </div>
          </div>

          {/* Cómo Funciona */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-8" id="how-it-works">
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl group">
                <img 
                  alt="Estudiantes colaborando y programando juntos" 
                  className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90" 
                  src="https://picsum.photos/seed/project1/600/400" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090c10] via-transparent to-transparent"></div>
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-sky-400 animate-pulse shrink-0"></span>
                    <span className="text-xs font-semibold text-slate-200">Sistemas inteligentes en vivo &amp; mentoría 1 a 1</span>
                  </div>
                  <span className="text-xs text-sky-400 font-bold shrink-0">Soporte 24/7</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 lg:pl-6">
              <p className="text-sky-400 font-semibold text-sm tracking-wider uppercase">¿Cómo Funciona?</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-[1.15] font-display">
                Tu camino hacia una estructura automatizada
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Sigue nuestra metodología estructurada desde el análisis inicial de tus procesos manuales hasta el lanzamiento del software con acompañamiento continuo.
              </p>

              <div className="space-y-4 pt-3">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 font-bold text-sm flex items-center justify-center shrink-0">01</div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Mapeo de requerimientos operativos</h4>
                    <p className="text-slate-400 text-xs mt-0.5">Identificamos cuellos de botella en pedidos, inventario o flujos de citas.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 font-bold text-sm flex items-center justify-center shrink-0">02</div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Desarrollo y Pruebas Beta</h4>
                    <p className="text-slate-400 text-xs mt-0.5">Creamos tu plataforma a medida garantizando estabilidad técnica y facilidad de uso.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 font-bold text-sm flex items-center justify-center shrink-0">03</div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Despliegue y Optimización Absoluta</h4>
                    <p className="text-slate-400 text-xs mt-0.5">Tu negocio comienza a operar solo, liberando tiempo valioso de tu equipo.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END: Section 1 */}

      {/* BEGIN: Section 2 - Formulario */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#06080b] relative" id="contact-section">
        <div className="max-w-7xl mx-auto rounded-3xl bg-[#0f131a] border border-slate-800/80 p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 blur-[120px] pointer-events-none"></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 relative z-10">
            
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-8 font-medium">
                  <a className="hover:text-sky-300 transition-colors" href="#">Términos y Condiciones</a>
                  <span className="text-slate-600">|</span>
                  <a className="hover:text-sky-300 transition-colors" href="#">Aviso de Privacidad</a>
                </div>
                
                <div className="grid grid-cols-2 gap-8 mb-8 text-sm">
                  <div className="flex flex-col space-y-3 font-medium text-slate-300">
                    <a className="hover:text-white transition-colors" href="#">Inicio</a>
                    <a className="hover:text-white transition-colors" href="#">Nosotros</a>
                    <a className="hover:text-white transition-colors" href="#">Bootcamp</a>
                    <a className="hover:text-white transition-colors" href="#">Mentores</a>
                    <a className="hover:text-white transition-colors" href="#">Precios</a>
                    <a className="hover:text-white transition-colors" href="#">Blog</a>
                    <a className="hover:text-white transition-colors" href="#">Contacto</a>
                  </div>
                  <div className="flex flex-col space-y-3 font-medium text-slate-300">
                    <a className="hover:text-sky-300 transition-colors" href="#">Facebook</a>
                    <a className="hover:text-sky-300 transition-colors" href="#">Instagram</a>
                    <a className="hover:text-sky-300 transition-colors" href="#">Twitter / X</a>
                    <a className="hover:text-sky-300 transition-colors" href="#">LinkedIn</a>
                  </div>
                </div>
              </div>

              {/* Arte isométrico en el formulario */}
              <div className="w-full flex justify-center lg:justify-start items-center pt-4">
                <svg className="w-full max-w-sm h-auto opacity-95 drop-shadow-xl" fill="none" viewBox="0 0 460 380" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 120 250 L 260 320 L 390 240 L 250 170 Z" fill="#1e293b" stroke="#334155" stroke-width="2"></path>
                  <path d="M 120 250 L 260 320 L 260 332 L 120 262 Z" fill="#0f172a"></path>
                  <path d="M 260 320 L 390 240 L 390 252 L 260 332 Z" fill="#090d16"></path>
                  <g stroke="#475569" stroke-width="1.2">
                    <path d="M 170 230 L 245 270 L 320 220 L 245 185 Z"></path>
                    <path d="M 185 240 L 245 272"></path>
                    <path d="M 205 250 L 265 282"></path>
                    <path d="M 225 260 L 285 292"></path>
                  </g>
                  <path d="M 170 110 L 310 180 L 310 260 L 170 190 Z" fill="#090d16" stroke="#475569" stroke-width="2"></path>
                  <path d="M 178 120 L 302 182 L 302 250 L 178 188 Z" fill="#0f172a"></path>
                  <line stroke="#38bdf8" stroke-linecap="round" stroke-width="2.5" x1="188" x2="230" y1="140" y2="161"></line>
                  <line stroke="#60a5fa" stroke-linecap="round" stroke-width="2.5" x1="188" x2="260" y1="152" y2="188"></line>
                  <line stroke="#94a3b8" stroke-linecap="round" stroke-width="2.5" x1="188" x2="215" y1="164" y2="178"></line>
                  <line stroke="#38bdf8" stroke-linecap="round" stroke-width="2.5" x1="188" x2="280" y1="176" y2="222"></line>
                  <line stroke="#64748b" stroke-linecap="round" stroke-width="2.5" x1="188" x2="240" y1="188" y2="214"></line>
                  <g transform="translate(-10, 10)">
                    <path d="M 90 190 L 140 215 L 140 265 L 90 240 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"></path>
                  </g>
                </svg>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between">
              {/* Logo con destello parpadeante e incremento de escala */}
              <div className="flex justify-end mb-6 relative">
                <a className="relative flex items-center gap-3 text-3xl font-extrabold tracking-tight text-white group" href="#">
                  <div className="absolute inset-0 bg-sky-500/40 blur-3xl rounded-full scale-175 opacity-80 animate-pulse pointer-events-none"></div>
                  <span className="inline-flex items-center justify-center transform scale-110">
                    <svg fill="none" height="26" viewBox="0 0 34 26" width="34" xmlns="http://www.w3.org/2000/svg">
                      <rect fill="#38bdf8" height="9" rx="1.5" width="9" x="0" y="3"></rect>
                      <rect fill="#60a5fa" fill-opacity="0.8" height="9" rx="1.5" width="9" x="11" y="3"></rect>
                      <rect fill="#94a3b8" height="9" rx="1.5" width="9" x="6" y="14"></rect>
                    </svg>
                  </span>
                  <span className="text-3xl font-black tracking-tight text-white font-sans">Onyx</span>
                </a>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 font-display">
                ¡Comienza Tu Formación Hoy Mismo!
              </h3>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors" placeholder="Nombre Completo" required type="text" />
                </div>
                <div>
                  <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors" placeholder="Correo Electrónico" required type="email" />
                </div>
                <div>
                  <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors" placeholder="Número de Teléfono" type="tel" />
                </div>
                
                <div className="relative">
                  <select className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-slate-300 appearance-none focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors pr-10">
                    <option className="bg-[#161a22] text-slate-400" disabled selected value="">Selecciona tu programa</option>
                    <option className="bg-[#161a22] text-white" value="fullstack">Desarrollo Web Full Stack</option>
                    <option className="bg-[#161a22] text-white" value="frontend">Frontend con React &amp; Next.js</option>
                    <option className="bg-[#161a22] text-white" value="backend">Backend &amp; Arquitectura Cloud</option>
                    <option className="bg-[#161a22] text-white" value="datascience">Ciencia de Datos &amp; Inteligencia Artificial</option>
                  </select>
                </div>

                <div className="relative">
                  <select className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-slate-300 appearance-none focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors pr-10">
                    <option className="bg-[#161a22] text-slate-400" disabled selected value="">Modalidad o Ubicación</option>
                    <option className="bg-[#161a22] text-white" value="remote">100% Online / Remoto en Vivo</option>
                    <option className="bg-[#161a22] text-white" value="madrid">Campus Madrid</option>
                    <option className="bg-[#161a22] text-white" value="barcelona">Hub Barcelona</option>
                    <option className="bg-[#161a22] text-white" value="latam">Squad Remoto Latinoamérica</option>
                  </select>
                </div>

                <div>
                  <textarea className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors resize-none" placeholder="Tu mensaje" rows={3}></textarea>
                </div>

                <div className="pt-2">
                  <button className="w-full gradient-slate-button hover:opacity-95 text-slate-950 font-bold py-3.5 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 group cursor-pointer" type="submit">
                    <span>Enviar Solicitud</span>
                    <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>
      {/* END: Section 2 */}

      <footer className="w-full py-6 px-6 md:px-12 text-right border-t border-slate-900/60 bg-[#06080b]">
        <span className="text-xs text-slate-500 font-normal">Onyx © 2026. Todos los derechos reservados.</span>
      </footer>
    </div>
  );
}
