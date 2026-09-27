'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import logo from '@/assets/logo.webp';

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div className="min-h-screen bg-[#080a0d]" />;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#080a0d] text-white selection:bg-[#38bdf8] selection:text-black relative overflow-x-hidden font-sans">
      
      <header className="w-full pt-10 pb-4 px-6 md:px-12 lg:px-16 relative z-50 bg-transparent" data-purpose="main-navigation">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between gap-12">
          
          <div className="flex items-center justify-start relative select-none flex-shrink-0 w-[550px] h-[150px]">
            <Image 
              src={logo} 
              alt="Onyx Studio Logo" 
              width={550} 
              height={150} 
              className="h-full w-full object-contain object-left scale-110"
              priority
            />
          </div>

          <nav className="hidden xl:flex items-center justify-center space-x-12 text-[14px] font-bold tracking-[0.15em] text-slate-300 bg-transparent uppercase">
            <a className="text-[#38bdf8] hover:text-white transition-colors duration-200" href="#">Inicio</a>
            <a className="hover:text-white transition-colors duration-200" href="#benefits">Nosotros</a>
            <a className="hover:text-white transition-colors duration-200" href="#benefits">Servicios</a>
            <a className="hover:text-white transition-colors duration-200" href="#contact-section">Precios</a>
            <a className="hover:text-white transition-colors duration-200" href="#contact-section">Contacto</a>
          </nav>

          <div className="flex items-center justify-end space-x-8 flex-shrink-0 mb-4">
            <a className="text-[14px] font-bold text-slate-200 hover:text-white transition-colors tracking-widest uppercase" href="#">
              Registrarse
            </a>
            <a className="gradient-slate-button text-slate-950 font-bold text-[14px] px-8 py-3 rounded-xl transition-all duration-300 hover:opacity-95 shadow-md shadow-sky-500/10 tracking-widest uppercase block" href="#">
              Iniciar Sesión
            </a>
          </div>
        </div>
      </header>

      <section className="flex-grow flex flex-col justify-between h-[calc(100vh-140px)] pt-8 pb-6 px-6 md:px-12 lg:px-16 relative" data-purpose="hero-content">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] md:w-[850px] h-[350px] bg-sky-500/10 blur-[140px] pointer-events-none -z-0"></div>
        
        <div className="max-w-7xl mx-auto w-full z-10 flex-grow flex flex-col justify-between">
          <div className="max-w-5xl flex flex-col items-start text-left space-y-6 pt-4">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white leading-[1.05] text-left font-sans">
              Automatiza tu negocio <br />
              <span className="gradient-slate-text">con software a medida</span>,<br />
              trabaja sin tareas manuales
            </h1>
            <p className="text-slate-400 text-base sm:text-lg font-normal max-w-2xl leading-relaxed text-left tracking-wide opacity-90">
              Onyx Studio desarrolla sistemas para pedidos, citas e inventario. Más tiempo para tu negocio, menos esfuerzo.
            </p>
            
            <div className="pt-6">
              <a className="inline-flex items-center justify-between pl-8 pr-2 py-2.5 rounded-full border border-slate-800 bg-[#080a0d] hover:border-slate-500 transition-all duration-300 group min-w-[320px] shadow-2xl" href="#benefits">
                <span className="text-white text-base sm:text-lg font-bold tracking-widest uppercase">
                  Explorar Soluciones
                </span>
                <div className="w-12 h-12 rounded-full gradient-slate-button flex items-center justify-center ml-6 transition-transform duration-300 group-hover:scale-110">
                  <svg fill="none" height="22" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} viewBox="0 0 24 24" width="22" className="text-slate-950">
                    <line x1="5" x2="19" y1="12" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </a>
            </div>
          </div>

          <div className="w-full max-w-3xl grid grid-cols-3 gap-8 sm:gap-12 border-t border-slate-800/80 pt-10 mt-auto pb-8">
            <div className="text-left">
              <div className="text-3xl sm:text-5xl font-bold gradient-slate-text tracking-tighter font-sans">150<span className="text-xl sm:text-3xl align-top ml-1 text-sky-400">+</span></div>
              <p className="text-gray-400 text-xs sm:text-sm font-bold mt-2 uppercase tracking-[0.2em]">Sistemas desplegados</p>
            </div>
            <div className="text-left">
              <div className="text-3xl sm:text-5xl font-bold gradient-slate-text tracking-tighter font-sans">99.9<span className="text-xl sm:text-3xl align-top ml-1 text-sky-400">%</span></div>
              <p className="text-gray-400 text-xs sm:text-sm font-bold mt-2 uppercase tracking-[0.2em]">Uptime garantizado</p>
            </div>
            <div className="text-left">
              <div className="text-3xl sm:text-5xl font-bold gradient-slate-text tracking-tighter font-sans">40<span className="text-xl sm:text-3xl align-top ml-1 text-sky-400">%</span></div>
              <p className="text-gray-400 text-xs sm:text-sm font-bold mt-2 uppercase tracking-[0.2em]">Ahorro operativo</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-16 relative bg-[#090c10] border-t border-slate-900/60" id="benefits">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <p className="text-sky-400 font-bold text-sm md:text-base tracking-[0.25em] uppercase">¿Por Qué Elegirnos?</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-4 font-sans">
              Beneficios de nuestro programa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Garantía de Resultados", desc: "Optimizamos tus flujos de trabajo con software que realmente funciona, o ajustamos hasta lograrlo." },
              { title: "Pagos Flexibles", desc: "Modelos de inversión adaptados al tamaño de tu negocio y retorno de inversión claro." },
              { title: "Arquitectura Cloud", desc: "Sistemas escalables y seguros en la nube para que nunca te detengas por fallos técnicos." },
              { title: "Soporte Continuo", desc: "Acompañamiento técnico 24/7 tras el despliegue para asegurar que todo fluya correctamente." }
            ].map((item, i) => (
              <div key={i} className="glass-card rounded-2xl p-8 flex flex-col justify-between transition-all duration-300">
                <div>
                  <h3 className="text-xl font-bold text-white mb-4 leading-snug font-sans">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-sky-400 uppercase tracking-[0.2em]">
                  <span>Saber más</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-16 bg-[#06080b] relative" id="contact-section">
        <div className="max-w-7xl mx-auto rounded-[2.5rem] bg-[#0f131a] border border-slate-800/80 p-8 sm:p-14 lg:p-20 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-6 text-xs text-slate-500 mb-12 font-bold uppercase tracking-[0.3em]">
                  <a className="hover:text-sky-300 transition-colors" href="#">Términos</a>
                  <span className="text-slate-700">|</span>
                  <a className="hover:text-sky-300 transition-colors" href="#">Privacidad</a>
                </div>
                <div className="grid grid-cols-2 gap-12 mb-10 text-sm">
                  <div className="flex flex-col space-y-6 font-bold text-slate-400 uppercase tracking-[0.2em]">
                    <a className="hover:text-white transition-colors" href="#">Inicio</a>
                    <a className="hover:text-white transition-colors" href="#">Nosotros</a>
                    <a className="hover:text-white transition-colors" href="#">Servicios</a>
                    <a className="hover:text-white transition-colors" href="#">Contacto</a>
                  </div>
                  <div className="flex flex-col space-y-6 font-bold text-slate-400 uppercase tracking-[0.2em]">
                    <a className="hover:text-sky-300 transition-colors" href="#">LinkedIn</a>
                    <a className="hover:text-sky-300 transition-colors" href="#">Instagram</a>
                    <a className="hover:text-sky-300 transition-colors" href="#">Twitter</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-10 font-sans tracking-tight">
                ¡Comienza Hoy!
              </h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-7 py-5 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors" placeholder="Nombre Completo" required type="text" />
                <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-7 py-5 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors" placeholder="Correo Electrónico" required type="email" />
                <div className="relative">
                  <select defaultValue="" className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-7 py-5 text-sm text-slate-400 focus:outline-none focus:border-sky-400 transition-colors appearance-none">
                    <option disabled value="">Selecciona tu interés</option>
                    <option value="software">Software a Medida</option>
                    <option value="automation">Automatización de Procesos</option>
                    <option value="consultancy">Consultoría Técnica</option>
                  </select>
                </div>
                <textarea className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-7 py-5 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors resize-none" placeholder="Tu mensaje" rows={5}></textarea>
                <button className="w-full gradient-slate-button text-slate-950 font-bold py-5 rounded-xl transition-all shadow-lg shadow-sky-500/25 uppercase tracking-[0.2em] text-sm" type="submit">
                  Enviar Solicitud
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full py-10 px-6 md:px-12 text-right border-t border-slate-900/60 bg-[#06080b]">
        <span className="text-xs text-slate-600 font-bold uppercase tracking-[0.3em]">© 2026 Onyx Studio. Todos los derechos reservados.</span>
      </footer>
    </div>
  );
}
