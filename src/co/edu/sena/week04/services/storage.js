// Servicio de persistencia con localStorage

import { APP_CONFIG } from '../config.js';

const { storageKey } = APP_CONFIG;

export const load = () => {
  try {
    return JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  } catch {
    return [];
  }
};

export const save = items =>
  localStorage.setItem(storageKey, JSON.stringify(items));

export const clear = () => localStorage.removeItem(storageKey);