'use strict';

  /* ══════════════════════════════════════════
     CONSTANTES DEL DOMINIO
  ══════════════════════════════════════════ */
  const CATEGORIES = {
    breathing:     { name: 'Respiración',   emoji: '🌬️' },
    mindfulness:   { name: 'Mindfulness',   emoji: '🧠' },
    sleep:         { name: 'Sueño',         emoji: '🌙' },
    movement:      { name: 'Movimiento',    emoji: '🤸' },
    visualization: { name: 'Visualización', emoji: '🌈' },
  };

  const PRIORITIES = {
    high:   { name: 'Alta',  badgeClass: 'badge-high' },
    medium: { name: 'Media', badgeClass: 'badge-med'  },
    low:    { name: 'Baja',  badgeClass: 'badge-low'  },
  };

  const STORAGE_KEY = 'zenflow-sessions';

  /* ══════════════════════════════════════════
     ESTADO GLOBAL
  ══════════════════════════════════════════ */
  let items         = [];
  let editingId     = null;   // null = crear nuevo | number = editar

  /* ══════════════════════════════════════════
     PERSISTENCIA — localStorage
     No necesitas base de datos: el navegador
     guarda los datos entre sesiones.
  ══════════════════════════════════════════ */
  const loadItems = () =>
    JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');

  const saveItems = list =>
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));

  /* ══════════════════════════════════════════
     CRUD
  ══════════════════════════════════════════ */

  // Crea una sesión nueva y devuelve el array actualizado
  const createItem = ({ name, description, category, priority, duration }) => {
    const newItem = {
      id:          Date.now(),          // id único con timestamp
      name,
      description: description ?? '',
      category,
      priority,
      duration:    duration ? Number(duration) : null,
      active:      true,                // siempre activa al crear
      createdAt:   new Date().toISOString(),
      updatedAt:   null,
    };
    const next = [...items, newItem];   // spread: no muta items
    saveItems(next);
    return next;
  };

  // Actualiza una sesión por id y devuelve el array actualizado
  const updateItem = (id, changes) => {
    const next = items.map(item =>
      item.id === id
        ? { ...item, ...changes, updatedAt: new Date().toISOString() }
        : item
    );
    saveItems(next);
    return next;
  };

  // Elimina una sesión por id
  const deleteItem = id => {
    const next = items.filter(item => item.id !== id);
    saveItems(next);
    return next;
  };

  // Invierte el estado activo/inactivo
  const toggleActive = id => {
    const next = items.map(item =>
      item.id === id
        ? { ...item, active: !item.active, updatedAt: new Date().toISOString() }
        : item
    );
    saveItems(next);
    return next;
  };

  // Elimina todas las inactivas
  const clearInactive = () => {
    const next = items.filter(item => item.active);
    saveItems(next);
    return next;
  };

  /* ══════════════════════════════════════════
     FILTROS — encadenados con default params
  ══════════════════════════════════════════ */

  const filterByStatus = (list, status = 'all') => {
    if (status === 'active')   return list.filter(i => i.active);
    if (status === 'inactive') return list.filter(i => !i.active);
    return list;
  };

  const filterByCategory = (list, category = 'all') =>
    category === 'all' ? list : list.filter(i => i.category === category);

  const filterByPriority = (list, priority = 'all') =>
    priority === 'all' ? list : list.filter(i => i.priority === priority);

  const searchItems = (list, query = '') => {
    if (!query.trim()) return list;
    const q = query.toLowerCase();
    return list.filter(i =>
      i.name.toLowerCase().includes(q) ||
      (i.description ?? '').toLowerCase().includes(q)
    );
  };

  // Aplica todos los filtros encadenados
  const applyFilters = (list, { status = 'all', category = 'all', priority = 'all', search = '' } = {}) => {
    let r = filterByStatus(list, status);
    r = filterByCategory(r, category);
    r = filterByPriority(r, priority);
    r = searchItems(r, search);
    return r;
  };

  /* ══════════════════════════════════════════
     ESTADÍSTICAS — reduce
  ══════════════════════════════════════════ */
  const getStats = (list = []) => {
    const total    = list.length;
    const active   = list.filter(i => i.active).length;
    const inactive = total - active;

    const byCategory = list.reduce((acc, i) => {
      acc[i.category] = (acc[i.category] ?? 0) + 1;
      return acc;
    }, {});

    const byPriority = list.reduce((acc, i) => {
      acc[i.priority] = (acc[i.priority] ?? 0) + 1;
      return acc;
    }, {});

    const totalMinutes = list
      .filter(i => i.active && i.duration)
      .reduce((acc, i) => acc + i.duration, 0);

    return { total, active, inactive, byCategory, byPriority, totalMinutes };
  };

  /* ══════════════════════════════════════════
     RENDERIZADO
  ══════════════════════════════════════════ */
  const fmtDate = iso =>
    new Date(iso).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });

  // Renderiza un item como string HTML
  const renderItem = ({ id, name, description, category, priority, duration, active, createdAt }) => `
    <div class="item ${active ? '' : 'inactive'} priority-${priority}" data-id="${id}">
      <input type="checkbox" class="item-checkbox" ${active ? 'checked' : ''}
             title="${active ? 'Desactivar' : 'Activar'}" />
      <div class="item-content">
        <div class="item-name">${name}</div>
        ${description ? `<p class="item-desc">${description}</p>` : ''}
        <div class="item-meta">
          <span class="badge badge-cat">
            ${CATEGORIES[category]?.emoji ?? '🧘'} ${CATEGORIES[category]?.name ?? category}
          </span>
          <span class="badge ${PRIORITIES[priority]?.badgeClass ?? ''}">
            ${PRIORITIES[priority]?.name ?? priority}
          </span>
          ${duration ? `<span class="badge badge-dur">⏱️ ${duration} min</span>` : ''}
        </div>
        <div class="item-date">📅 ${fmtDate(createdAt)}</div>
      </div>
      <div class="item-actions">
        <button class="btn-icon btn-edit"   title="Editar">✏️</button>
        <button class="btn-icon btn-delete" title="Eliminar">🗑️</button>
      </div>
    </div>
  `;

  // Renderiza la lista completa
  const renderItems = list => {
    const listEl  = document.getElementById('item-list');
    const emptyEl = document.getElementById('empty-state');

    if (list.length === 0) {
      listEl.innerHTML = '';
      emptyEl.classList.add('show');
    } else {
      emptyEl.classList.remove('show');
      listEl.innerHTML = list.map(renderItem).join('');
    }
  };

  // Renderiza estadísticas
  const renderStats = stats => {
    document.getElementById('stat-total').textContent    = stats.total;
    document.getElementById('stat-active').textContent   = stats.active;
    document.getElementById('stat-inactive').textContent = stats.inactive;

    // Tarjetas base
    const baseCards = [
      { label: 'Total sesiones',  value: stats.total },
      { label: 'Activas',         value: stats.active },
      { label: 'Inactivas',       value: stats.inactive },
      { label: 'Minutos totales', value: `${stats.totalMinutes}` },
    ];

    // Tarjetas por categoría (Object.entries + map)
    const catCards = Object.entries(stats.byCategory).map(([cat, count]) => ({
      label: `${CATEGORIES[cat]?.emoji ?? ''} ${CATEGORIES[cat]?.name ?? cat}`,
      value: count,
    }));

    const allCards = [...baseCards, ...catCards];

    document.getElementById('stats-details').innerHTML = allCards
      .map(({ label, value }) => `
        <div class="stat-card">
          <h4>${label}</h4>
          <p>${value}</p>
        </div>
      `).join('');
  };

  /* ══════════════════════════════════════════
     HELPERS UI
  ══════════════════════════════════════════ */
  let toastTimer = null;
  const showToast = msg => {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  };

  const resetForm = () => {
    document.getElementById('item-form').reset();
    document.getElementById('item-id').value            = '';
    document.getElementById('form-title').textContent   = '➕ Nueva Sesión';
    document.getElementById('submit-btn').textContent   = '✅ Crear sesión';
    document.getElementById('cancel-btn').style.display = 'none';
    editingId = null;
  };

  const getCurrentFilters = () => ({
    status:   document.getElementById('filter-status').value,
    category: document.getElementById('filter-category').value,
    priority: document.getElementById('filter-priority').value,
    search:   document.getElementById('search-input').value,
  });

  const refresh = () => {
    renderItems(applyFilters(items, getCurrentFilters()));
    renderStats(getStats(items));
  };

  /* ══════════════════════════════════════════
     EVENT HANDLERS
  ══════════════════════════════════════════ */

  // Envío del formulario
  const handleSubmit = e => {
    e.preventDefault();

    const name        = document.getElementById('item-name').value.trim();
    const description = document.getElementById('item-description').value.trim();
    const category    = document.getElementById('item-category').value;
    const priority    = document.getElementById('item-priority').value;
    const duration    = document.getElementById('item-duration').value;

    // Validación
    if (!name) {
      showToast('⚠️ El nombre es obligatorio');
      document.getElementById('item-name').focus();
      return;
    }

    const data = { name, description, category, priority, duration };

    if (editingId !== null) {
      // Modo edición
      items = updateItem(editingId, data);
      showToast('✏️ Sesión actualizada');
    } else {
      // Modo creación
      items = createItem(data);
      showToast('✅ Sesión creada');
    }

    resetForm();
    refresh();
  };

  // Click en la lista (delegación de eventos)
  const handleListClick = e => {
    const itemEl = e.target.closest('[data-id]');
    if (!itemEl) return;

    const id = parseInt(itemEl.dataset.id, 10);

    if (e.target.matches('.item-checkbox')) {
      items = toggleActive(id);
      refresh();
      showToast(items.find(i => i.id === id)?.active ? '✅ Sesión activada' : '⏸️ Sesión inactivada');

    } else if (e.target.matches('.btn-edit')) {
      const item = items.find(i => i.id === id);
      if (!item) return;

      // Rellena formulario con datos del item
      document.getElementById('item-name').value        = item.name;
      document.getElementById('item-description').value = item.description ?? '';
      document.getElementById('item-category').value    = item.category;
      document.getElementById('item-priority').value    = item.priority;
      document.getElementById('item-duration').value    = item.duration ?? '';

      document.getElementById('form-title').textContent   = '✏️ Editar Sesión';
      document.getElementById('submit-btn').textContent   = '💾 Guardar cambios';
      document.getElementById('cancel-btn').style.display = 'inline-block';

      editingId = id;
      document.getElementById('item-form').scrollIntoView({ behavior: 'smooth', block: 'start' });

    } else if (e.target.matches('.btn-delete')) {
      if (!confirm(`¿Eliminar la sesión "${items.find(i => i.id === id)?.name}"?`)) return;
      items = deleteItem(id);
      refresh();
      showToast('🗑️ Sesión eliminada');
    }
  };

  /* ══════════════════════════════════════════
     INICIALIZACIÓN
  ══════════════════════════════════════════ */
  const init = () => {
    // Carga datos del localStorage (persisten entre recargas)
    items = loadItems();
    refresh();

    // Formulario
    document.getElementById('item-form')
      .addEventListener('submit', handleSubmit);

    // Cancelar edición
    document.getElementById('cancel-btn')
      .addEventListener('click', resetForm);

    // Filtros — cualquier cambio actualiza la lista
    ['filter-status', 'filter-category', 'filter-priority'].forEach(id =>
      document.getElementById(id).addEventListener('change', refresh)
    );
    document.getElementById('search-input')
      .addEventListener('input', refresh);

    // Limpiar inactivas
    document.getElementById('clear-inactive').addEventListener('click', () => {
      const inactivas = items.filter(i => !i.active).length;
      if (inactivas === 0) { showToast('ℹ️ No hay sesiones inactivas'); return; }
      if (!confirm(`¿Eliminar ${inactivas} sesión(es) inactiva(s)?`)) return;
      items = clearInactive();
      refresh();
      showToast('🗑️ Inactivas eliminadas');
    });

    // Delegación de eventos en la lista
    document.getElementById('item-list')
      .addEventListener('click', handleListClick);

    console.log(`✅ ZenFlow listo — ${items.length} sesión(es) cargada(s) desde localStorage`);
  };

  // Espera a que el DOM esté completamente cargado
  document.addEventListener('DOMContentLoaded', init);