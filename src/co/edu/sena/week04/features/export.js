// Módulo de exportación CSV — cargado bajo demanda (dynamic import)

import { formatDuration, formatCategory, formatLevel } from '../utils/formatters.js';

// Convierte array de sesiones a string CSV
export const toCSV = (sessions = []) => {
  const header = 'Nombre,Categoría,Duración,Plazas,Nivel,Instructor,Creado';
  const rows = sessions.map(({ name, category, duration, capacity, level, instructor, createdAt }) =>
    [
      name,
      formatCategory(category),
      formatDuration(duration),
      capacity,
      formatLevel(level),
      instructor,
      new Date(createdAt).toLocaleDateString('es-ES'),
    ].join(',')
  );
  return [header, ...rows].join('\n');
};

// Descarga el CSV como archivo
export const exportToCSV = sessions => {
  const csv  = toCSV(sessions);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = Object.assign(document.createElement('a'), {
    href: url, download: 'zenflow-sesiones.csv',
  });
  a.click();
  URL.revokeObjectURL(url);
};