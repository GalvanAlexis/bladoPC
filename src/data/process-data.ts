export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Charla inicial',
    desc: 'Me contás qué te preocupa de tu negocio, sin tecnicismos. Vemos si puedo ayudarte y cuál sería el primer paso.',
    detail: 'Salís de la charla con una idea clara de qué se puede resolver primero y qué no hace falta todavía.',
  },
  {
    num: '02',
    title: 'Diagnóstico con línea base',
    desc: 'Revisamos qué datos tenés, cómo se registran y qué números importan. Antes de tocar nada, acordamos cómo vamos a medir la mejora.',
    detail: 'Queda por escrito qué se mide hoy y contra qué números vamos a comparar el resultado.',
  },
  {
    num: '03',
    title: 'Implementación',
    desc: 'Armamos la solución más simple que resuelva el problema: tablero, automatización, proyección o sistema, con revisión humana donde corresponde.',
    detail: 'Construimos por partes cortas y te muestro avances para ajustar antes de cerrar.',
  },
  {
    num: '04',
    title: 'Medición y ajuste',
    desc: 'Comparamos contra la línea base, ajustamos lo que haga falta y dejamos documentado cómo usarlo y qué mirar.',
    detail: 'Te llevás una guía breve para que el equipo lo use sin depender de mí en el día a día.',
  },
];
