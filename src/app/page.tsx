'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  BookOpen, 
  Users, 
  GraduationCap, 
  ArrowRight, 
  CheckCircle2, 
  Search,
  Menu,
  Star,
  PlayCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function EducationalPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary/20 selection:text-primary">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <GraduationCap size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 uppercase">Edu<span className="text-primary">Onyx</span></span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <Link href="#" className="text-primary transition-colors">Inicio</Link>
            <Link href="#" className="hover:text-primary transition-colors">Cursos</Link>
            <Link href="#" className="hover:text-primary transition-colors">Mentores</Link>
            <Link href="#" className="hover:text-primary transition-colors">Blog</Link>
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:text-primary transition-colors">
              <Search size={20} />
            </button>
            <Button variant="ghost" className="hidden sm:flex font-bold">Acceder</Button>
            <Button className="rounded-full px-6 shadow-lg shadow-primary/25 font-bold">Unirme Gratis</Button>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden hero-gradient py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Nueva convocatoria 2024
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
                Domina las <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Habilidades</span> <br />
                del Futuro.
              </h1>
              <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
                Plataforma educativa de alta fidelidad diseñada para que aprendas tecnología, diseño y negocios con los mejores expertos de la industria.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="rounded-full h-14 px-8 text-base font-bold shadow-xl shadow-primary/30">
                  Comenzar ahora <ArrowRight className="ml-2" size={18} />
                </Button>
                <Button variant="outline" size="lg" className="rounded-full h-14 px-8 text-base font-bold border-2">
                  <PlayCircle className="mr-2 text-primary" size={20} /> Ver Demo
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-4 border-t border-slate-200">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-slate-200">
                      <Image 
                        src={`https://picsum.photos/seed/${i + 10}/100/100`} 
                        alt="Estudiante" 
                        width={40} 
                        height={40}
                        data-ai-hint="student face"
                      />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center text-amber-500 font-bold">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <span className="ml-2 text-slate-900">4.9/5</span>
                  </div>
                  <p className="text-slate-500 font-medium">Confianza de +10k estudiantes</p>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-accent/30 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative glass-card rounded-3xl overflow-hidden aspect-[4/3]">
                <Image 
                  src="https://picsum.photos/seed/edu1/800/600" 
                  alt="Aprendizaje Moderno" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                  data-ai-hint="online learning"
                />
                <div className="absolute bottom-6 right-6 glass-card p-6 rounded-2xl flex items-center gap-4 animate-bounce">
                   <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                      <CheckCircle2 size={24} />
                   </div>
                   <div>
                      <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Certificado</p>
                      <p className="text-sm font-bold text-slate-900">Validación Universitaria</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Estudiantes Activos", val: "15k+", icon: Users },
                { label: "Cursos Premium", val: "200+", icon: BookOpen },
                { label: "Mentores Expertos", val: "85+", icon: GraduationCap },
                { label: "Tasa de Éxito", val: "94%", icon: CheckCircle2 }
              ].map((stat, i) => (
                <div key={i} className="text-center space-y-2">
                  <div className="inline-flex p-3 rounded-2xl bg-slate-50 text-primary mb-2">
                    <stat.icon size={24} />
                  </div>
                  <h3 className="text-3xl font-extrabold text-slate-900">{stat.val}</h3>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight">Nuestros Cursos <br />Más Demandados</h2>
                <p className="text-slate-500 max-w-md">Programas diseñados para llevarte de cero a profesional con proyectos reales.</p>
              </div>
              <Button variant="outline" className="rounded-full border-2 font-bold px-8 h-12">Ver Catálogo Completo</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Desarrollo Web Fullstack", level: "Intermedio", price: "Gratis", category: "Programación", img: "22" },
                { title: "Diseño UI/UX Avanzado", level: "Experto", price: "$49.99", category: "Diseño", img: "33" },
                { title: "Data Science con Python", level: "Principiante", price: "$29.99", category: "Data", img: "44" }
              ].map((course, i) => (
                <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group border border-slate-100">
                  <div className="relative h-56 overflow-hidden">
                    <Image 
                      src={`https://picsum.photos/seed/course${course.img}/600/400`} 
                      alt={course.title} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      data-ai-hint="course thumbnail"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase tracking-widest">
                      {course.category}
                    </div>
                  </div>
                  <div className="p-8 space-y-4">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                      <span>12 Módulos</span>
                      <span className="flex items-center gap-1"><Users size={12} /> 1.2k Alumnos</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors leading-tight">
                      {course.title}
                    </h3>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-xl font-extrabold text-slate-900">{course.price}</span>
                      <Link href="#" className="text-primary font-bold text-sm flex items-center hover:translate-x-1 transition-transform">
                        Inscribirse <ArrowRight size={16} className="ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1 relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4 pt-12">
                    <div className="bg-slate-100 rounded-3xl h-64 overflow-hidden relative">
                      <Image src="https://picsum.photos/seed/b1/400/500" alt="Learning" fill className="object-cover" data-ai-hint="woman studying" />
                    </div>
                    <div className="bg-primary/5 rounded-3xl p-8 flex flex-col justify-end h-40">
                      <p className="text-primary font-bold text-3xl">24/7</p>
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Soporte técnico</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-accent/5 rounded-3xl p-8 flex flex-col justify-end h-40">
                      <p className="text-accent font-bold text-3xl">100%</p>
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Práctico</p>
                    </div>
                    <div className="bg-slate-100 rounded-3xl h-64 overflow-hidden relative">
                      <Image src="https://picsum.photos/seed/b2/400/500" alt="Code" fill className="object-cover" data-ai-hint="developer coding" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2 space-y-8">
                <p className="text-primary font-bold text-sm tracking-[0.3em] uppercase">¿Por qué EduOnyx?</p>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.2]">Aprende a tu ritmo con un enfoque 100% real.</h2>
                <div className="space-y-6">
                  {[
                    { t: "Acceso de por vida", d: "Una vez inscrito, el material es tuyo para siempre, incluyendo actualizaciones futuras." },
                    { t: "Comunidad exclusiva", d: "Únete a nuestro Discord privado para colaborar con otros estudiantes y mentores." },
                    { t: "Mentoría personalizada", d: "Sesiones semanales de Q&A para resolver tus dudas específicas en vivo." }
                  ].map((benefit, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="mt-1">
                        <CheckCircle2 className="text-primary" size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg mb-1">{benefit.t}</h4>
                        <p className="text-slate-500 text-sm leading-relaxed">{benefit.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button size="lg" className="rounded-full px-10 h-14 font-bold">Ver todos los beneficios</Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                  <GraduationCap size={24} />
                </div>
                <span className="text-xl font-bold tracking-tight uppercase">Edu<span className="text-primary">Onyx</span></span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Elevamos el estándar de la educación online. Aprende de los mejores, sé el mejor.
              </p>
              <div className="flex gap-4">
                {/* Social Icons Placeholder */}
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Plataforma</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Cursos Online</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Suscripciones</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Certificaciones</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Rutas de Aprendizaje</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Compañía</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Sobre Nosotros</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Carreras</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Afiliados</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contacto</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Newsletter</h4>
              <p className="text-slate-400 text-sm mb-6">Recibe tips de aprendizaje y ofertas exclusivas cada semana.</p>
              <form className="relative" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Tu correo" 
                  className="w-full bg-slate-800 border-none rounded-full py-4 px-6 text-sm focus:ring-2 focus:ring-primary outline-none"
                />
                <button className="absolute right-2 top-2 bottom-2 bg-primary px-4 rounded-full hover:bg-primary/90 transition-colors">
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">
            <span>© 2024 EduOnyx. Proyecto Universitario de Alta Calidad.</span>
            <div className="flex gap-8">
              <Link href="#">Privacidad</Link>
              <Link href="#">Términos</Link>
              <Link href="#">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}