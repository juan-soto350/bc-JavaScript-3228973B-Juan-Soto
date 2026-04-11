// Event handlers — named exports

import { add, update, remove, findById, filter, getAll } from '../services/manager.js';
import { validateSession } from '../utils/validators.js';
import { renderTable, openEditModal, closeEditModal } from './render.js';

// Lee los valores de los filtros y re-renderiza
const applyFilters = () => renderTable(filter({
  search:   document.getElementById('search').value,
  category: document.getElementById('filter-category').value,
  stock:    document.getElementById('filter-stock').value,
}));

// Muestra errores simples como alert (sin toast extra)
const showErrors = errors => alert(errors.join('\n'));

// Adjunta todos los listeners al DOM
export const attachEvents = () => {

  // Formulario agregar
  document.getElementById('product-form').addEventListener('submit', e => {
    e.preventDefault();
    const data = {
      name:       document.getElementById('name').value.trim(),
      category:   document.getElementById('category').value,
      duration:   document.getElementById('price').value,      // campo reutilizado
      capacity:   document.getElementById('quantity').value,   // campo reutilizado
      level:      document.getElementById('level').value,
      instructor: document.getElementById('instructor')?.value?.trim() ?? '',
    };
    const errors = validateSession(data);
    if (errors.length) { showErrors(errors); return; }
    add(data);
    e.target.reset();
    applyFilters();
  });

  // Formulario editar
  document.getElementById('edit-form').addEventListener('submit', e => {
    e.preventDefault();
    const id   = document.getElementById('edit-id').value;
    const data = {
      name:     document.getElementById('edit-name').value.trim(),
      category: document.getElementById('edit-category').value,
      duration: document.getElementById('edit-price').value,
      capacity: document.getElementById('edit-quantity').value,
      level:    document.getElementById('edit-level').value,
    };
    const errors = validateSession(data);
    if (errors.length) { showErrors(errors); return; }
    update(id, data);
    closeEditModal();
    applyFilters();
  });

  // Cerrar modal
  document.getElementById('modal-close').addEventListener('click', closeEditModal);
  document.getElementById('cancel-edit').addEventListener('click', closeEditModal);
  document.getElementById('edit-modal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeEditModal();
  });

  // Delegación sobre la tabla: edit / delete
  document.getElementById('products-body').addEventListener('click', e => {
    const { action, id } = e.target.dataset;
    if (!action || !id) return;
    if (action === 'edit') {
      const session = findById(id);
      if (session) openEditModal(session);
    }
    if (action === 'delete') {
      if (!confirm('¿Eliminar esta sesión?')) return;
      remove(id);
      applyFilters();
    }
  });

  // Filtros en tiempo real
  ['search', 'filter-category', 'filter-stock'].forEach(id =>
    document.getElementById(id)?.addEventListener('input', applyFilters)
  );
  document.getElementById('filter-category')?.addEventListener('change', applyFilters);
  document.getElementById('filter-stock')?.addEventListener('change', applyFilters);

  // Cargar reportes — dynamic import
  document.getElementById('load-reports').addEventListener('click', async () => {
    const btn = document.getElementById('load-reports');
    btn.textContent = 'Cargando...';
    btn.disabled = true;
    try {
      const { generateReport, renderReport } = await import('../features/reports.js');
      const report    = generateReport(getAll());
      const container = document.getElementById('reports-container');
      renderReport(report, container);
    } catch (err) {
      console.error('Error cargando reportes:', err);
    } finally {
      btn.textContent = 'Actualizar';
      btn.disabled = false;
    }
  });

  // Exportar CSV — dynamic import
  document.getElementById('export-btn')?.addEventListener('click', async () => {
    try {
      const { exportToCSV } = await import('../features/export.js');
      exportToCSV(getAll());
    } catch (err) {
      console.error('Error exportando:', err);
    }
  });
};