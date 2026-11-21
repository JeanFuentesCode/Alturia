
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Building2, 
  Target, 
  MapPin, 
  Users, 
  Laptop, 
  HardDrive, 
  Settings, 
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Activity,
  FileText,
  Network
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// Datos del Inventario Simulado (40 equipos)
const inventoryData = [
  { id: 1, sede: "Caracas (Sede)", marca: "Dell", modelo: "OptiPlex 7090", ram: "16GB", disco: "512GB SSD", ubicacion: "Presidencia", estado: "Operativo" },
  { id: 2, sede: "Caracas (Sede)", marca: "HP", modelo: "ProBook 450", ram: "8GB", disco: "256GB SSD", ubicacion: "Tecnología", estado: "Operativo" },
  { id: 3, sede: "Mérida", marca: "Lenovo", modelo: "ThinkCentre", ram: "4GB", disco: "500GB HDD", ubicacion: "Recepción", estado: "Obsoleto" },
  { id: 4, sede: "Nueva Esparta", marca: "Apple", modelo: "MacBook Air M1", ram: "8GB", disco: "256GB SSD", ubicacion: "Operaciones", estado: "Operativo" },
  { id: 5, sede: "Bolívar", marca: "Dell", modelo: "Vostro", ram: "8GB", disco: "1TB HDD", ubicacion: "Administración", estado: "Falla de Software" },
  // ... Representación de los 40 equipos mediante un mapeo visual en la tabla
];

// Generador de filas para completar los 40 equipos visualmente
const fullInventory = Array.from({ length: 40 }, (_, i) => ({
  id: i + 1,
  sede: ["Caracas (Sede)", "Mérida", "Nueva Esparta", "Bolívar"][i % 4],
  marca: ["Dell", "HP", "Lenovo", "Asus"][i % 4],
  modelo: ["OptiPlex", "ProBook", "ThinkCentre", "ExpertCenter"][i % 4],
  ram: ["4GB", "8GB", "16GB"][i % 3],
  disco: ["256GB SSD", "512GB SSD", "1TB HDD"][i % 3],
  ubicacion: ["Administración", "Tecnología", "RRHH", "Operaciones", "Presidencia"][i % 5],
  estado: ["Operativo", "Obsoleto", "Desubicado", "Falla de Software"][i % 4],
}));

export default function FundacionTurismoPage() {
  const [activeTab, setActiveTab] = useState('identidad');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header Institucional */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Building2 size={28} />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight text-slate-900">Fundación Nacional por el <span className="text-primary">Turismo Social</span></h1>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400">República Bolivariana de Venezuela</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Button variant="ghost" onClick={() => setActiveTab('identidad')} className={activeTab === 'identidad' ? 'text-primary bg-primary/5' : ''}>Identidad</Button>
            <Button variant="ghost" onClick={() => setActiveTab('diagnostico')} className={activeTab === 'diagnostico' ? 'text-primary bg-primary/5' : ''}>Diagnóstico IT</Button>
            <Button variant="ghost" onClick={() => setActiveTab('recursos')} className={activeTab === 'recursos' ? 'text-primary bg-primary/5' : ''}>Recursos</Button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Hero Section - Identidad */}
        {activeTab === 'identidad' && (
          <div className="space-y-16 animate-in fade-in duration-700">
            <section className="relative rounded-[2.5rem] overflow-hidden bg-slate-900 text-white p-12 lg:p-20">
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
                <Image 
                  src="https://picsum.photos/seed/venezuela/800/600" 
                  alt="Turismo Venezuela" 
                  fill 
                  className="object-cover"
                  data-ai-hint="venezuela landscape"
                />
              </div>
              <div className="relative z-10 max-w-2xl space-y-6">
                <div className="inline-block px-4 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-xs font-bold uppercase tracking-widest">
                  Slogan Institucional
                </div>
                <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight">
                  "Turismo accesible, bienestar para quienes construyen el país"
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed">
                  Impulsando la recreación económica para trabajadores públicos y estudiantes, fortaleciendo el sentido de pertenencia y el turismo regional.
                </p>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                  <Target size={24} />
                </div>
                <h3 className="text-xl font-bold">Misión</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Garantizar el derecho a la recreación y el turismo social de calidad para la clase trabajadora y el sector estudiantil, mediante programas autosustentables que promuevan la identidad nacional.
                </p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
                <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
                  <Activity size={24} />
                </div>
                <h3 className="text-xl font-bold">Visión</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Ser la institución referente en la gestión de turismo social en Latinoamérica, reconocida por su eficiencia tecnológica y su impacto positivo en el bienestar integral del ciudadano.
                </p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-xl font-bold">Valores</h3>
                <ul className="text-slate-500 text-sm space-y-2">
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-primary" /> Justicia Social</li>
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-primary" /> Transparencia</li>
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-primary" /> Eficiencia Tecnológica</li>
                  <li className="flex items-center gap-2"><ChevronRight size={14} className="text-primary" /> Compromiso Patrio</li>
                </ul>
              </div>
            </div>

            <section className="space-y-8">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <MapPin className="text-primary" /> Sedes y Presencia Nacional
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: "Sede Principal", loc: "Caracas (Distrito Capital)", desc: "Edificio de 2 pisos, centro de operaciones." },
                  { name: "Sucursal Mérida", loc: "Estado Mérida", desc: "Atención al turismo andino." },
                  { name: "Sucursal Nueva Esparta", loc: "Estado Nueva Esparta", desc: "Gestión de turismo insular." },
                  { name: "Sucursal Bolívar", loc: "Estado Bolívar", desc: "Coordinación de rutas selváticas." }
                ].map((sede, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-primary/50 transition-colors">
                    <h4 className="font-bold text-slate-900">{sede.name}</h4>
                    <p className="text-primary text-xs font-bold mb-2">{sede.loc}</p>
                    <p className="text-slate-500 text-xs">{sede.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white p-10 rounded-[2.5rem] border border-slate-200 space-y-8">
              <h3 className="text-2xl font-bold text-center">Estructura Organizativa</h3>
              <div className="flex flex-col items-center space-y-8">
                <div className="bg-primary text-white px-8 py-4 rounded-xl font-bold shadow-lg">
                  Gerencia General / Presidencia
                </div>
                <div className="w-px h-8 bg-slate-200"></div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                  {[
                    "Dpto. de Tecnología",
                    "Administración y Finanzas",
                    "Operaciones Turísticas",
                    "Atención al Trabajador (RRHH)"
                  ].map((dept, i) => (
                    <div key={i} className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center text-sm font-bold text-slate-700">
                      {dept}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Diagnóstico Tecnológico */}
        {activeTab === 'diagnostico' && (
          <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-700">
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold flex items-center gap-3">
                  <Laptop className="text-primary" /> Inventario Tecnológico (40 Equipos)
                </h3>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase">32 Operativos</span>
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-[10px] font-bold uppercase">8 Críticos</span>
                </div>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto max-h-[500px]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 sticky top-0">
                      <tr>
                        <th className="px-6 py-4 font-bold text-slate-600">ID</th>
                        <th className="px-6 py-4 font-bold text-slate-600">Sede</th>
                        <th className="px-6 py-4 font-bold text-slate-600">Marca/Modelo</th>
                        <th className="px-6 py-4 font-bold text-slate-600">Specs (RAM/Disco)</th>
                        <th className="px-6 py-4 font-bold text-slate-600">Ubicación</th>
                        <th className="px-6 py-4 font-bold text-slate-600">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {fullInventory.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-400">#{item.id.toString().padStart(3, '0')}</td>
                          <td className="px-6 py-4 font-bold">{item.sede}</td>
                          <td className="px-6 py-4">{item.marca} {item.modelo}</td>
                          <td className="px-6 py-4 text-xs text-slate-500">{item.ram} / {item.disco}</td>
                          <td className="px-6 py-4">{item.ubicacion}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                              item.estado === 'Operativo' ? 'bg-green-50 text-green-600' :
                              item.estado === 'Obsoleto' ? 'bg-slate-100 text-slate-500' :
                              item.estado === 'Falla de Software' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
                            }`}>
                              {item.estado}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <section className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-3 text-primary">
                  <Settings /> Software de Atención: GLPI
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Para centralizar y profesionalizar el soporte, se propone la implementación de <strong>GLPI (Gestionnaire Libre de Parc Informatique)</strong>. Esta herramienta permitirá:
                </p>
                <ul className="space-y-4">
                  {[
                    { t: "Gestión de Tickets", d: "Apertura de incidencias por correo o portal web con seguimiento en tiempo real." },
                    { t: "Inventario Automatizado", d: "Sincronización con OCS Inventory para conocer el estado del hardware remotamente." },
                    { t: "Base de Conocimientos", d: "Documentación de soluciones frecuentes para reducir tiempos de respuesta." }
                  ].map((feat, i) => (
                    <li key={i} className="flex gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-0.5">
                        <ChevronRight size={12} />
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 block text-sm">{feat.t}</span>
                        <span className="text-slate-500 text-xs">{feat.d}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-slate-900 text-white p-8 rounded-3xl space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-3 text-primary">
                  <Network /> Esquema de Atención Propuesto
                </h3>
                <div className="space-y-6">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-red-400 mb-2">Situación Actual (Caótica)</p>
                    <p className="text-sm text-slate-300">Llamadas directas al único técnico disponible, sin registro de fallas, sin priorización y sin estadísticas de rendimiento.</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <ChevronRight className="rotate-90 text-primary mb-2" />
                  </div>
                  <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-primary mb-2">Esquema Propuesto (GLPI)</p>
                    <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-bold uppercase tracking-tighter">
                      <div className="p-2 bg-white/10 rounded-lg">1. Recepción (GLPI)</div>
                      <div className="p-2 bg-white/10 rounded-lg">2. Clasificación</div>
                      <div className="p-2 bg-white/10 rounded-lg">3. Resolución (Remota/Presencial)</div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* Sección de Recursos */}
        {activeTab === 'recursos' && (
          <div className="max-w-2xl mx-auto py-12 space-y-8 text-center animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText size={40} />
            </div>
            <h3 className="text-3xl font-bold">Repositorio Digital de la Fundación</h3>
            <p className="text-slate-500">
              Accede a la carpeta compartida donde se alojarán los manuales técnicos, diagnósticos en PDF, audios informativos (Podcasts) y respaldos de la Fase 1.
            </p>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50">
              <Button size="lg" className="w-full h-16 rounded-2xl text-lg font-bold flex items-center justify-center gap-3">
                Ir a Google Drive <ExternalLink size={20} />
              </Button>
              <p className="mt-4 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                Acceso restringido solo a personal autorizado y profesores.
              </p>
            </div>
          </div>
        )}

      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 grayscale opacity-70">
            <div className="w-8 h-8 bg-slate-800 rounded-md flex items-center justify-center text-white">
              <Building2 size={18} />
            </div>
            <span className="font-bold text-sm tracking-tight text-slate-900">FNTSV <span className="text-slate-400 font-medium">| 2024</span></span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Proyecto Académico: Ingeniería de Software y Gestión IT
          </p>
          <div className="flex gap-6">
             {/* Iconos sociales minimalistas */}
             <div className="w-8 h-8 rounded-full bg-slate-100"></div>
             <div className="w-8 h-8 rounded-full bg-slate-100"></div>
             <div className="w-8 h-8 rounded-full bg-slate-100"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
