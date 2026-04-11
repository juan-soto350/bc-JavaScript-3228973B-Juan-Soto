// Modelo de sesión de meditación — entidad principal del dominio

import { THRESHOLDS } from '../config.js';

export default class Session {
  constructor({ name, category, duration, capacity, level, instructor = 'Sin instructor' }) {
    this.id         = crypto.randomUUID();
    this.name       = name;
    this.category   = category;
    this.duration   = Number(duration);   // minutos
    this.capacity   = Number(capacity);   // plazas disponibles
    this.level      = level;
    this.instructor = instructor;
    this.createdAt  = new Date().toISOString();
  }

  // Valor total = duración × plazas (métrica de carga del sistema)
  get total() { return this.duration * this.capacity; }

  // Estado de disponibilidad según umbrales
  get stockStatus() {
    if (this.capacity === 0)                    return 'out';
    if (this.capacity <= THRESHOLDS.critical)   return 'critical';
    if (this.capacity <= THRESHOLDS.low)        return 'low';
    return 'ok';
  }
}