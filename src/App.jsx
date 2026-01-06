import React, { useState } from 'react';
import {
  FaGithub, FaLinkedin, FaEnvelope, FaServer, FaCode, FaBrain,
  FaChalkboardTeacher, FaMobileAlt, FaWhatsapp, FaLanguage
} from 'react-icons/fa';
import {
  SiNestjs, SiReact, SiPostgresql, SiMongodb, SiDocker,
  SiRabbitmq, SiGithubactions, SiOpenai
} from 'react-icons/si';

// DICCIONARIO DE TRADUCCIONES
const translations = {
  es: {
    nav: { projects: "01. Proyectos", exp: "02. Experiencia", skills: "03. Skills" },
    hero: {
      hi: "Hola, soy Kevin Vazquez",
      title: "Arquitecto Backend.",
      subtitle: "Construyo lógica escalable para problemas complejos.",
      desc: "Desarrollador Full-Stack especializado en Backend Architecture. Enfocado en sistemas de alta disponibilidad, IA y automatización Fintech.",
      button: "Ver mi trabajo"
    },
    projects: {
      title: "Proyectos Destacados",
      p1: {
        title: "Asistente de Finanzas con IA",
        desc: "Aplicación integral utilizando NestJS y React para gestionar flujos de efectivo con gráficos dinámicos.",
        highlights: [
          "Asistente basado en IA (OpenAI/LangChain) para análisis en tiempo real.",
          "Interfaz intuitiva para visualización de métricas complejas."
        ]
      },
      p2: {
        title: "SaaS Facturación (Reportable)",
        desc: "Plataforma para gestión de facturación electrónica y manual.",
        highlights: [
          "Arquitectura con RabbitMQ para grandes volúmenes de datos.",
          "Reducción del 20% en tiempos de procesamiento contable.",
          "CI/CD con GitHub Actions para despliegues seguros."
        ]
      }
    },
    experience: {
      title: "Experiencia Profesional",
      e1: { company: "El Principado", role: "Desarrollador Backend", desc: "Solución in-house para WhatsApp, eliminando 100% costos de terceros." },
      e2: { company: "Ferretería La Ruta", role: "Desarrollador FullStack", desc: "Sistema móvil de inventario con sincronización de imágenes en tiempo real." },
      e3: { company: "CONACYT / Mentoría", role: "Mentor Técnico", desc: "Liderazgo de sesiones sobre arquitecturas modernas y Clean Code." }
    }
  },
  en: {
    nav: { projects: "01. Projects", exp: "02. Experience", skills: "03. Skills" },
    hero: {
      hi: "Hi, I'm Kevin Vazquez",
      title: "Backend Architect.",
      subtitle: "I build scalable logic for complex problems.",
      desc: "Full-Stack Developer specialized in Backend Architecture. Focused on high-availability systems, AI integration, and Fintech automation.",
      button: "Check my work"
    },
    projects: {
      title: "Featured Projects",
      p1: {
        title: "Personal Finance AI Assistant",
        desc: "Comprehensive application using NestJS and React to manage cash flows with dynamic charts.",
        highlights: [
          "AI-based assistant (OpenAI/LangChain) for real-time analysis.",
          "Intuitive interface for visualizing complex financial metrics."
        ]
      },
      p2: {
        title: "Electronic Invoicing SaaS (Reportable)",
        desc: "SaaS platform for electronic and manual invoicing management.",
        highlights: [
          "RabbitMQ architecture for high-volume data processing.",
          "20% reduction in accounting processing time.",
          "CI/CD with GitHub Actions for secure deployments."
        ]
      }
    },
    experience: {
      title: "Professional Experience",
      e1: { company: "El Principado", role: "Backend Developer", desc: "In-house WhatsApp solution, eliminating 100% of third-party costs." },
      e2: { company: "Ferretería La Ruta", role: "FullStack Developer", desc: "Mobile inventory system with real-time image synchronization." },
      e3: { company: "CONACYT / Mentorship", role: "Technical Mentor", desc: "Leading sessions on modern architectures and Clean Code." }
    }
  }
};

const App = () => {
  const [lang, setLang] = useState('es');
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-[#0a192f] text-slate-300 font-sans selection:bg-cyan-500/30">

      {/* NAVEGACIÓN */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a192f]/90 backdrop-blur-sm border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-cyan-400 font-mono font-bold text-xl tracking-tighter cursor-default">&lt;KV /&gt;</h1>
          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-8 text-sm font-mono">
              <a href="#projects" className="hover:text-cyan-400 transition-colors">{t.nav.projects}</a>
              <a href="#experience" className="hover:text-cyan-400 transition-colors">{t.nav.exp}</a>
            </div>
            {/* BOTÓN CAMBIO DE IDIOMA */}
            <button
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 px-3 py-1 rounded-md border border-cyan-400/30 transition-all font-mono text-sm"
            >
              <FaLanguage size={20} /> {lang.toUpperCase()}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-32">

        {/* HERO */}
        <section className="mb-32">
          <p className="text-cyan-400 font-mono mb-5">{t.hero.hi}</p>
          <h2 className="text-5xl md:text-7xl font-bold text-slate-100 mb-6">{t.hero.title}</h2>
          <h3 className="text-4xl md:text-6xl font-bold text-slate-400 mb-8 leading-tight">{t.hero.subtitle}</h3>
          <p className="max-w-xl text-lg text-slate-400 mb-10">{t.hero.desc}</p>
          <div className="flex gap-6">
            <a href="https://github.com/EducatVazquez" className="text-2xl hover:text-cyan-400 transition-colors"><FaGithub /></a>
            <a href="https://linkedin.com/in/kevin-vazquez-dev" className="text-2xl hover:text-cyan-400 transition-colors"><FaLinkedin /></a>
            <a href="mailto:kdvm@eduvazquez.com" className="text-2xl hover:text-cyan-400 transition-colors"><FaEnvelope /></a>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-20">
          <h2 className="text-3xl font-bold text-slate-100 mb-12 flex items-center">
            <span className="text-cyan-400 font-mono text-xl mr-2">01.</span> {t.nav.projects}
            <div className="h-[1px] bg-slate-700 flex-grow ml-4"></div>
          </h2>
          <div className="grid gap-10">
            <ProjectCard data={t.projects.p1} stack={[<SiNestjs />, <SiReact />, <SiOpenai />]} />
            <ProjectCard data={t.projects.p2} stack={[<SiNestjs />, <SiRabbitmq />, <SiGithubactions />]} />
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="py-20">
          <h2 className="text-3xl font-bold text-slate-100 mb-12 flex items-center">
            <span className="text-cyan-400 font-mono text-xl mr-2">02.</span> {t.nav.exp}
            <div className="h-[1px] bg-slate-700 flex-grow ml-4"></div>
          </h2>
          <div className="border-l-2 border-slate-700 ml-4 space-y-12">
            <ExpItem data={t.experience.e1} icon={<FaWhatsapp />} date="2024" />
            <ExpItem data={t.experience.e2} icon={<FaMobileAlt />} date="2023" />
            <ExpItem data={t.experience.e3} icon={<FaChalkboardTeacher />} date="2024 - Now" />
          </div>
        </section>

      </main>

      <footer className="py-10 text-center font-mono text-xs text-slate-500 border-t border-slate-800">
        <p>Built by Kevin Vazquez &copy; 2026</p>
      </footer>
    </div>
  );
};

// Componentes pequeños para mantener el código limpio
const ProjectCard = ({ data, stack }) => (
  <div className="bg-[#112240] p-8 rounded-xl border border-slate-700 hover:border-cyan-400/40 transition-all">
    <h3 className="text-2xl font-bold text-slate-100 mb-2">{data.title}</h3>
    <p className="text-slate-400 mb-4">{data.desc}</p>
    <ul className="space-y-2 mb-6 text-sm">
      {data.highlights.map((h, i) => <li key={i} className="flex items-start"><span className="text-cyan-400 mr-2">▹</span>{h}</li>)}
    </ul>
    <div className="flex gap-4 text-xl text-slate-500">{stack}</div>
  </div>
);

const ExpItem = ({ data, icon, date }) => (
  <div className="relative pl-10">
    <div className="absolute -left-[13px] bg-[#0a192f] p-1 border-2 border-cyan-400 rounded-full text-cyan-400">{icon}</div>
    <div className="flex justify-between mb-1">
      <h3 className="text-xl font-bold text-slate-100">{data.company}</h3>
      <span className="text-cyan-400 font-mono text-sm">{date}</span>
    </div>
    <p className="text-teal-400 font-mono text-xs mb-2">{data.role}</p>
    <p className="text-slate-400 text-sm">{data.desc}</p>
  </div>
);

export default App;