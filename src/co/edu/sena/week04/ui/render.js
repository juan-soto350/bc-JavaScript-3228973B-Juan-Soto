// Renderizado del DOM — named exports

import { CATEGORIES, LEVELS } from '../config.js';
import { formatDuration, formatCategory, stockClass } from '../utils/formatters.js';

// Llena los <select> de categoría en formularios y filtros
export const populateSelects = () => {
  const opts = CATEGORIES.map(({ id, name, icon }) =>
    `<option value="${id}">${icon} ${name}</option>`
  ).join('');

  ['category', 'edit-category', 'filter-category'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    // El primero es un select de formulario (lleva opción vacía), el de filtro no
    if (id === 'filter-category') {
      el.innerHTML = `<option value="">Todas las categorías</option>${opts}`;
    } else {
      el.innerHTML = `<option value="">Seleccionar...</option>${opts}`;
    }
  });

  // Select de nivel
  const levelOpts = Object.values(LEVELS).map(({ id, name }) =>
    `<option value="${id}">${name}</option>`
  ).join('');
  ['level', 'edit-level'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = `<option value="">Seleccionar...</option>${levelOpts}`;
  });
};

// Renderiza la tabla de sesiones — destructuring en el map
export const renderTable = (sessions = []) => {
  const tbody = document.getElementById('products-body');
  const count = document.getElementById('product-count');

  count.textContent = `${sessions.length} sesión${sessions.length !== 1 ? 'es' : ''}`;

  if (sessions.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state">No hay sesiones. ¡Agrega una!</td></tr>`;
    return;
  }

  tbody.innerHTML = sessions.map(({ id, name, category, duration, capacity, level, stockStatus }) => `
    <tr class="fade-in">
      <td>${name}</td>
      <td>${formatCategory(category)}</td>
      <td>${formatDuration(duration)}</td>
      <td class="${stockClass(stockStatus)}">${capacity} plazas</td>
      <td><span class="level-badge level-${level}">${LEVELS[level]?.name ?? level}</span></td>
      <td>
        <button class="btn btn-secondary btn-small" data-action="edit"   data-id="${id}">✏️</button>
        <button class="btn btn-danger   btn-small" data-action="delete" data-id="${id}">🗑️</button>
      </td>
    </tr>
  `).join('');
};

// Abre el modal de edición con los datos de la sesión
export const openEditModal = ({ id, name, category, duration, capacity, level, instructor }) => {
  document.getElementById('edit-id').value        = id;
  document.getElementById('edit-name').value      = name;
  document.getElementById('edit-category').value  = category;
  document.getElementById('edit-price').value     = duration;   // campo reutilizado = duración
  document.getElementById('edit-quantity').value  = capacity;   // campo reutilizado = plazas
  document.getElementById('edit-level').value     = level;
  document.getElementById('edit-modal').classList.remove('hidden');
};

export const closeEditModal = () =>
  document.getElementById('edit-modal').classList.add('hidden');