// Utilidades de formato — named exports

import { CATEGORIES, LEVELS } from '../config.js';

// Formatea minutos como "15 min" o "1h 30 min"
export const formatDuration = mins => {
  const m = Number(mins);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h}h ${r} min` : `${h}h`;
};

// Devuelve etiqueta de categoría con emoji
export const formatCategory = id => {
  const cat = CATEGORIES.find(c => c.id === id);
  return cat ? `${cat.icon} ${cat.name}` : id;
};

// Devuelve etiqueta de nivel
export const formatLevel = id => LEVELS[id]?.name ?? id;

// Devuelve clase CSS para el estado de stock
export const stockClass = status => ({ ok: 'stock-ok', low: 'stock-low', critical: 'stock-low', out: 'stock-out' }[status] ?? '');