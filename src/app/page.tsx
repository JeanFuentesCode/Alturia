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
      
      {/* Cabecera Principal */}
      <header className="w-full pt-6 pb-2 px-6 md:px-12 lg:px-16 relative z-50 bg-transparent" data-purpose="main-navigation">
        <div className="max-w-7xl mx-auto grid grid-cols-3 items-center">
          
          {/* Contenedor del Logo con Resplandor de Alta Intensidad e Independiente */}
          <div className="flex items-center justify-start relative select-none pointer-events-none">
            {/* Capa de resplandor externo amplio */}
            <div className="absolute -left-12 -top-16 w-72 h-72 bg-sky-500/35 blur-[55px] rounded-full mix-blend-screen opacity-100 z-0"></div>
            {/* Capa de resplandor interno intenso */}
            <div className="absolute -left-4 -top-6 w-48 h-48 bg-cyan-400/45 blur-[25px] rounded-full mix-blend-screen opacity-90 z-0"></div>
            
            <div className="relative z-10 block h-[52px] w-[190px]">
              <Image 
                src={logo} 
                alt="Onyx Studio Logo" 
                width={190} 
                height={52} 
                className="h-full w-full object-contain filter drop-shadow-[0_0_25px_rgba(56,189,248,0.65)]"
                priority
              />
            </div>
          </div>

          {/* Menú de Navegación Centrado estilo Referencia (Capitalizado, limpio, peso medio) */}
          <nav className="flex items-center justify-center space-x-7 text-[14px] font-medium tracking-normal text-slate-300 bg-transparent">
            <a className="text-[#38bdf8] hover:text-white transition-colors duration-200" href="#">Inicio</a>
            <a className="hover:text-white transition-colors duration-200" href="#benefits">Nosotros</a>
            <a className="hover:text-white transition-colors duration-200" href="#benefits">Servicios</a>
            <a className="hover:text-white transition-colors duration-200" href="#contact-section">Precios</a>
            <a className="hover:text-white transition-colors duration-200" href="#contact-section">Contacto</a>
          </nav>

          {/* Botones de Acción Alineados y Ligeramente Bajados */}
          <div className="flex items-center justify-end space-x-6 justify-self-end mt-1 z-10">
            <a className="text-[14px] font-medium text-slate-200 hover:text-white transition-colors tracking-normal" href="#">
              Registrarse
            </a>
            <a className="gradient-slate-button text-slate-950 font-semibold text-[14px] px-6 py-2.5 rounded-2xl transition-all duration-300 hover:opacity-95 shadow-md shadow-sky-500/10 tracking-normal block" href="#">
              Iniciar Sesión
            </a>
          </div>
        </div>
      </header>

      {/* Contenido principal (Hero) */}
      <section className="flex-grow flex flex-col justify-between h-[calc(100vh-100px)] pt-24 pb-6 px-6 md:px-12 lg:px-16 relative" data-purpose="hero-content">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] md:w-[850px] h-[350px] bg-sky-500/10 blur-[140px] pointer-events-none -z-0"></div>
        
        <div className="max-w-7xl mx-auto w-full z-10 flex-grow flex flex-col justify-between">
          {/* Texto con separación armónica del encabezado */}
          <div className="max-w-3xl flex flex-col items-start text-left space-y-6 pt-12">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] text-left">
              Automatiza tu negocio <br />
              <span className="gradient-slate-text font-display">con software a medida</span>, trabaja sin tareas manuales
            </h1>
            <p className="text-gray-300 text-base sm:text-lg font-normal max-w-2xl leading-relaxed text-left">
              Onyx Studio desarrolla sistemas para pedidos, citas e inventario. Más tiempo para tu negocio, menos esfuerzo.
            </p>
            
            <div className="pt-2">
              <a className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-full border border-slate-700/80 bg-slate-950/70 backdrop-blur hover:border-slate-400 transition-all duration-300 shadow-lg shadow-sky-950/40 overflow-hidden" href="#benefits">
                <span className="relative z-10 text-white text-sm sm:text-base font-bold">Explorar Soluciones</span>
                <svg fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} viewBox="0 0 24 24" width="18" className="text-sky-400 relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                  <line x1="5" x2="19" y1="12" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>
          </div>

          {/* Números tocando firmemente el final de la primera pantalla */}
          <div className="w-full max-w-2xl grid grid-cols-3 gap-6 sm:gap-10 border-t border-slate-800/80 pt-6 mt-auto pb-4">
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
      </section>

      {/* Beneficios */}
      <section className="py-20 px-6 md:px-12 lg:px-16 relative bg-[#090c10] border-t border-slate-900/60" id="benefits">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sky-400 font-semibold text-sm md:text-base tracking-wider uppercase">¿Por Qué Elegirnos?</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-3 font-display">
              Beneficios de nuestro programa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Garantía de Resultados", desc: "Optimizamos tus flujos de trabajo con software que realmente funciona, o ajustamos hasta lograrlo." },
              { title: "Pagos Flexibles", desc: "Modelos de inversión adaptados al tamaño de tu negocio and retorno de inversión claro." },
              { title: "Arquitectura Cloud", desc: "Sistemas escalables y seguros en la nube para que nunca te detengas por fallos técnicos." },
              { title: "Soporte Continuo", desc: "Acompañamiento técnico 24/7 tras el despliegue para asegurar que todo fluya correctamente." }
            ].map((item, i) => (
              <div key={i} className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300">
                <div>
                  <h3 className="text-xl font-bold text-white mb-4 leading-snug font-display">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                  <span>Saber más</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#06080b] relative" id="contact-section">
        <div className="max-w-7xl mx-auto rounded-3xl bg-[#0f131a] border border-slate-800/80 p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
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
                    <a className="hover:text-white transition-colors" href="#">Servicios</a>
                    <a className="hover:text-white transition-colors" href="#">Contacto</a>
                  </div>
                  <div className="flex flex-col space-y-3 font-medium text-slate-300">
                    <a className="hover:text-sky-300 transition-colors" href="#">LinkedIn</a>
                    <a className="hover:text-sky-300 transition-colors" href="#">Instagram</a>
                    <a className="hover:text-sky-300 transition-colors" href="#">Twitter</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 font-display">
                ¡Comienza Tu Automatización Hoy!
              </h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors" placeholder="Nombre Completo" required type="text" />
                <input className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors" placeholder="Correo Electrónico" required type="email" />
                <div className="relative">
                  <select defaultValue="" className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-slate-300 focus:outline-none focus:border-sky-400 transition-colors">
                    <option disabled value="">Selecciona tu interés</option>
                    <option value="software">Software a Medida</option>
                    <option value="automation">Automatización de Procesos</option>
                    <option value="consultancy">Consultoría Técnica</option>
                  </select>
                </div>
                <textarea className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors resize-none" placeholder="Tu mensaje" rows={3}></textarea>
                <button className="w-full gradient-slate-button text-slate-950 font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-sky-500/25" type="submit">
                  Enviar Solicitud
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full py-6 px-6 md:px-12 text-right border-t border-slate-900/60 bg-[#06080b]">
        <span className="text-xs text-slate-500 font-normal">© 2026. Todos los derechos reservados.</span>
      </footer>
    </div>
  );
}
