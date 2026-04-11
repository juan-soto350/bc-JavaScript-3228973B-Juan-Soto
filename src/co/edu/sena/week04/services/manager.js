// Servicio principal: gestión de sesiones con destructuring

import Session from '../models/Session.js';
import { load, save } from './storage.js';

// Estado mutable del módulo
let sessions = load().map(data => Object.assign(new Session(data), data));

// Devuelve copia del array
export const getAll = () => [...sessions];

// Agrega nueva sesión — destructuring en parámetro
export const add = ({ name, category, duration, capacity, level, instructor }) => {
  const session = new Session({ name, category, duration, capacity, level, instructor });
  sessions = [...sessions, session];
  save(sessions);
  return session;
};

// Actualiza por id — spread para mantener inmutabilidad
export const update = (id, changes) => {
  sessions = sessions.map(s =>
    s.id === id ? Object.assign(new Session({ ...s, ...changes }), { id: s.id, createdAt: s.createdAt }) : s
  );
  save(sessions);
};

// Elimina por id
export const remove = id => {
  sessions = sessions.filter(s => s.id !== id);
  save(sessions);
};

// Busca por id
export const findById = id => sessions.find(s => s.id === id) ?? null;

// Filtros encadenados — destructuring de opciones
export const filter = ({ search = '', category = '', stock = '' } = {}) => {
  let result = [...sessions];
  if (search)   result = result.filter(({ name, instructor }) =>
    name.toLowerCase().includes(search.toLowerCase()) ||
    instructor.toLowerCase().includes(search.toLowerCase())
  );
  if (category) result = result.filter(s => s.category === category);
  if (stock === 'low')       result = result.filter(s => s.stockStatus === 'low' || s.stockStatus === 'critical');
  if (stock === 'out')       result = result.filter(s => s.stockStatus === 'out');
  if (stock === 'available') result = result.filter(s => s.stockStatus === 'ok');
  return result;
};