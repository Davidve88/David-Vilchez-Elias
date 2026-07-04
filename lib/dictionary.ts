import type { Lang } from "./types";

export const dictionary = {
  en: {
    nav: {
      home: "Home",
      work: "Work",
      about: "About",
      aiProjects: "AI Projects",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Marketing Strategist · AI Builder",
      headline: "A marketing strategist who builds with AI.",
      subheadline:
        "15+ years shaping brand, innovation, and digital marketing strategy for companies like Coca-Cola and Heineken — now designing and building AI-powered tools to solve the same problems faster.",
      ctaFullTime: "Open to full-time roles",
      ctaConsulting: "Available for select consulting",
    },
    about: {
      heading: "About",
      cvNote:
        "Based in Austria, working across DACH and Latin America.",
    },
    work: {
      heading: "Featured Work",
      subheading:
        "Three flagship projects spanning brand strategy, innovation, and digital marketing.",
      viewAll: "View all case studies",
      viewCaseStudy: "View case study",
      archiveHeading: "Case Study Archive",
      archiveSubheading:
        "Seven projects across brand strategy, innovation, and digital marketing.",
      allCategories: "All",
      backToWork: "Back to work",
    },
    ai: {
      heading: "AI Projects",
      subheading:
        "Tools I designed and built myself, using no-code and AI-assisted development.",
      launchTool: "Launch tool",
      englishTool: "(English tool)",
      backToHome: "Back to home",
      problem: "Problem",
      whoFor: "Who it's for",
      howItWorks: "How it works",
    },
    caseStudy: {
      client: "Client",
      industry: "Industry",
      year: "Year",
      role: "Role",
      context: "Context",
      objective: "Objective",
      contribution: "My Contribution",
      process: "Process",
      insights: "Key Insights",
      outcomes: "Outcomes",
      learnings: "Key Learnings",
      strategicApproach: "Strategic Approach",
      strategy: "Strategy",
    },
    contact: {
      heading: "Contact",
      subheading:
        "Open to full-time roles and select consulting engagements. Get in touch.",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      sending: "Sending...",
      success: "Thanks for reaching out — I'll get back to you soon.",
      error: "Something went wrong. Please try again or email me directly.",
      orReach: "Or reach me directly",
      mailto: "Email me",
      linkedin: "Connect on LinkedIn",
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Built with Next.js, Tailwind, and a healthy amount of AI.",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      work: "Trabajo",
      about: "Sobre mí",
      aiProjects: "Proyectos de IA",
      contact: "Contacto",
    },
    hero: {
      eyebrow: "Estratega de Marketing · Constructor de IA",
      headline: "Un estratega de marketing que construye con IA.",
      subheadline:
        "Más de 15 años definiendo estrategias de marca, innovación y marketing digital para empresas como Coca-Cola y Heineken — ahora diseñando y construyendo herramientas con IA para resolver los mismos problemas más rápido.",
      ctaFullTime: "Disponible para roles full-time",
      ctaConsulting: "Disponible para consultoría selecta",
    },
    about: {
      heading: "Sobre mí",
      cvNote: "Basado en Austria, trabajando en DACH y Latinoamérica.",
    },
    work: {
      heading: "Trabajo Destacado",
      subheading:
        "Tres proyectos insignia que abarcan estrategia de marca, innovación y marketing digital.",
      viewAll: "Ver todos los casos de estudio",
      viewCaseStudy: "Ver caso de estudio",
      archiveHeading: "Archivo de Casos de Estudio",
      archiveSubheading:
        "Siete proyectos en estrategia de marca, innovación y marketing digital.",
      allCategories: "Todos",
      backToWork: "Volver al trabajo",
    },
    ai: {
      heading: "Proyectos de IA",
      subheading:
        "Herramientas que diseñé y construí yo mismo, usando desarrollo no-code y asistido por IA.",
      launchTool: "Abrir herramienta",
      englishTool: "(Herramienta en inglés)",
      backToHome: "Volver al inicio",
      problem: "Problema",
      whoFor: "Para quién es",
      howItWorks: "Cómo funciona",
    },
    caseStudy: {
      client: "Cliente",
      industry: "Industria",
      year: "Año",
      role: "Rol",
      context: "Contexto",
      objective: "Objetivo",
      contribution: "Mi Contribución",
      process: "Proceso",
      insights: "Insights Clave",
      outcomes: "Resultados",
      learnings: "Aprendizajes Clave",
      strategicApproach: "Enfoque Estratégico",
      strategy: "Estrategia",
    },
    contact: {
      heading: "Contacto",
      subheading:
        "Disponible para roles full-time y consultoría selecta. Escríbeme.",
      name: "Nombre",
      email: "Correo electrónico",
      message: "Mensaje",
      send: "Enviar mensaje",
      sending: "Enviando...",
      success: "Gracias por escribir — te responderé pronto.",
      error: "Algo salió mal. Intenta de nuevo o escríbeme directamente.",
      orReach: "O contáctame directamente",
      mailto: "Escríbeme",
      linkedin: "Conecta en LinkedIn",
    },
    footer: {
      rights: "Todos los derechos reservados.",
      builtWith: "Construido con Next.js, Tailwind y una buena dosis de IA.",
    },
  },
} satisfies Record<Lang, unknown>;

export function getDictionary(lang: Lang) {
  return dictionary[lang];
}

export const languages: Lang[] = ["en", "es"];

export function isValidLang(lang: string): lang is Lang {
  return languages.includes(lang as Lang);
}
