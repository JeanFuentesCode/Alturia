'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import logoImg from '@/assets/logo.webp';

export default function HomePage() {
  const [isMenuHidden, setIsMenuHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsMenuHidden(true);
      } else {
        setIsMenuHidden(false);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#080a0d] text-white selection:bg-[#38bdf8] selection:text-black">
      {/* HEADER: Con fondo ultra traslúcido para ver lo que hay detrás */}
      <header className="w-full border-b border-white/5 py-3 px-6 md:px-12 lg:px-16 sticky top-0 z-50 bg-[#080a0d]/20 backdrop-blur-md transition-colors duration-300" data-purpose="main-navigation">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo oficial: 100% estático, no se oculta ni se mueve con el scroll */}
          <Link className="flex items-center group shrink-0" href="/">
            <Image 
              src={logoImg} 
              alt="Onyx Logo" 
              width={140} 
              height={140} 
              className="object-contain"
              priority
            />
          </Link>

          {/* Enlaces de navegación centrales: Se ocultan/muestran fluidamente */}
          <nav className={`hidden lg:flex items-center space-x-8 text-sm font-medium transition-all duration-300 ${isMenuHidden ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
            <Link className="gradient-slate-text font-semibold transition-colors duration-200" href="#">Inicio</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#benefits">Nosotros</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#benefits">Bootcamp / Servicios</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#how-it-works">Mentores</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#contact-section">Precios</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#">Blog</Link>
            <Link className="text-gray-300 hover:text-white transition-colors duration-200" href="#contact-section">Contacto</Link>
          </nav>

          {/* Acciones de autenticación derechas: Se ocultan/muestran fluidamente */}
          <div className={`flex items-center space-x-6 transition-all duration-300 ${isMenuHidden ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
            <Link className="text-sm font-semibold text-white hover:text-sky-300 transition-colors" href="#">Registrarse</Link>
            <Link className="gradient-slate-button hover:opacity-95 text-slate-950 font-bold text-sm px-7 py-2.5 rounded-full transition-all duration-300 shadow-md shadow-sky-500/20" href="#">
              Iniciar Sesión
            </Link>
          </div>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="flex-grow flex items-center pt-8 pb-16 md:pb-24 lg:pb-28 px-6 md:px-12 lg:px-16 relative" data-purpose="hero-content">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] md:w-[850px] h-[350px] bg-sky-500/10 blur-[140px] pointer-events-none -z-0"></div>
        <div className="max-w-7xl mx-auto w-full z-10">
          <div className="max-w-3xl flex flex-col items-start text-left space-y-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15] text-left">
              Conviértete en Programador <br />
              <span className="gradient-slate-text font-semibold">Profesional en 2 Meses</span> <br />
              con Garantía de Empleo
            </h1>
            <p className="text-gray-300 text-base sm:text-lg font-normal max-w-2xl leading-relaxed text-left">
              Impulsa tus habilidades y despega tu carrera tecnológica con nuestro programa de alto rendimiento liderado por experts de la industria.
            </p>
            <div className="pt-2">
              <Link className="inline-flex items-center justify-between pl-7 pr-2 py-2 rounded-full border border-slate-700/80 bg-slate-950/70 backdrop-blur hover:border-slate-500 transition-all duration-300 group shadow-lg shadow-sky-950/40" href="#benefits">
                <span className="text-white text-sm sm:text-base font-semibold mr-5">Explorar Programas</span>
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
                  20K<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">+</span>
                </div>
                <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">Graduados de éxito</p>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-4xl font-extrabold gradient-slate-text tracking-tight">
                  97<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">%</span>
                </div>
                <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">Tasa de contratación</p>
              </div>
              <div className="text-left">
                <div className="text-2xl sm:text-4xl font-extrabold gradient-slate-text tracking-tight">
                  195<span className="text-lg sm:text-2xl align-top ml-0.5 text-sky-400">+</span>
                </div>
                <p className="text-gray-300 text-xs sm:text-sm font-medium mt-1">Empresas aliadas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: BENEFICIOS */}
      <section className="py-20 px-6 md:px-12 lg:px-16 relative bg-[#090c10] border-t border-slate-900" id="benefits">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-sky-600/5 blur-[150px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sky-400 font-semibold text-sm md:text-base tracking-wider uppercase">¿Por Qué Elegirnos?</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-3">
              Beneficios de nuestro programa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                  Garantía de Empleo o<br />Devolución de Dinero
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Obtén apoyo completo de colocación laboral con nuestros socios o te devolvemos tu dinero, ¡garantizado!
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
                  Opciones de Pago<br />Flexibles
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Elige un plan de financiamiento adaptado a tus necesidades y comienza a estudiar sin preocupaciones financieras.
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
                  Formación Técnica de<br />Alto Rendimiento
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Domina habilidades de programación en alta demanda con proyectos prácticos guiados por líderes técnicos.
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
                  Acceso Exclusivo a<br />Eventos y Red
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Accede sin coste a talleres especializados, masterclasses privadas y a nuestra amplia red alumni internacional.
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

          {/* ¿CÓMO FUNCIONA? */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-8" id="how-it-works">
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl group">
                <img 
                  alt="Estudiantes colaborando y programando juntos" 
                  className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90" 
                  src="https://picsum.photos/seed/students-collab/800/600"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090c10] via-transparent to-transparent"></div>
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-sky-400 animate-pulse shrink-0"></span>
                    <span className="text-xs font-semibold text-slate-200">Sesiones en vivo interactivas &amp; mentoría 1 a 1</span>
                  </div>
                  <span className="text-xs text-sky-400 font-bold shrink-0">Soporte 24/7</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 lg:pl-6">
              <p className="text-sky-400 font-semibold text-sm tracking-wider uppercase">¿Cómo Funciona?</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-[1.15]">
                Tu camino hacia una carrera tecnológica <br />empieza aquí
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Sigue nuestra metodología de aprendizaje estructurada desde la selección de tu ruta hasta conseguir el empleo de tus sueños con acompañamiento experto y proyectos reales.
              </p>

              <div className="space-y-4 pt-3">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 font-bold text-sm flex items-center justify-center shrink-0">01</div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Elige tu especialización técnica</h4>
                    <p className="text-slate-400 text-xs mt-0.5">Frontend, Full Stack, Ciencia de Datos o Ingeniería Mobile.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 font-bold text-sm flex items-center justify-center shrink-0">02</div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Crea proyectos y portafolio real</h4>
                    <p className="text-slate-400 text-xs mt-0.5">Desarrolla aplicaciones de nivel productivo guiado por mentores senior.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 font-bold text-sm flex items-center justify-center shrink-0">03</div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Preparación para entrevistas y conexión laboral</h4>
                    <p className="text-slate-400 text-xs mt-0.5">Conéctate directamente con empresas tecnológicas que buscan talento activo.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FORMULARIO Y ENLACES */}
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
                    <Link className="hover:text-white transition-colors" href="#">Bootcamp</Link>
                    <Link className="hover:text-white transition-colors" href="#">Mentores</Link>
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

              {/* Arte vectorial adaptado */}
              <div className="w-full flex justify-center lg:justify-start items-center pt-4">
                <svg className="w-full max-w-sm h-auto opacity-95 drop-shadow-xl" fill="none" viewBox="0 0 460 380" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="laptopGrad" x1="0%" x2="100%" y1="0%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8"></stop>
                      <stop offset="100%" stopColor="#1e293b"></stop>
                    </linearGradient>
                  </defs>
                  <path d="M 120 250 L 260 320 L 390 240 L 250 170 Z" fill="#1e293b" stroke="#334155" strokeWidth="2"></path>
                  <path d="M 120 250 L 260 320 L 260 332 L 120 262 Z" fill="#0f172a"></path>
                  <path d="M 260 320 L 390 240 L 390 252 L 260 332 Z" fill="#090d16"></path>
                  <g stroke="#475569" strokeWidth="1.2">
                    <path d="M 170 230 L 245 270 L 320 220 L 245 185 Z"></path>
                    <path d="M 185 240 L 245 272"></path>
                    <path d="M 205 250 L 265 282"></path>
                    <path d="M 225 260 L 285 292"></path>
                  </g>
                  <path d="M 170 110 L 310 180 L 310 260 L 170 190 Z" fill="#090d16" stroke="#475569" strokeWidth="2"></path>
                  <path d="M 178 120 L 302 182 L 302 250 L 178 188 Z" fill="#0f172a"></path>
                  <line stroke="#38bdf8" strokeLinecap="round" strokeWidth="2.5" x1="188" x2="230" y1="140" y2="161"></line>
                  <line stroke="#60a5fa" strokeLinecap="round" strokeWidth="2.5" x1="188" x2="260" y1="152" y2="188"></line>
                  <line stroke="#94a3b8" strokeLinecap="round" strokeWidth="2.5" x1="188" x2="215" y1="164" y2="178"></line>
                  <line stroke="#38bdf8" strokeLinecap="round" strokeWidth="2.5" x1="188" x2="280" y1="176" y2="222"></line>
                  <line stroke="#64748b" strokeLinecap="round" strokeWidth="2.5" x1="188" x2="240" y1="188" y2="214"></line>
                  <g transform="translate(-10, 10)">
                    <path d="M 90 190 L 140 215 L 140 265 L 90 240 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5"></path>
                    <text fill="#7dd3fc" fontSize="14" fontWeight="700" transform="skewY(27)" x="98" y="215">&lt;/&gt;</text>
                  </g>
                  <g transform="translate(190, 40)">
                    <circle cx="90" cy="50" fill="none" r="16" stroke="#60a5fa" strokeDasharray="4 3" strokeWidth="2"></circle>
                    <circle cx="90" cy="50" fill="#38bdf8" r="6"></circle>
                    <line stroke="#38bdf8" strokeWidth="2" x1="65" x2="115" y1="50" y2="50"></line>
                    <line stroke="#38bdf8" strokeWidth="2" x1="90" x2="90" y1="25" y2="75"></line>
                  </g>
                  <path d="M 330 180 L 360 195 L 360 230 Q 345 250 330 255 Q 315 250 315 230 L 315 195 Z" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5"></path>
                  <path d="M 330 190 L 350 200 L 350 225 Q 340 238 330 242 Z" fill="#38bdf8" fillOpacity="0.2"></path>
                  <g transform="translate(100, 205)">
                    <circle cx="65" cy="45" fill="#f8fafc" r="8"></circle>
                    <path d="M 57 55 L 73 55 L 76 80 L 54 80 Z" fill="#38bdf8"></path>
                    <line stroke="#f8fafc" strokeLinecap="round" strokeWidth="3" x1="57" x2="70" y1="62" y2="72"></line>
                  </g>
                  <circle cx="340" cy="285" fill="#0f172a" r="14" stroke="#60a5fa" strokeDasharray="3 3" strokeWidth="3"></circle>
                  <circle cx="340" cy="285" fill="#38bdf8" r="5"></circle>
                  <g transform="translate(160, 290)">
                    <path d="M 30 10 L 50 20 L 30 30 L 10 20 Z" fill="#7dd3fc"></path>
                    <path d="M 10 20 L 30 30 L 30 50 L 10 40 Z" fill="#38bdf8"></path>
                    <path d="M 50 20 L 30 30 L 30 50 L 50 40 Z" fill="#0284c7"></path>
                  </g>
                </svg>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-end">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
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
                    <option className="bg-[#161a22] text-slate-400" disabled defaultValue="">Selecciona tu programa</option>
                    <option className="bg-[#161a22] text-white" value="fullstack">Desarrollo Web Full Stack</option>
                    <option className="bg-[#161a22] text-white" value="frontend">Frontend con React &amp; Next.js</option>
                    <option className="bg-[#161a22] text-white" value="backend">Backend &amp; Arquitectura Cloud</option>
                    <option className="bg-[#161a22] text-white" value="datascience">Ciencia de Datos &amp; Inteligencia Artificial</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                    <span className="text-xs">▼</span>
                  </div>
                </div>

                <div className="relative">
                  <select className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-slate-300 appearance-none focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors pr-10">
                    <option className="bg-[#161a22] text-slate-400" disabled defaultValue="">Modalidad o Ubicación</option>
                    <option className="bg-[#161a22] text-white" value="remote">100% Online / Remoto en Vivo</option>
                    <option className="bg-[#161a22] text-white" value="madrid">Campus Madrid</option>
                    <option className="bg-[#161a22] text-white" value="barcelona">Hub Barcelona</option>
                    <option className="bg-[#161a22] text-white" value="latam">Squad Remoto Latinoamérica</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                    <span className="text-xs">▼</span>
                  </div>
                </div>

                <div>
                  <textarea className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors resize-none" placeholder="Tu mensaje" rows={3}></textarea>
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

      {/* FOOTER */}
      <footer className="w-full py-5 px-6 md:px-12 text-right border-t border-slate-900 bg-[#06080b]">
        <span className="text-xs text-slate-500 font-normal">Onyx © 2026. Todos los derechos reservados.</span>
      </footer>
    </div>
  );
}
