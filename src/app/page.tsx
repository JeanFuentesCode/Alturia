
'use client';

import { useState, useEffect } from 'react';

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div className="min-h-screen bg-[#080a0d]" />;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#080a0d] text-white selection:bg-[#38bdf8] selection:text-black relative overflow-x-hidden font-sans">
      
      {/* Header Estático - Se queda arriba y desaparece al bajar */}
      <header className="w-full py-7 px-6 md:px-12 lg:px-16 relative z-50 bg-transparent" data-purpose="main-navigation">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Espaciador para mantener equilibrio sin logo */}
          <div className="w-10 h-10 invisible" />

          <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium">
            <a className="gradient-slate-text font-semibold transition-colors duration-200" href="#">Inicio</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#benefits">Nosotros</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#benefits">Servicios</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#how-it-works">Mentores</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#contact-section">Precios</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#">Blog</a>
            <a className="text-gray-300 hover:text-white transition-colors duration-200" href="#contact-section">Contacto</a>
          </nav>

          <div className="flex items-center space-x-6">
            <a className="text-sm font-semibold text-white hover:text-sky-300 transition-colors" href="#">Registrarse</a>
            <a className="gradient-slate-button hover:opacity-95 text-slate-950 font-bold text-sm px-7 py-2.5 rounded-full transition-all duration-300 shadow-md shadow-sky-500/20" href="#">
              Iniciar Sesión
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section con textos actualizados y posición elevada */}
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
            
            <div className="pt-2">
              <a className="inline-flex items-center gap-4 pl-7 pr-6 py-3.5 rounded-full border border-slate-700/80 bg-slate-950/70 backdrop-blur hover:border-slate-400 transition-all duration-300 shadow-lg shadow-sky-950/40" href="#benefits">
                <span className="text-white text-sm sm:text-base font-semibold">Explorar Soluciones</span>
                <svg fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" width="18" className="text-sky-400">
                  <line x1="5" x2="19" y1="12" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>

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

      {/* Beneficios */}
      <section className="py-20 px-6 md:px-12 lg:px-16 relative bg-[#090c10] border-t border-slate-900/60" id="benefits">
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
                <h3 className="text-xl font-bold text-white mb-4 leading-snug font-display">Garantía de Resultados</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Optimizamos tus flujos de trabajo con software que realmente funciona, o ajustamos hasta lograrlo.</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <span>→</span>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug font-display">Pagos Flexibles</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Modelos de inversión adaptados al tamaño de tu negocio y retorno de inversión claro.</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <span>→</span>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug font-display">Arquitectura Cloud</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Sistemas escalables y seguros en la nube para que nunca te detengas por fallos técnicos.</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <span>→</span>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-4 leading-snug font-display">Soporte Continuo</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Acompañamiento técnico 24/7 tras el despliegue para asegurar que todo fluya correctamente.</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>Saber más</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario y Footer */}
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
                <select defaultValue="" className="w-full bg-[#161a22] border border-slate-700/80 rounded-xl px-5 py-3.5 text-sm text-slate-300 focus:outline-none focus:border-sky-400 transition-colors">
                  <option disabled value="">Selecciona tu interés</option>
                  <option value="software">Software a Medida</option>
                  <option value="automation">Automatización de Procesos</option>
                  <option value="consultancy">Consultoría Técnica</option>
                </select>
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
