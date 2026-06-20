"use client";

import { useState, useEffect } from 'react';

// --- TRANSLATIONS DICTIONARY ---
const content = {
  en: {
    nav: {
      expertise: "Expertise",
      work: "Selected Work",
      stack: "Tech Stack",
      contact: "Contact",
      book: "Book Consult"
    },
    hero: {
      headline: "You bring the marketing vision. I build the technical solutions that make it real inside Salesforce Marketing Cloud.",
      subhead: "Freelance Technical Consultant & Engineer specialized in advanced SFMC implementations, custom programmatic solutions, and flawless multi-cloud synchronizations.",
      ctaPrimary: "View Architecture Work",
      ctaSecondary: "Let's Talk"
    },
    pillars: {
      title: "Core Specializations",
      cards: [
        {
          title: "Advanced SFMC Engineering",
          desc: "Going far beyond basic studio setups. Writing custom SSJS, highly optimized AMPscript, and complex SQL scripts in Automation Studio to power complex relational data segments and custom Journey Builder activities."
        },
        {
          title: "Service Cloud Integrations",
          desc: "Eliminating data silos. End-to-end configuration of Marketing Cloud Connect, real-time data streaming via REST/SOAP APIs, custom Apex Triggers, and optimization of Synchronized Data Extensions to protect your contact limits."
        },
        {
          title: "Technical Architecture & Strategy",
          desc: "Designing future-proof data schemas, fixing failing automations, mapping Contact Builder models accurately, and auditing setups to ensure your marketing engine is Data Cloud and AI-ready."
        }
      ]
    },
    work: {
      title: "Selected Work & Case Studies",
      cases: [
        {
          title: "End-to-End Real-Time Transactional E-Commerce Engine",
          challenge: "An e-commerce brand needed to send immediate, real-time post-purchase notifications (order confirmations, shipping updates, tracking status) driven by their Service Cloud Order Management System (OMS). Traditional batch synchronization caused delays of up to an hour, leading to anxious customers and flooded support queues.",
          execution: "Built an instant, event-driven transactional flow. Utilized Service Cloud Flows and custom Apex Classes to capture OMS status shifts the millisecond they happened, sending the data payloads instantly to SFMC via the Transactional Messaging REST API. Designed responsive email templates in SFMC that dynamically parsed the complex JSON payload via AMPscript.",
          impact: "Achieved transactional email delivery times of under 2 seconds from the moment a purchase was made. Reduced 'Where is my order?' customer support tickets by 42% and significantly boosted post-purchase customer satisfaction (CSAT) scores."
        },
        {
          title: "Salvaging a Failing Enterprise Data Engine",
          challenge: "A retail giant's nightly Automation Studio workflow regularly timed out at the 30-minute mark due to poorly structured, nested SQL queries processing over 15M customer profiles.",
          execution: "Rewrote, modularized, and indexed the SQL queries. Re-architected data retention policies in Contact Builder and introduced event-driven error handling scripts.",
          impact: "Automation execution time plummeted by 65% (from 45 minutes to 16 minutes), completely eliminating query timeouts and restoring stable downstream audience segmentation."
        },
        {
          title: "Multi-Brand Contest Architecture & Automated Selection Engine",
          challenge: "A high-profile marketing agency wanted to launch high-traffic contest landing pages inside SFMC, but lacked a secure, randomized, and legally compliant way to filter duplicates, prevent fraud, and select winners from millions of entries directly within the platform's native tools.",
          execution: "Designed and developed highly optimized, responsive CloudPages using HTML/CSS, AMPscript, and SSJS to capture user registration data securely into structured Data Extensions. To solve the winner selection challenge, I engineered an external Python application that connected to SFMC via the API, safely pulled the entry pool, executed a strict deduplication and randomized lottery algorithm, and pushed the winners back into SFMC to trigger automated winner journeys.",
          impact: "Successfully processed over 500,000 contest entries with zero downtime. Saved the marketing team dozens of hours of manual, risky data manipulation each week, providing a 100% automated and legally auditable winner selection process."
        }
      ]
    },
    contact: {
      header: "Let’s Resolve Your Platform Friction.",
      paragraph: "Have a broken data link? An automation that regularly fails? Or need an experienced architectural blueprint for your next multi-cloud launch? Drop your details below, and let's configure a solution.",
      labels: {
        name: "Name",
        email: "Corporate Email",
        system: "Primary System Challenge",
        options: ["Cross-Cloud Sync", "Custom Development", "Setup Audit", "Other"],
        brief: "Project Brief",
        submit: "Send me a message →"
      }
    }
  },
  es: {
    nav: {
      expertise: "Experiencia",
      work: "Casos de Éxito",
      stack: "Stack Tecnológico",
      contact: "Contacto",
      book: "Enviar Consulta"
    },
    hero: {
      headline: "Tú traes la visión de marketing. Yo construyo las soluciones técnicas que la hacen realidad en Salesforce Marketing Cloud.",
      subhead: "Consultor técnico especializado en implementaciones avanzadas de SFMC, soluciones programáticas a medida y sincronizaciones entre nubes.",
      ctaPrimary: "Ver Casos de Éxito",
      ctaSecondary: "Hablemos de Integración"
    },
    pillars: {
      title: "Especializaciones Principales",
      cards: [
        {
          title: "Ingeniería Avanzada en SFMC",
          desc: "Más allá de la configuración básica. Desarrollo SSJS nativo, AMPscript altamente optimizado y consultas SQL complejas en Automation Studio para alimentar segmentos de datos relacionales y actividades personalizadas en Journey Builder."
        },
        {
          title: "Integración con Service Cloud",
          desc: "Eliminación de silos de datos. Configuración integral de Marketing Cloud Connect, transmisión de datos en tiempo real mediante APIs REST/SOAP, Apex Triggers a medida y optimización de Data Extensions Sincronizadas cuidando tus límites de contactos."
        },
        {
          title: "Arquitectura Técnica y Estrategia",
          desc: "Diseño de esquemas de datos preparados para el futuro, optimización de automatizaciones críticas, modelado correcto en Contact Builder y auditorías técnicas para asegurar que tu ecosistema esté listo para Data Cloud y la IA."
        }
      ]
    },
    work: {
      title: "Proyectos Destacados y Casos de Éxito",
      cases: [
        {
          title: "Motor Transaccional de E-Commerce en Tiempo Real de Extremo a Extremo",
          challenge: "Una marca de comercio electrónico necesitaba enviar notificaciones inmediatas y en tiempo real tras la compra (confirmaciones de pedido, actualizaciones de envío, estado del pedido) impulsadas por su Sistema de Gestión de Pedidos (OMS) en Service Cloud. La sincronización tradicional por lotes causaba retrasos de hasta una hora, lo que generaba ansiedad en los clientes y saturaba los canales de soporte.",
          execution: "Construí un flujo transaccional instantáneo guiado por eventos. Utilicé Flows de Service Cloud y Clases Apex personalizadas para capturar los cambios de estado del OMS en el milisegundo en que ocurrían, enviando los paquetes de datos al instante a SFMC a través de su API REST. Diseñé plantillas de correo adaptables en SFMC que procesaban dinámicamente el complejo payload JSON mediante AMPscript.",
          impact: "Se lograron tiempos de entrega de correos transaccionales de menos de 1 minuto desde el momento de la compra. Redujo los tickets de soporte técnico sobre '¿Dónde está mi pedido?' en un 42% y aumentó significativamente la satisfacción del cliente (CSAT) post-compra."
        },
        {
          title: "Rescate y Optimización de un Motor de Datos Empresarial",
          challenge: "Los flujos nocturnos de Automation Studio de un gigante del retail fallaban constantemente por superar el límite de 30 minutos, debido a consultas SQL anidadas e ineficientes que procesaban más de 15 millones de perfiles.",
          execution: "Reescritura, modularización e indexación de las consultas SQL. Reestructuración de políticas de retención de datos en Contact Builder e introducción de scripts automatizados para el control de errores.",
          impact: "El tiempo de ejecución de las automatizaciones cayó un 65% (de 45 a 16 minutos), eliminando por completo los fallos por timeout y estabilizando la segmentación de audiencias."
        },
        {
          title: "Arquitectura de Concursos Multi-Marca y Motor de Selección Automatizado",
          challenge: "Una agencia de marketing de alto perfil quería lanzar páginas de aterrizaje para concursos masivos dentro de SFMC, pero carecía de una forma segura, aleatoria y legalmente conforme para filtrar duplicados, prevenir fraudes y seleccionar ganadores entre millones de registros utilizando solo las herramientas nativas de la plataforma.",
          execution: "Diseñé y desarrollé CloudPages altamente optimizadas y accesibles utilizando HTML/CSS, AMPscript y SSJS para capturar de forma segura los datos de registro en Data Extensions estructuradas. Para resolver la selección de ganadores, programé una aplicación externa en Python conectada a SFMC a través de su API. Esta app extraía de forma segura el pool de participantes, ejecutaba un algoritmo estricto de deduplicación y sorteo aleatorio, y devolvía los ganadores a SFMC para activar Journeys automáticos de notificación.",
          impact: "Se procesaron con éxito más de 500,000 registros de concursos con cero tiempo de inactividad. Ahorró al equipo de marketing decenas de horas semanales de manipulación manual y arriesgada de datos, entregando un proceso de selección de ganadores 100% automatizado y auditable legalmente."
        }
      ]
    },
    contact: {
      header: "Resolvamos los Problemas de tu Plataforma.",
      paragraph: "¿Tienes un flujo de datos roto? ¿Una automatización que falla constantemente? ¿O necesitas un plano de arquitectura experimentado para tu próximo lanzamiento entre nubes? Déjame los detalles y configuremos una solución.",
      labels: {
        name: "Nombre",
        email: "Email Corporativo",
        system: "Desafío Principal en la Plataforma",
        options: ["Sincronización entre Nubes", "Desarrollo a Medida", "Auditoría", "Otro"],
        brief: "Breve Descripción del Proyecto",
        submit: "Enviar consulta →"
      }
    }
  }
};

export default function Portfolio() {
  const [lang, setLang] = useState<'en' | 'es'>('es');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const t = content[lang];

  // System Preference Detection Effect
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
    }
  }, []);

  // HTML Class Update Effect
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-[#F3F4F6] font-sans selection:bg-[#00F2FE] selection:text-[#0B0F19] overflow-x-hidden transition-colors duration-300">
      
      {/* FIXED NAVIGATION */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-[#0B0F19]/80 backdrop-blur-xl border-b border-slate-200 dark:border-[#161B26] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-mono text-slate-900 dark:text-[#F3F4F6] font-bold text-xl tracking-tight">
            <span className="text-[#00F2FE]">{"<"}</span>SYSTEM.ARCHITECT<span className="text-[#00F2FE]">{"/>"}</span>
          </div>
          
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600 dark:text-[#9CA3AF]">
            <a href="#expertise" className="hover:text-[#00F2FE] transition-colors">{t.nav.expertise}</a>
            <a href="#work" className="hover:text-[#00F2FE] transition-colors">{t.nav.work}</a>
            <a href="#stack" className="hover:text-[#00F2FE] transition-colors">{t.nav.stack}</a>
            <a href="#contact" className="hover:text-[#00F2FE] transition-colors">{t.nav.contact}</a>
          </nav>

          <div className="flex items-center gap-4 md:gap-6">
            
            {/* Theme Toggle */}
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full border border-slate-300 dark:border-gray-800 text-slate-600 dark:text-[#9CA3AF] hover:bg-slate-100 dark:hover:bg-[#161B26] transition-all"
            >
              {theme === 'dark' ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>

            {/* Language Pill Toggle */}
            <div className="flex bg-slate-100 dark:bg-[#161B26] rounded-full p-1 border border-slate-300 dark:border-gray-800 transition-colors">
              <button 
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${lang === 'en' ? 'bg-white dark:bg-[#0B0F19] text-[#00F2FE] shadow-sm' : 'text-slate-500 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-[#F3F4F6]'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLang('es')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${lang === 'es' ? 'bg-white dark:bg-[#0B0F19] text-[#00F2FE] shadow-sm' : 'text-slate-500 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-[#F3F4F6]'}`}
              >
                ES
              </button>
            </div>
            
            <a href="#contact" className="hidden md:block px-5 py-2 text-sm font-medium border border-[#6366F1] text-slate-900 dark:text-[#F3F4F6] rounded-md hover:bg-[#6366F1]/10 transition-all duration-300 text-center">
              {t.nav.book}
            </a>
          </div>
        </div>
      </header>

      <main className="pt-20">
        
        {/* SECTION 1: HERO CANVAS */}
        <section className="relative min-h-[90vh] flex items-center">
          {/* Subtle Background Glow */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00F2FE]/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#6366F1]/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full z-10">
            {/* 60% Left Side */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-[#F3F4F6]">
                {t.hero.headline.split(".").map((sentence, idx, arr) => (
                  <span key={idx}>
                    {sentence}{idx !== arr.length - 1 && "."}
                    {idx === 0 && <br />}
                  </span>
                ))}
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-[#9CA3AF] max-w-2xl leading-relaxed">
                {t.hero.subhead}
              </p>
              <div className="flex flex-wrap gap-4 mt-4">
                <a href="#work" className="inline-block px-8 py-3 bg-[#00F2FE] text-[#0B0F19] font-bold rounded-md hover:bg-[#00F2FE]/90 shadow-[0_0_20px_rgba(0,242,254,0.3)] transition-all hover:scale-105 text-center">
                  {t.hero.ctaPrimary}
                </a>
                <a href="#contact" className="inline-block px-8 py-3 border border-[#6366F1] text-slate-900 dark:text-[#F3F4F6] font-bold rounded-md hover:bg-[#6366F1]/10 transition-all text-center">
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </div>

            {/* 40% Right Side: Live Synced Bridge Mockup */}
            <div className="lg:col-span-5 h-[400px] w-full bg-white/50 dark:bg-[#161B26]/50 backdrop-blur-xl border border-slate-200 dark:border-gray-800 rounded-xl p-6 relative flex flex-col justify-between overflow-hidden group shadow-xl dark:shadow-none transition-colors">
              {/* Node 1: Service Cloud */}
              <div className="flex items-center gap-4 bg-slate-900 dark:bg-[#0B0F19] p-4 rounded-lg border border-slate-700 dark:border-gray-700 w-3/4 self-start z-10 text-white">
                <div className="w-3 h-3 rounded-full bg-[#6366F1] animate-pulse" />
                <div>
                  <div className="text-xs font-mono text-slate-400 dark:text-[#9CA3AF]">NODE: 01</div>
                  <div className="text-sm font-bold">Service Cloud API</div>
                </div>
              </div>

              {/* Data Flow Bridge */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <svg width="100%" height="100%" className="opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                    <path d="M 50 100 C 150 100 150 300 350 300" fill="transparent" stroke="url(#gradient)" strokeWidth="2" strokeDasharray="5,5" className="animate-[dash_30s_linear_infinite]" />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6366F1" />
                        <stop offset="100%" stopColor="#00F2FE" />
                      </linearGradient>
                    </defs>
                 </svg>
                 {/* Mock JSON Payload */}
                 <div className="absolute font-mono text-[10px] text-[#00F2FE] bg-slate-900/90 dark:bg-[#0B0F19]/80 p-2 rounded border border-[#00F2FE]/30 shadow-lg top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                   {`{ "status": "synced", "latency": "1.2s" }`}
                 </div>
              </div>

              {/* Node 2: Marketing Cloud */}
              <div className="flex items-center gap-4 bg-slate-900 dark:bg-[#0B0F19] p-4 rounded-lg border border-slate-700 dark:border-gray-700 w-3/4 self-end z-10 text-white">
                <div className="w-3 h-3 rounded-full bg-[#00F2FE] animate-pulse" />
                <div>
                  <div className="text-xs font-mono text-slate-400 dark:text-[#9CA3AF]">NODE: 02</div>
                  <div className="text-sm font-bold">SFMC Data Extension</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: CORE SPECIALIZATIONS */}
        <section id="expertise" className="py-24 bg-white dark:bg-[#0B0F19] relative border-t border-slate-200 dark:border-gray-800 transition-colors">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-12 text-slate-900 dark:text-[#F3F4F6]"><span className="text-[#6366F1]">/</span> {t.pillars.title}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.pillars.cards.map((card, idx) => (
                <div key={idx} className="bg-slate-50 dark:bg-[#161B26]/80 backdrop-blur-md p-8 rounded-xl border border-slate-200 dark:border-gray-800 hover:border-[#00F2FE]/50 dark:hover:border-[#00F2FE]/50 hover:-translate-y-2 transition-all duration-300 group flex flex-col min-h-[320px] shadow-sm hover:shadow-md dark:shadow-none">
                  {/* Minimalist Vectors */}
                  <div className="mb-6 text-[#6366F1] group-hover:text-[#00F2FE] transition-colors">
                    {idx === 0 && <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>}
                    {idx === 1 && <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
                    {idx === 2 && <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-[#F3F4F6]">{card.title}</h3>
                  <p className="text-slate-600 dark:text-[#9CA3AF] leading-relaxed text-sm flex-grow">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: SELECTED WORK */}
        <section id="work" className="py-24 bg-slate-50 dark:bg-[#0B0F19] relative transition-colors">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-16 text-slate-900 dark:text-[#F3F4F6]"><span className="text-[#00F2FE]">/</span> {t.work.title}</h2>
            
            <div className="flex flex-col gap-24">
              {t.work.cases.map((project, idx) => (
                <article key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
                  
                  {/* Visual Snippet Container (Always Dark Theme to represent a code editor) */}
                  <div className="w-full lg:w-1/2 h-80 bg-[#161B26] border border-gray-800 rounded-xl p-6 shadow-2xl relative overflow-hidden flex flex-col justify-center">
                     <div className="absolute top-0 left-0 w-full h-8 bg-[#0B0F19] border-b border-gray-800 flex items-center px-4 gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                     </div>
                     <pre className="font-mono text-xs md:text-sm text-[#9CA3AF] mt-6 overflow-x-auto">
                       {idx === 0 && (
                         <code>
<span className="text-[#6366F1]">HttpRequest</span> req = <span className="text-[#6366F1]">new</span> HttpRequest();<br/>
req.setEndpoint(<span className="text-[#00F2FE]">'callout:SFMC/messaging/v1/email/messages/'</span> + msgKey);<br/>
req.setMethod(<span className="text-[#00F2FE]">'POST'</span>);<br/>
req.setBody(<span className="text-[#00F2FE]">{`'{"definitionKey": "Order_Confirm", "recipient": ...}'`}</span>);<br/><br/>
<span className="text-gray-500">// Instant transactional trigger from Service Cloud</span><br/>
<span className="text-[#6366F1]">HttpResponse</span> res = http.send(req);
                         </code>
                       )}
                       {idx === 1 && (
                         <code>
<span className="text-[#6366F1]">SELECT</span> c.SubscriberKey, o.OrderTotal<br/>
<span className="text-[#6366F1]">FROM</span> Ent.Customers c<br/>
<span className="text-[#6366F1]">INNER JOIN</span> [<span className="text-[#00F2FE]">Optimized_Orders_IDX</span>] o <br/>
&nbsp;&nbsp;<span className="text-[#6366F1]">ON</span> c.Id = o.CustomerId<br/>
<span className="text-[#6366F1]">WHERE</span> o.Date {'>'} GETDATE() - 30<br/><br/>
<span className="text-gray-500">/* Query time reduced from 45m to 16m */</span>
                         </code>
                       )}
                       {idx === 2 && (
                         <code>
<span className="text-[#6366F1]">import</span> FuelSDK<br/>
<span className="text-[#6366F1]">import</span> random<br/><br/>
<span className="text-gray-500"># Fetch pool & deduplicate</span><br/>
client = FuelSDK.ET_Client()<br/>
entries = client.get_data_extension_rows(<span className="text-[#00F2FE]">'Contest_Pool'</span>)<br/>
unique = list(set([row[<span className="text-[#00F2FE]">'Email'</span>] <span className="text-[#6366F1]">for</span> row <span className="text-[#6366F1]">in</span> entries]))<br/><br/>
<span className="text-gray-500"># Algorithmic selection</span><br/>
winners = random.sample(unique, <span className="text-[#00F2FE]">50</span>)
                         </code>
                       )}
                     </pre>
                  </div>

                  {/* Written Content */}
                  <div className="w-full lg:w-1/2 flex flex-col gap-6">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-[#F3F4F6]">{project.title}</h3>
                    
                    <div>
                      <h4 className="text-xs font-mono font-bold text-[#6366F1] mb-2 uppercase">{lang === 'en' ? 'Challenge' : 'El Reto'}</h4>
                      <p className="text-slate-600 dark:text-[#9CA3AF] text-sm">{project.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-xs font-mono font-bold text-[#00F2FE] mb-2 uppercase">{lang === 'en' ? 'Technical Execution' : 'Ejecución Técnica'}</h4>
                      <p className="text-slate-600 dark:text-[#9CA3AF] text-sm">{project.execution}</p>
                    </div>
                    
                    <div className="bg-white dark:bg-[#161B26]/50 p-4 rounded-lg border-l-2 border-[#00F2FE] shadow-sm dark:shadow-none">
                      <h4 className="text-xs font-mono font-bold text-slate-900 dark:text-[#F3F4F6] mb-2 uppercase">{lang === 'en' ? 'Business Impact' : 'Impacto'}</h4>
                      <p className="text-slate-900 dark:text-[#F3F4F6] text-sm font-medium">{project.impact}</p>
                    </div>
                  </div>

                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: THE TECHNICAL DNA */}
        <section id="stack" className="py-24 bg-white dark:bg-[#0B0F19] border-t border-slate-200 dark:border-gray-800 transition-colors">
          <div className="max-w-7xl mx-auto px-6">
            <div className="border border-slate-200 dark:border-gray-700 rounded-xl overflow-hidden bg-slate-50 dark:bg-[#161B26]/30">
              {/* Dashboard Header */}
              <div className="bg-slate-100 dark:bg-[#161B26] p-4 text-center border-b border-slate-200 dark:border-gray-700">
                <span className="font-mono text-sm tracking-widest text-slate-600 dark:text-[#9CA3AF]">MY TECHNICAL DNA</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Quadrant 1 */}
                <div className="p-8 border-b md:border-r border-slate-200 dark:border-gray-700">
                  <h4 className="font-mono text-xs text-[#6366F1] mb-6 tracking-wider">SFMC ECOSYSTEM</h4>
                  <div className="flex flex-wrap gap-3">
                    {['Automation Studio', 'Journey Builder', 'Contact Builder', 'CloudPages'].map(tag => (
                      <span key={tag} className="px-3 py-1 font-mono text-xs bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-gray-700 rounded text-slate-700 dark:text-[#F3F4F6] shadow-sm dark:shadow-none">{tag}</span>
                    ))}
                  </div>
                </div>

                {/* Quadrant 2 */}
                <div className="p-8 border-b border-slate-200 dark:border-gray-700">
                  <h4 className="font-mono text-xs text-[#00F2FE] mb-6 tracking-wider">PROGRAMMING & QUERY LANGUAGES</h4>
                  <div className="flex flex-wrap gap-3">
                    {['AMPscript', 'SSJS', 'SQL (T-SQL)', 'JavaScript (ES6+)', 'Apex', 'LWC'].map(tag => (
                      <span key={tag} className="px-3 py-1 font-mono text-xs bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-gray-700 rounded text-slate-700 dark:text-[#F3F4F6] shadow-sm dark:shadow-none">{tag}</span>
                    ))}
                  </div>
                </div>

                {/* Quadrant 3 */}
                <div className="p-8 border-b md:border-b-0 md:border-r border-slate-200 dark:border-gray-700">
                  <h4 className="font-mono text-xs text-[#00F2FE] mb-6 tracking-wider">CORE INTEGRATIONS</h4>
                  <div className="flex flex-wrap gap-3">
                    {['Marketing Cloud Connect', 'APIs', 'REST / SOAP Web Services'].map(tag => (
                      <span key={tag} className="px-3 py-1 font-mono text-xs bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-gray-700 rounded text-slate-700 dark:text-[#F3F4F6] shadow-sm dark:shadow-none">{tag}</span>
                    ))}
                  </div>
                </div>

                {/* Quadrant 4 */}
                <div className="p-8">
                  <h4 className="font-mono text-xs text-[#6366F1] mb-6 tracking-wider">DATA SECURITY & ARCHITECTURE</h4>
                  <div className="flex flex-wrap gap-3">
                    {['Relational Data Modeling', 'OAuth 2.0 Auth', 'Event-Driven Architectures'].map(tag => (
                      <span key={tag} className="px-3 py-1 font-mono text-xs bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-gray-700 rounded text-slate-700 dark:text-[#F3F4F6] shadow-sm dark:shadow-none">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: THE INTAKE TERMINAL */}
        <section id="contact" className="py-24 bg-slate-50 dark:bg-[#0B0F19] transition-colors">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-white dark:bg-[#161B26] border border-slate-200 dark:border-gray-700 rounded-xl p-8 md:p-12 flex flex-col lg:flex-row gap-12 shadow-2xl dark:shadow-2xl relative overflow-hidden transition-colors">
              
              {/* Terminal Decorative Lines */}
              <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-[#00F2FE] to-[#6366F1]"></div>

              {/* Left Copy */}
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-[#F3F4F6]">{t.contact.header}</h2>
                <p className="text-slate-600 dark:text-[#9CA3AF] leading-relaxed">
                  {t.contact.paragraph}
                </p>
              </div>

              {/* Right Form */}
              <div className="w-full lg:w-7/12">
                <form action="https://formsubmit.co/7390164b3aea0c8af1b9995d7482eddb" method="POST" className="flex flex-col gap-6">
                  {/* Security & Config hidden inputs for FormSubmit */}
                  <input type="hidden" name="_subject" value="New Portfolio Consultation Request!" />
                  <input type="hidden" name="_template" value="box" />
                  <input type="hidden" name="_captcha" value="false" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-xs text-slate-500 dark:text-[#9CA3AF]">{t.contact.labels.name}</label>
                      <input type="text" name="Name" required className="bg-slate-50 dark:bg-[#0B0F19] border border-slate-300 dark:border-gray-700 rounded-md px-4 py-2 text-sm text-slate-900 dark:text-[#F3F4F6] focus:outline-none focus:border-[#00F2FE] transition-colors" placeholder="Jane Doe" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-xs text-slate-500 dark:text-[#9CA3AF]">{t.contact.labels.email}</label>
                      <input type="email" name="Email" required className="bg-slate-50 dark:bg-[#0B0F19] border border-slate-300 dark:border-gray-700 rounded-md px-4 py-2 text-sm text-slate-900 dark:text-[#F3F4F6] focus:outline-none focus:border-[#00F2FE] transition-colors" placeholder="jane@enterprise.com" />
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs text-slate-500 dark:text-[#9CA3AF]">{t.contact.labels.system}</label>
                    <select name="System Challenge" required className="bg-slate-50 dark:bg-[#0B0F19] border border-slate-300 dark:border-gray-700 rounded-md px-4 py-2 text-sm text-slate-900 dark:text-[#F3F4F6] focus:outline-none focus:border-[#00F2FE] transition-colors appearance-none">
                      {t.contact.labels.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs text-slate-500 dark:text-[#9CA3AF]">{t.contact.labels.brief}</label>
                    <textarea name="Project Brief" rows={4} required className="bg-slate-50 dark:bg-[#0B0F19] border border-slate-300 dark:border-gray-700 rounded-md px-4 py-2 text-sm text-slate-900 dark:text-[#F3F4F6] focus:outline-none focus:border-[#00F2FE] transition-colors resize-none" placeholder="..."></textarea>
                  </div>

                  <button type="submit" className="self-start px-8 py-3 mt-2 bg-transparent border border-[#00F2FE] text-slate-900 dark:text-[#00F2FE] font-mono text-sm rounded-md hover:bg-[#00F2FE] hover:text-[#0B0F19] transition-all duration-300">
                    {t.contact.labels.submit}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

      </main>
      
      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-[#161B26] py-8 text-center text-xs font-mono text-slate-500 dark:text-gray-600 transition-colors">
         © {new Date().getFullYear()} SYSTEM.ARCHITECT. Gerard RC. All nodes synced.
      </footer>
    </div>
  );
}