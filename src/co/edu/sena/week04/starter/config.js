// Configuración global de ZenFlow — dominio meditación y mindfulness

export const APP_CONFIG = {
  name: 'ZenFlow',
  version: '1.0.0',
  storageKey: 'zenflow_sessions',
};

// Umbrales de alerta para duración y capacidad
export const THRESHOLDS = {
  low: 10,       // stock bajo (plazas disponibles)
  critical: 3,   // stock crítico
};

// Categorías de sesión del dominio
export const CATEGORIES = [
  { id: 'breathing',     name: 'Respiración',   icon: '🌬️' },
  { id: 'mindfulness',   name: 'Mindfulness',   icon: '🧠' },
  { id: 'sleep',         name: 'Sueño',         icon: '🌙' },
  { id: 'movement',      name: 'Movimiento',    icon: '🤸' },
  { id: 'visualization', name: 'Visualización', icon: '🌈' },
];

// Niveles de intensidad
export const LEVELS = {
  beginner:     { id: 'beginner',     name: 'Principiante', color: '#48bb78' },
  intermediate: { id: 'intermediate', name: 'Intermedio',   color: '#ed8936' },
  advanced:     { id: 'advanced',     name: 'Avanzado',     color: '#ef4444' },
};

export default { APP_CONFIG, THRESHOLDS, CATEGORIES, LEVELS };