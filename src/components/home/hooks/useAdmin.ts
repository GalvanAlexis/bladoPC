'use client';

import { useState, useEffect, useCallback } from 'react';

export interface SkillItem {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  potency: number;
  color: string;
  details: string;
  icon: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  details: string;
  tags: string[];
  localOnly: boolean;
}

export interface AboutItem {
  id: string;
  title: string;
  desc: string;
  details: string;
  tags: string[];
}

export interface HeroContent {
  tagline: string;
  headline1: string;
  headline2: string;
  description: string;
}

export interface PortfolioAdminState {
  hero: HeroContent;
  services: ServiceItem[];
  skills: SkillItem[];
  about: AboutItem[];
}

const DEFAULT_HERO: HeroContent = {
  tagline: 'Ciencia de Datos · IA Aplicada · Decisiones para PyMEs',
  headline1: '¿Decidís el futuro de tu negocio a ojo?',
  headline2: '¿Cansado de tareas repetitivas?',
  description: 'Transformá tus datos en decisiones claras para vender más, ordenar tu stock y ahorrar horas cada semana.',
};

const DEFAULT_STATE: PortfolioAdminState = {
  hero: DEFAULT_HERO,
  services: [
    { id: 'data', title: 'Ciencia de Datos y Tableros', subtitle: 'Decisiones con Evidencia', desc: 'Análisis profundo de ventas, costos y stock para tomar decisiones claras sin pelear con planillas.', details: 'Diseñamos tableros claros analizando la información real de tu negocio para detectar qué deja margen y dónde mejorar.', tags: ['Tableros', 'Análisis de Ventas', 'Control de Stock', 'Predicción'], localOnly: false },
    { id: 'software', title: 'Automatizaciones con IA', subtitle: 'Menos Trabajo Manual', desc: 'Sistemas a medida para PyMEs y emprendedores que ahorran horas de trabajo a la semana.', details: 'Analizamos cómo tu negocio pierde tiempo en tareas manuales y desarrollamos automatizaciones conectadas a tus herramientas actuales.', tags: ['Reportes Automáticos', 'Integración de APIs', 'IA Aplicada', 'Sistemas a Medida'], localOnly: false },
  ],
  skills: [
    { id: 'ai-data', icon: '◈', title: 'Ciencia de Datos e IA', desc: 'Análisis de datos, predicción de demanda y automatización inteligente.', tags: ['Python', 'Pandas', 'Análisis Predictivo', 'NLP', 'IA Aplicada'], potency: 85, color: '#8b5cf6', details: 'Aplicación del método científico y modelos de datos para optimizar operaciones reales en PyMEs.' },
    { id: 'fullstack', icon: '⬡', title: 'Sistemas Web y Tableros', desc: 'Aplicaciones web claras para visualizar indicadores y operar en producción.', tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'], potency: 92, color: '#e11d48', details: 'Desarrollo de tableros de gestión y plataformas a medida orientadas a la simplicidad de uso.' },
    { id: 'backend', icon: '▣', title: 'Bases de Datos y APIs', desc: 'Estructuras confiables para unificar datos dispersos de ventas y clientes.', tags: ['PostgreSQL', 'Python (Django)', 'Node.js', 'APIs REST'], potency: 88, color: '#3b82f6', details: 'Diseño de esquemas relacionales, limpieza de datos e integración de fuentes comerciales.' },
  ],
  about: [
    { id: 'perfil', title: 'El Perfil Técnico', desc: 'Estudiante avanzado de Ciencia de Datos e IA y desarrollador de software.', details: 'Combino formación en Ciencia de Datos e Inteligencia Artificial con desarrollo de sistemas en producción para PyMEs de Chascomús y toda Argentina.', tags: ['Ciencia de Datos', 'IA Aplicada', 'PyMEs', 'Full-Stack'] },
    { id: 'formacion', title: 'Formación y Propósito', desc: 'Tecnicatura Superior en Ciencia de Datos e IA (2.º año aprobado).', details: 'Curso el último año de la Tecnicatura Superior en Ciencia de Datos e IA en el ISFDyT 57, convencido de que acercar la ciencia y los datos a las PyMEs impulsa el futuro de Argentina.', tags: ['ISFDyT 57', 'Método Científico', 'Futuro Argentina', 'PyMEs'] },
  ],
};

const STORAGE_KEY = 'blado-admin';

function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

function loadState(): PortfolioAdminState {
  if (typeof window === 'undefined') return deepClone(DEFAULT_STATE);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PortfolioAdminState>;
      const merged: PortfolioAdminState = {
        hero: { ...DEFAULT_HERO, ...parsed.hero },
        services: parsed.services ?? deepClone(DEFAULT_STATE.services),
        skills: parsed.skills ?? deepClone(DEFAULT_STATE.skills),
        about: parsed.about ?? deepClone(DEFAULT_STATE.about),
      };
      return merged;
    }
  } catch { /* ignore */ }
  return deepClone(DEFAULT_STATE);
}

function saveState(state: PortfolioAdminState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch { /* ignore */ }
}

export function useAdmin() {
  const [state, setState] = useState<PortfolioAdminState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hidratación inicial desde localStorage
    setState(loadState());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveState(state);
  }, [state, loaded]);

  const update = useCallback((partial: Partial<PortfolioAdminState>) => {
    setState(prev => ({ ...prev, ...partial }));
  }, []);

  const updateHero = useCallback((hero: Partial<HeroContent>) => {
    setState(prev => ({ ...prev, hero: { ...prev.hero, ...hero } }));
  }, []);

  const addService = useCallback((item: ServiceItem) => {
    setState(prev => ({ ...prev, services: [...prev.services, item] }));
  }, []);

  const updateService = useCallback((id: string, item: Partial<ServiceItem>) => {
    setState(prev => ({
      ...prev,
      services: prev.services.map(s => s.id === id ? { ...s, ...item } : s),
    }));
  }, []);

  const deleteService = useCallback((id: string) => {
    setState(prev => ({ ...prev, services: prev.services.filter(s => s.id !== id) }));
  }, []);

  const addSkill = useCallback((item: SkillItem) => {
    setState(prev => ({ ...prev, skills: [...prev.skills, item] }));
  }, []);

  const updateSkill = useCallback((id: string, item: Partial<SkillItem>) => {
    setState(prev => ({
      ...prev,
      skills: prev.skills.map(s => s.id === id ? { ...s, ...item } : s),
    }));
  }, []);

  const deleteSkill = useCallback((id: string) => {
    setState(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) }));
  }, []);

  const addAbout = useCallback((item: AboutItem) => {
    setState(prev => ({ ...prev, about: [...prev.about, item] }));
  }, []);

  const updateAbout = useCallback((id: string, item: Partial<AboutItem>) => {
    setState(prev => ({
      ...prev,
      about: prev.about.map(a => a.id === id ? { ...a, ...item } : a),
    }));
  }, []);

  const deleteAbout = useCallback((id: string) => {
    setState(prev => ({ ...prev, about: prev.about.filter(a => a.id !== id) }));
  }, []);

  const reset = useCallback(() => {
    setState(deepClone(DEFAULT_STATE));
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  }, []);

  return {
    ...state,
    loaded,
    update,
    updateHero,
    addService, updateService, deleteService,
    addSkill, updateSkill, deleteSkill,
    addAbout, updateAbout, deleteAbout,
    reset,
  };
}
