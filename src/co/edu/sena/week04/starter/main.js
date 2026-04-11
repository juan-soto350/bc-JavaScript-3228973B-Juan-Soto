// Punto de entrada — orquesta init de la app

import { APP_CONFIG } from './config.js';
import { getAll } from './services/manager.js';
import { populateSelects, renderTable } from './ui/render.js';
import { attachEvents } from './ui/events.js';

const init = () => {
  populateSelects();
  renderTable(getAll());
  attachEvents();
  console.log(`✅ ${APP_CONFIG.name} v${APP_CONFIG.version} listo`);
};

document.addEventListener('DOMContentLoaded', init);