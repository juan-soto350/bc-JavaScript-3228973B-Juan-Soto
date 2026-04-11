// Módulo de reportes — cargado bajo demanda (dynamic import)

import { CATEGORIES } from '../config.js';
import { formatDuration } from '../utils/formatters.js';

// Genera objeto de estadísticas a partir del array de sesiones
// Destructuring en parámetros del reduce y en el return
export const generateReport = (sessions = []) => {
  const total    = sessions.length;
  const totalMin = sessions.reduce((acc, { duration }) => acc + duration, 0);
  const avgDur   = total ? Math.round(totalMin / total) : 0;
  const totalCap = sessions.reduce((acc, { capacity }) => acc + capacity, 0);
  const withoutCapacity = sessions.filter(({ capacity }) => capacity === 0).length;

  // Distribución por categoría usando reduce + destructuring
  const byCategory = CATEGORIES.map(({ id, name, icon }) => ({
    label: `${icon} ${name}`,
    count: sessions.filter(s => s.category === id).length,
  }));

  return { total, totalMin, avgDur, totalCap, withoutCapacity, byCategory, formattedAvg: formatDuration(avgDur) };
};

// Renderiza las tarjetas de reportes en el contenedor
export const renderReport = (report, container) => {
  const { total, formattedAvg, totalCap, withoutCapacity, byCategory } = report;

  const cards = [
    { label: 'Total Sesiones',      value: total,             cls: ''        },
    { label: 'Duración Promedio',   value: formattedAvg,      cls: 'info'    },
    { label: 'Plazas Totales',      value: totalCap,          cls: 'success' },
    { label: 'Sin Disponibilidad',  value: withoutCapacity,   cls: withoutCapacity > 0 ? 'danger' : 'success' },
    ...byCategory.map(({ label, count }) => ({ label, value: count, cls: '' })),
  ];

  container.innerHTML = cards.map(({ label, value, cls }) => `
    <div class="report-card ${cls}">
      <h4>${label}</h4>
      <div class="value">${value}</div>
    </div>
  `).join('');
};