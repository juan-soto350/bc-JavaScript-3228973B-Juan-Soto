/**
 * ============================================
 * PROYECTO SEMANA 03 - SISTEMA DE GESTIÓN CON POO
 * Dominio: App de Meditación y Mindfulness - ZenFlow
 * ============================================
 *
 * Jerarquía de clases implementada:
 *
 * MeditationItem (clase base abstracta)
 *   ├── BreathingSession    (sesiones de respiración)
 *   ├── MindfulnessSession  (sesiones de mindfulness)
 *   ├── SleepSession        (sesiones para el sueño)
 *   ├── MovementSession     (sesiones de movimiento)
 *   └── VisualizationSession (sesiones de visualización)
 *
 * Person (clase base de usuarios)
 *   ├── Practitioner  (practicante / usuario regular)
 *   └── Instructor    (instructor / creador de contenido)
 *
 * ZenFlowSystem (clase principal del sistema)
 *   └── gestiona items, usuarios y registros de práctica
 *
 * ============================================
 */

'use strict';

// ============================================
// TODO 1: CLASE BASE - MeditationItem
// Renombrada de BaseItem → MeditationItem
// para coherencia con el dominio ZenFlow
// ============================================

/**
 * Clase base abstracta para todas las sesiones ZenFlow.
 * Implementa encapsulación completa con campos privados (#).
 * No se instancia directamente; sirve como contrato para las subclases.
 */
class MeditationItem {
  // Campos privados obligatorios
  #id;
  #name;
  #active;
  #location;     // representa el instructor / autor de la sesión
  #dateCreated;

  // Campos adicionales del dominio
  #duration;     // duración en minutos
  #level;        // beginner | intermediate | advanced

  /**
   * Constructor de la clase base
   * @param {string} name     - Nombre de la sesión
   * @param {string} location - Instructor o autor
   * @param {number} duration - Duración en minutos
   * @param {string} level    - Nivel de intensidad
   */
  constructor(name, location = 'Sin instructor', duration = 10, level = 'beginner') {
    // Genera ID único con crypto.randomUUID()
    this.#id          = crypto.randomUUID();
    this.#name        = name;
    this.#location    = location;
    this.#duration    = Number(duration);
    this.#level       = level;
    this.#active      = true;              // toda sesión nace activa
    this.#dateCreated = new Date().toISOString();
  }

  // ============================================
  // GETTERS - Acceso controlado a propiedades
  // ============================================

  /** Retorna el ID único de la sesión */
  get id()          { return this.#id; }

  /** Retorna el nombre de la sesión */
  get name()        { return this.#name; }

  /** Retorna si la sesión está activa */
  get isActive()    { return this.#active; }

  /** Retorna el instructor / autor */
  get location()    { return this.#location; }

  /** Retorna la fecha de creación en ISO */
  get dateCreated() { return this.#dateCreated; }

  /** Retorna la duración en minutos */
  get duration()    { return this.#duration; }

  /** Retorna el nivel de dificultad */
  get level()       { return this.#level; }

  // ============================================
  // SETTERS - Modificación controlada con validación
  // ============================================

  /**
   * Asigna el instructor con validación
   * @param {string} value - Nombre del instructor
   */
  set location(value) {
    if (!value || value.trim() === '') {
      throw new Error('El instructor/autor no puede estar vacío');
    }
    this.#location = value.trim();
  }

  /**
   * Asigna la duración con validación numérica
   * @param {number} value - Minutos de duración
   */
  set duration(value) {
    const n = Number(value);
    if (isNaN(n) || n < 1) {
      throw new Error('La duración debe ser un número mayor a 0');
    }
    this.#duration = n;
  }

  // ============================================
  // MÉTODOS DE INSTANCIA
  // ============================================

  /**
   * Activa la sesión
   * @returns {Object} Resultado { success, message }
   */
  activate() {
    if (this.#active) {
      return { success: false, message: 'La sesión ya está activa' };
    }
    this.#active = true;
    return { success: true, message: 'Sesión activada correctamente' };
  }

  /**
   * Desactiva la sesión
   * @returns {Object} Resultado { success, message }
   */
  deactivate() {
    if (!this.#active) {
      return { success: false, message: 'La sesión ya está inactiva' };
    }
    this.#active = false;
    return { success: true, message: 'Sesión desactivada correctamente' };
  }

  /**
   * Método abstracto - DEBE sobrescribirse en cada subclase
   * @returns {Object} Información completa del elemento
   */
  getInfo() {
    throw new Error('El método getInfo() debe ser implementado en la clase hija');
  }

  /**
   * Retorna el tipo (nombre del constructor) de este objeto
   * @returns {string} Nombre de la clase concreta
   */
  getType() {
    return this.constructor.name;
  }

  /**
   * Formatea la fecha de creación para mostrar en UI
   * @returns {string} Fecha legible en español
   */
  getFormattedDate() {
    return new Date(this.#dateCreated).toLocaleDateString('es-ES', {
      day: '2-digit', month: 'short', year: 'numeric',
    });
  }
}


// ============================================
// TODO 2: CLASES DERIVADAS - 5 tipos de sesión
// Cada una extiende MeditationItem con campos
// propios y sobreescribe getInfo()
// ============================================

/**
 * Sesión de Respiración - enfocada en técnicas de control de la respiración.
 * Campos propios: technique (nombre de la técnica), cycles (ciclos recomendados).
 */
class BreathingSession extends MeditationItem {
  #technique;  // nombre de la técnica (ej: 4-7-8, Wim Hof, Pranayama)
  #cycles;     // número de ciclos recomendados por sesión

  /**
   * @param {string} name      - Nombre de la sesión
   * @param {string} location  - Instructor
   * @param {number} duration  - Duración en minutos
   * @param {string} level     - Nivel
   * @param {string} technique - Técnica de respiración
   * @param {number} cycles    - Ciclos recomendados
   */
  constructor(name, location, duration, level, technique = 'Libre', cycles = 5) {
    super(name, location, duration, level);
    this.#technique = technique;
    this.#cycles    = Number(cycles);
  }

  // Getters específicos
  get technique() { return this.#technique; }
  get cycles()    { return this.#cycles; }

  /**
   * Implementación obligatoria de getInfo()
   * @returns {Object} Toda la información de la sesión
   */
  getInfo() {
    return {
      id:        this.id,
      name:      this.name,
      type:      this.getType(),
      location:  this.location,
      duration:  this.duration,
      level:     this.level,
      technique: this.#technique,
      cycles:    this.#cycles,
      active:    this.isActive,
      date:      this.getFormattedDate(),
    };
  }
}

/**
 * Sesión de Mindfulness - atención plena y consciencia del momento presente.
 * Campos propios: focus (foco principal), guided (si es guiada o libre).
 */
class MindfulnessSession extends MeditationItem {
  #focus;    // foco de atención (mente, cuerpo, emociones, sensaciones)
  #guided;   // true = guiada por instructor | false = práctica libre

  constructor(name, location, duration, level, focus = 'mente', guided = true) {
    super(name, location, duration, level);
    this.#focus  = focus;
    this.#guided = Boolean(guided);
  }

  get focus()  { return this.#focus; }
  get guided() { return this.#guided; }

  getInfo() {
    return {
      id:       this.id,
      name:     this.name,
      type:     this.getType(),
      location: this.location,
      duration: this.duration,
      level:    this.level,
      focus:    this.#focus,
      guided:   this.#guided ? 'Guiada' : 'Libre',
      active:   this.isActive,
      date:     this.getFormattedDate(),
    };
  }
}

/**
 * Sesión de Sueño - meditaciones orientadas a mejorar el descanso.
 * Campos propios: sleepType (tipo de insomnio/relajación), binauralHz (frecuencia binaural).
 */
class SleepSession extends MeditationItem {
  #sleepType;   // insomnio, relajación profunda, sueño lúcido
  #binauralHz;  // frecuencia binaural Hz (null si no aplica)

  constructor(name, location, duration, level, sleepType = 'relajación', binauralHz = null) {
    super(name, location, duration, level);
    this.#sleepType  = sleepType;
    this.#binauralHz = binauralHz ? Number(binauralHz) : null;
  }

  get sleepType()  { return this.#sleepType; }
  get binauralHz() { return this.#binauralHz; }

  getInfo() {
    return {
      id:         this.id,
      name:       this.name,
      type:       this.getType(),
      location:   this.location,
      duration:   this.duration,
      level:      this.level,
      sleepType:  this.#sleepType,
      binauralHz: this.#binauralHz ? `${this.#binauralHz} Hz` : 'Sin binaural',
      active:     this.isActive,
      date:       this.getFormattedDate(),
    };
  }
}

/**
 * Sesión de Movimiento - yoga, tai-chi, qigong y movimiento consciente.
 * Campos propios: style (estilo de movimiento), equipment (equipamiento necesario).
 */
class MovementSession extends MeditationItem {
  #style;      // yoga, tai-chi, qigong, stretching, danza consciente
  #equipment;  // mat, bloques, silla, ninguno

  constructor(name, location, duration, level, style = 'yoga', equipment = 'ninguno') {
    super(name, location, duration, level);
    this.#style     = style;
    this.#equipment = equipment;
  }

  get style()     { return this.#style; }
  get equipment() { return this.#equipment; }

  getInfo() {
    return {
      id:        this.id,
      name:      this.name,
      type:      this.getType(),
      location:  this.location,
      duration:  this.duration,
      level:     this.level,
      style:     this.#style,
      equipment: this.#equipment,
      active:    this.isActive,
      date:      this.getFormattedDate(),
    };
  }
}

/**
 * Sesión de Visualización - imágenes mentales guiadas para logros o sanación.
 * Campos propios: theme (temática), audioType (ambiente sonoro).
 */
class VisualizationSession extends MeditationItem {
  #theme;      // naturaleza, éxito, sanación, chakras, viaje astral
  #audioType;  // silencio, música ambient, sonidos de naturaleza, cuencos tibetanos

  constructor(name, location, duration, level, theme = 'naturaleza', audioType = 'música ambient') {
    super(name, location, duration, level);
    this.#theme     = theme;
    this.#audioType = audioType;
  }

  get theme()     { return this.#theme; }
  get audioType() { return this.#audioType; }

  getInfo() {
    return {
      id:        this.id,
      name:      this.name,
      type:      this.getType(),
      location:  this.location,
      duration:  this.duration,
      level:     this.level,
      theme:     this.#theme,
      audioType: this.#audioType,
      active:    this.isActive,
      date:      this.getFormattedDate(),
    };
  }
}


// ============================================
// TODO 3: CLASE PERSON - Base para usuarios
// ============================================

/**
 * Clase base abstracta para todos los usuarios del sistema ZenFlow.
 * Encapsula id, nombre, email y fecha de registro.
 */
class Person {
  #id;
  #name;
  #email;
  #registrationDate;

  /**
   * @param {string} name  - Nombre completo
   * @param {string} email - Dirección de correo electrónico
   */
  constructor(name, email) {
    this.#id               = crypto.randomUUID();
    this.#name             = name;
    this.#registrationDate = new Date().toISOString();
    // Usa el setter para validar el email al instanciar
    this.email = email;
  }

  // Getters
  get id()               { return this.#id; }
  get name()             { return this.#name; }
  get email()            { return this.#email; }
  get registrationDate() { return this.#registrationDate; }

  /**
   * Setter con validación de formato de email usando regex
   * @param {string} value - Nuevo email
   */
  set email(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      throw new Error(`Formato de email inválido: "${value}"`);
    }
    this.#email = value;
  }

  /**
   * Retorna la información básica del usuario
   * @returns {Object} Datos del usuario
   */
  getInfo() {
    return {
      id:    this.#id,
      name:  this.#name,
      email: this.#email,
      date:  new Date(this.#registrationDate).toLocaleDateString('es-ES'),
    };
  }

  /** Retorna el nombre del constructor (tipo de rol) */
  getType() { return this.constructor.name; }

  /** Genera las iniciales del nombre para el avatar */
  getInitials() {
    return this.#name
      .split(' ')
      .map(w => w[0] ?? '')
      .join('')
      .substring(0, 2)
      .toUpperCase();
  }
}


// ============================================
// TODO 4: CLASES DE ROLES
// ============================================

/**
 * Rol Practicante - usuario que consume sesiones de meditación.
 * Lleva historial de sesiones completadas y tipo de membresía.
 */
class Practitioner extends Person {
  #sessionsCompleted;  // array de { sessionId, completedAt }
  #membershipType;     // free | premium

  /**
   * @param {string} name           - Nombre
   * @param {string} email          - Email
   * @param {string} membershipType - free | premium
   */
  constructor(name, email, membershipType = 'free') {
    super(name, email);
    this.#sessionsCompleted = [];
    this.#membershipType    = membershipType;
  }

  get sessionsCount()  { return this.#sessionsCompleted.length; }
  get membershipType() { return this.#membershipType; }

  /**
   * Registra que el practicante completó una sesión
   * @param {string} sessionId - ID de la sesión completada
   */
  completeSession(sessionId) {
    this.#sessionsCompleted.push({
      sessionId,
      completedAt: new Date().toISOString(),
    });
  }

  getInfo() {
    return {
      ...super.getInfo(),
      role:       'Practicante',
      membership: this.#membershipType,
      completed:  this.#sessionsCompleted.length,
    };
  }
}

/**
 * Rol Instructor - crea y administra sesiones de meditación.
 * Tiene especialidad, certificación y contador de sesiones impartidas.
 */
class Instructor extends Person {
  #specialty;       // tipo de meditación en que se especializa
  #certifiedBy;     // organización que emitió la certificación
  #sessionsTaught;  // contador de sesiones que ha impartido

  /**
   * @param {string} name        - Nombre
   * @param {string} email       - Email
   * @param {string} specialty   - Especialidad de meditación
   * @param {string} certifiedBy - Organización certificadora
   */
  constructor(name, email, specialty = 'Meditación general', certifiedBy = '') {
    super(name, email);
    this.#specialty      = specialty;
    this.#certifiedBy    = certifiedBy;
    this.#sessionsTaught = 0;
  }

  get specialty()      { return this.#specialty; }
  get certifiedBy()    { return this.#certifiedBy; }
  get sessionsTaught() { return this.#sessionsTaught; }

  /** Incrementa el contador de sesiones impartidas */
  teachSession() {
    this.#sessionsTaught++;
  }

  getInfo() {
    return {
      ...super.getInfo(),
      role:        'Instructor',
      specialty:   this.#specialty,
      certifiedBy: this.#certifiedBy || 'Sin certificación registrada',
      taught:      this.#sessionsTaught,
    };
  }
}


// ============================================
// TODO 5: CLASE PRINCIPAL DEL SISTEMA - ZenFlowSystem
// ============================================

/**
 * Clase principal que gestiona sesiones, usuarios y registros de práctica.
 * Usa static block para inicializar configuración al cargar la clase.
 */
class ZenFlowSystem {
  // Colecciones privadas de datos
  #items        = [];
  #users        = [];
  #transactions = [];

  // ────────────────────────────────────────
  // Static block: se ejecuta UNA VEZ al cargar la clase
  // ────────────────────────────────────────
  static {
    this.VERSION     = '1.0.0';
    this.MAX_ITEMS   = 500;
    this.SYSTEM_NAME = 'ZenFlow';
    console.log(`✅ Sistema ${this.SYSTEM_NAME} v${this.VERSION} inicializado`);
  }

  // ────────────────────────────────────────
  // Métodos estáticos de utilidad
  // ────────────────────────────────────────

  /**
   * Valida que un ID sea una cadena no vacía
   * @param {string} id - ID a validar
   * @returns {boolean}
   */
  static isValidId(id) {
    return typeof id === 'string' && id.trim().length > 0;
  }

  /**
   * Genera un ID único con crypto.randomUUID()
   * @returns {string} UUID v4
   */
  static generateId() {
    return crypto.randomUUID();
  }

  /**
   * Retorna etiqueta descriptiva para cada tipo de sesión
   * @param {string} type - Nombre del constructor
   * @returns {string} Etiqueta con emoji y nombre
   */
  static getTypeLabel(type) {
    const labels = {
      BreathingSession:     '🌬️ Respiración',
      MindfulnessSession:   '🧠 Mindfulness',
      SleepSession:         '🌙 Sueño',
      MovementSession:      '🤸 Movimiento',
      VisualizationSession: '🌈 Visualización',
    };
    return labels[type] ?? type;
  }

  // ────────────────────────────────────────
  // CRUD: Items (sesiones de meditación)
  // ────────────────────────────────────────

  /**
   * Agrega una sesión al sistema con validaciones
   * @param {MeditationItem} item - Instancia de sesión
   * @returns {Object} { success, message, item? }
   */
  addItem(item) {
    if (!(item instanceof MeditationItem)) {
      return { success: false, message: 'El item debe ser instancia de MeditationItem' };
    }
    if (this.#items.length >= ZenFlowSystem.MAX_ITEMS) {
      return { success: false, message: 'Límite máximo de sesiones alcanzado' };
    }
    this.#items.push(item);
    return { success: true, message: `Sesión "${item.name}" agregada`, item };
  }

  /**
   * Elimina una sesión por su ID
   * @param {string} id - ID de la sesión
   * @returns {Object} { success, message, item? }
   */
  removeItem(id) {
    const idx = this.#items.findIndex(i => i.id === id);
    if (idx === -1) {
      return { success: false, message: 'Sesión no encontrada' };
    }
    const [removed] = this.#items.splice(idx, 1);
    return { success: true, message: `Sesión "${removed.name}" eliminada`, item: removed };
  }

  /**
   * Busca una sesión por ID
   * @param {string} id - ID a buscar
   * @returns {MeditationItem|null}
   */
  findItem(id) {
    return this.#items.find(i => i.id === id) ?? null;
  }

  /**
   * Retorna copia del array de sesiones (no muta el original)
   * @returns {MeditationItem[]}
   */
  getAllItems() {
    return [...this.#items];
  }

  // ────────────────────────────────────────
  // Búsqueda y filtrado
  // ────────────────────────────────────────

  /**
   * Busca sesiones por nombre (case-insensitive)
   * @param {string} query - Texto a buscar
   * @returns {MeditationItem[]}
   */
  searchByName(query) {
    const term = query.toLowerCase();
    return this.#items.filter(i =>
      i.name.toLowerCase().includes(term) ||
      i.location.toLowerCase().includes(term)
    );
  }

  /**
   * Filtra sesiones por tipo (nombre del constructor)
   * @param {string} type - 'all' o nombre exacto del constructor
   * @returns {MeditationItem[]}
   */
  filterByType(type) {
    if (type === 'all') return [...this.#items];
    return this.#items.filter(i => i.getType() === type);
  }

  /**
   * Filtra sesiones por estado activo/inactivo
   * @param {boolean} active - true = activas | false = inactivas
   * @returns {MeditationItem[]}
   */
  filterByStatus(active) {
    return this.#items.filter(i => i.isActive === active);
  }

  /**
   * Aplica todos los filtros encadenados
   * @param {string} type   - Tipo de sesión o 'all'
   * @param {string} status - 'all' | 'active' | 'inactive'
   * @param {string} query  - Texto de búsqueda
   * @returns {MeditationItem[]}
   */
  applyFilters(type = 'all', status = 'all', query = '') {
    let result = this.filterByType(type);

    // Filtra por estado
    if (status === 'active')   result = result.filter(i => i.isActive);
    if (status === 'inactive') result = result.filter(i => !i.isActive);

    // Filtra por texto de búsqueda
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.location.toLowerCase().includes(q)
      );
    }
    return result;
  }

  // ────────────────────────────────────────
  // Estadísticas (reduce)
  // ────────────────────────────────────────

  /**
   * Calcula estadísticas del sistema usando reduce
   * @returns {Object} { total, active, inactive, byType, users, transactions }
   */
  getStats() {
    const total    = this.#items.length;
    const active   = this.#items.filter(i => i.isActive).length;
    const inactive = total - active;

    // Cuenta sesiones por tipo usando reduce
    const byType = this.#items.reduce((acc, item) => {
      const type = item.getType();
      acc[type]  = (acc[type] ?? 0) + 1;
      return acc;
    }, {});

    // Suma total de minutos activos usando reduce
    const totalMinutes = this.#items
      .filter(i => i.isActive)
      .reduce((acc, i) => acc + i.duration, 0);

    return {
      total,
      active,
      inactive,
      byType,
      totalMinutes,
      users:        this.#users.length,
      transactions: this.#transactions.length,
    };
  }

  // ────────────────────────────────────────
  // CRUD: Usuarios
  // ────────────────────────────────────────

  /**
   * Registra un nuevo usuario en el sistema
   * @param {Person} user - Instancia de Practitioner o Instructor
   * @returns {Object} { success, message, user? }
   */
  addUser(user) {
    if (!(user instanceof Person)) {
      return { success: false, message: 'Debe ser instancia de Person' };
    }
    // Previene emails duplicados
    if (this.#users.some(u => u.email === user.email)) {
      return { success: false, message: `Ya existe un usuario con el email "${user.email}"` };
    }
    this.#users.push(user);
    return { success: true, message: `Usuario "${user.name}" registrado`, user };
  }

  /**
   * Busca un usuario por email
   * @param {string} email - Email a buscar
   * @returns {Person|null}
   */
  findUserByEmail(email) {
    return this.#users.find(u => u.email === email) ?? null;
  }

  /**
   * Retorna copia del array de usuarios
   * @returns {Person[]}
   */
  getAllUsers() {
    return [...this.#users];
  }

  // ────────────────────────────────────────
  // Registros de práctica (transactions)
  // ────────────────────────────────────────

  /**
   * Registra una práctica realizada
   * @param {Object} data - { user, session, status, duration }
   */
  addTransaction(data) {
    this.#transactions.push({
      ...data,
      id:   crypto.randomUUID(),
      date: new Date().toISOString(),
    });
  }

  /**
   * Retorna copia del historial de prácticas
   * @returns {Object[]}
   */
  getAllTransactions() {
    return [...this.#transactions];
  }
}


// ============================================
// TODO 6: INSTANCIA DEL SISTEMA Y DATOS DE PRUEBA
// ============================================

// Instancia única del sistema
const system = new ZenFlowSystem();

// Sesiones de prueba — una por cada subclase
system.addItem(new BreathingSession(
  'Respiración 4-7-8',           'Ana López',    12, 'beginner',     '4-7-8', 8
));
system.addItem(new MindfulnessSession(
  'Atención Plena Diaria',       'Carlos Ruiz',  20, 'intermediate', 'mente', true
));
system.addItem(new SleepSession(
  'Body Scan para Dormir',       'María García', 30, 'beginner',     'sueño profundo', 528
));
system.addItem(new MovementSession(
  'Yoga Restaurativo',           'Luisa Torres', 45, 'intermediate', 'yoga', 'esterilla'
));
system.addItem(new VisualizationSession(
  'Viaje al Bosque Sagrado',     'Pedro Niño',   25, 'advanced',     'naturaleza', 'sonidos naturales'
));

// Usuarios de prueba
system.addUser(new Practitioner('Laura Mendoza', 'laura@zen.co', 'premium'));
system.addUser(new Instructor('Andrés Silva', 'andres@zen.co', 'Meditación Vipassana', 'Mindfulness Colombia'));

// Prácticas de prueba
system.addTransaction({ user: 'Laura Mendoza',  session: 'Respiración 4-7-8',    status: 'completed', duration: 12 });
system.addTransaction({ user: 'Laura Mendoza',  session: 'Body Scan para Dormir', status: 'completed', duration: 30 });
system.addTransaction({ user: 'Andrés Silva',   session: 'Yoga Restaurativo',     status: 'pending',   duration: 45 });


// ============================================
// TODO 7: REFERENCIAS AL DOM
// ============================================

const itemList       = document.getElementById('item-list');
const userList       = document.getElementById('user-list');
const txList         = document.getElementById('transaction-list');
const statsContainer = document.getElementById('stats-container');
const statsDetails   = document.getElementById('stats-details');
const filterType     = document.getElementById('filter-type');
const filterStatus   = document.getElementById('filter-status');
const searchInput    = document.getElementById('search-input');
const addItemBtn     = document.getElementById('add-item-btn');
const addUserBtn     = document.getElementById('add-user-btn');
const itemModal      = document.getElementById('item-modal');
const userModal      = document.getElementById('user-modal');
const itemForm       = document.getElementById('item-form');
const userForm       = document.getElementById('user-form');


// ============================================
// TODO 8: FUNCIONES DE RENDERIZADO
// ============================================

/** Mapeo de tipo → clase CSS del badge */
const TYPE_CSS = {
  BreathingSession:     'breathing',
  MindfulnessSession:   'mindfulness',
  SleepSession:         'sleep',
  MovementSession:      'movement',
  VisualizationSession: 'visualization',
};

/**
 * Renderiza un elemento individual como string HTML.
 * Usa template literals y destructuring de getInfo().
 * @param {MeditationItem} item
 * @returns {string} HTML del card
 */
const renderItem = item => {
  const info     = item.getInfo();
  const typeCSS  = TYPE_CSS[item.getType()] ?? '';
  const typeLabel= ZenFlowSystem.getTypeLabel(item.getType());

  // Construye líneas de detalles específicos de cada subclase
  const extraFields = ['technique','cycles','focus','guided','sleepType',
                       'binauralHz','style','equipment','theme','audioType'];
  const extras = extraFields
    .filter(k => info[k] !== undefined)
    .map(k => `<p><strong>${k}:</strong> ${info[k]}</p>`)
    .join('');

  return `
    <div class="item-card ${item.isActive ? '' : 'inactive'}" data-id="${item.id}">
      <div class="item-card-header">
        <span class="item-type ${typeCSS}">${typeLabel}</span>
        <span class="availability-badge ${item.isActive ? 'available' : 'borrowed'}">
          ${item.isActive ? '✅ Activa' : '⏸️ Inactiva'}
        </span>
      </div>
      <div class="item-title">${item.name}</div>
      <div class="item-author">🎓 ${item.location}</div>
      <div class="item-details">
        <p>⏱️ ${item.duration} min &nbsp;·&nbsp; 🎯 ${item.level}</p>
        ${extras}
        <p style="margin-top:6px;font-size:.8rem;opacity:.6">📅 ${item.getFormattedDate()}</p>
      </div>
      <div class="item-actions">
        <button class="btn btn-warning btn-small btn-toggle" data-id="${item.id}">
          ${item.isActive ? '⏸️ Desactivar' : '▶️ Activar'}
        </button>
        <button class="btn btn-danger btn-small btn-delete" data-id="${item.id}">
          🗑️ Eliminar
        </button>
      </div>
    </div>
  `;
};

/**
 * Renderiza la lista completa de items en el DOM.
 * @param {MeditationItem[]} items - Lista filtrada a mostrar
 */
const renderItems = (items = []) => {
  const emptyEl = document.getElementById('empty-state');
  if (items.length === 0) {
    itemList.innerHTML = '';
    emptyEl.style.display = 'block';
  } else {
    emptyEl.style.display = 'none';
    itemList.innerHTML = items.map(renderItem).join('');
  }
};

/**
 * Renderiza la lista de usuarios.
 */
const renderUsers = () => {
  const users = system.getAllUsers();
  if (users.length === 0) {
    userList.innerHTML = '<div class="empty-state"><p>👤 Sin usuarios registrados</p></div>';
    return;
  }
  userList.innerHTML = users.map(u => {
    const isInst   = u instanceof Instructor;
    const roleCSS  = isInst ? 'premium' : 'standard';
    const roleLabel= isInst ? '🎓 Instructor' : '🧘 Practicante';
    const extra    = isInst
      ? `<p style="font-size:.85rem;color:var(--text-secondary)">🏅 ${u.specialty}</p>`
      : `<p style="font-size:.85rem;color:var(--text-secondary)">✅ ${u.sessionsCount} sesiones completadas</p>`;

    return `
      <div class="member-card">
        <div class="member-avatar">${u.getInitials()}</div>
        <div class="member-name">${u.name}</div>
        <div class="member-email">${u.email}</div>
        ${extra}
        <span class="membership-badge ${roleCSS}">${roleLabel}</span>
      </div>
    `;
  }).join('');
};

/**
 * Renderiza el historial de prácticas.
 */
const renderTransactions = () => {
  const txs = system.getAllTransactions();
  if (txs.length === 0) {
    txList.innerHTML = '<div class="empty-state"><p>📋 Sin prácticas registradas</p></div>';
    return;
  }
  txList.innerHTML = `<div class="loans-container"><div class="loans-section">
    <h3>📋 Historial de Prácticas</h3>
    <div class="loans-list">
      ${txs.map(tx => `
        <div class="loan-card">
          <div class="loan-header">
            <span class="loan-item-title">🌿 ${tx.session}</span>
            <span class="loan-status ${tx.status === 'completed' ? 'returned' : 'active'}">
              ${tx.status === 'completed' ? '✅ Completada' : '⏳ Pendiente'}
            </span>
          </div>
          <div class="loan-info">
            <p>👤 ${tx.user}</p>
            <p>⏱️ ${tx.duration} min &nbsp;·&nbsp; 📅 ${new Date(tx.date).toLocaleDateString('es-ES')}</p>
          </div>
        </div>
      `).join('')}
    </div>
  </div></div>`;
};

/**
 * Renderiza las estadísticas del sistema.
 * @param {Object} stats - Resultado de system.getStats()
 */
const renderStats = stats => {
  // Actualiza los contadores existentes en el HTML
  document.getElementById('stat-total').textContent    = stats.total;
  document.getElementById('stat-active').textContent   = stats.active;
  document.getElementById('stat-inactive').textContent = stats.inactive;
  document.getElementById('stat-users').textContent    = stats.users;

  // Renderiza distribución por tipo con Object.entries + map
  statsDetails.innerHTML = `
    <div class="stats-breakdown">
      <h3>📈 Distribución por tipo</h3>
      <div class="breakdown-grid">
        ${Object.keys(stats.byType).length === 0
          ? '<p style="color:var(--text-muted)">Sin datos aún</p>'
          : Object.entries(stats.byType).map(([type, count]) => `
              <div class="breakdown-item">
                <span class="breakdown-type">${ZenFlowSystem.getTypeLabel(type)}</span>
                <span class="breakdown-count">${count}</span>
              </div>
            `).join('')
        }
      </div>
    </div>
  `;
};

/** Refresca toda la UI */
const refreshAll = () => {
  renderItems(system.applyFilters(
    filterType.value,
    filterStatus.value,
    searchInput.value
  ));
  renderUsers();
  renderTransactions();
  renderStats(system.getStats());
};


// ============================================
// TODO 9: EVENT HANDLERS
// ============================================

/**
 * Maneja el envío del formulario de sesión.
 * Crea la instancia de la subclase correcta según el tipo seleccionado.
 */
const handleFormSubmit = e => {
  e.preventDefault();

  const type     = document.getElementById('item-type').value;
  const name     = document.getElementById('item-name').value.trim();
  const location = document.getElementById('item-location').value.trim() || 'Sin instructor';
  const duration = document.getElementById('item-duration')?.value || 10;
  const level    = document.getElementById('item-level')?.value || 'beginner';

  if (!type || !name) {
    showToast('⚠️ Tipo y nombre son obligatorios', 'warning');
    return;
  }

  // Instancia la clase correcta según el tipo — switch con herencia real
  let item;
  switch (type) {
    case 'BreathingSession':
      item = new BreathingSession(name, location, duration, level);     break;
    case 'MindfulnessSession':
      item = new MindfulnessSession(name, location, duration, level);   break;
    case 'SleepSession':
      item = new SleepSession(name, location, duration, level);         break;
    case 'MovementSession':
      item = new MovementSession(name, location, duration, level);      break;
    case 'VisualizationSession':
      item = new VisualizationSession(name, location, duration, level); break;
    default:
      showToast('❌ Tipo no reconocido', 'error'); return;
  }

  const result = system.addItem(item);
  if (result.success) {
    showToast(`✅ ${result.message}`, 'success');
    closeModal(itemModal);
    itemForm.reset();
    refreshAll();
  } else {
    showToast(`❌ ${result.message}`, 'error');
  }
};

/**
 * Maneja el envío del formulario de usuario.
 */
const handleUserFormSubmit = e => {
  e.preventDefault();

  const role      = document.getElementById('user-role').value;
  const name      = document.getElementById('user-name').value.trim();
  const email     = document.getElementById('user-email').value.trim();
  const specialty = document.getElementById('user-specialty')?.value?.trim() ?? '';

  if (!role || !name || !email) {
    showToast('⚠️ Rol, nombre y email son obligatorios', 'warning');
    return;
  }

  let user;
  try {
    user = role === 'Instructor'
      ? new Instructor(name, email, specialty || 'Meditación general')
      : new Practitioner(name, email);
  } catch (err) {
    showToast(`❌ ${err.message}`, 'error');
    return;
  }

  const result = system.addUser(user);
  if (result.success) {
    showToast(`✅ ${result.message}`, 'success');
    closeModal(userModal);
    userForm.reset();
    refreshAll();
  } else {
    showToast(`❌ ${result.message}`, 'error');
  }
};

/**
 * Maneja acciones sobre items (toggle activo/inactivo y eliminar).
 * Implementado con event delegation sobre #item-list.
 */
const handleItemAction = e => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains('btn-toggle')) {
    const item = system.findItem(id);
    if (!item) return;
    const result = item.isActive ? item.deactivate() : item.activate();
    showToast(result.message, result.success ? 'info' : 'warning');
    refreshAll();
  }

  if (e.target.classList.contains('btn-delete')) {
    const item = system.findItem(id);
    if (!item || !confirm(`¿Eliminar la sesión "${item.name}"?`)) return;
    const result = system.removeItem(id);
    showToast(result.message, result.success ? 'success' : 'error');
    refreshAll();
  }
};

/**
 * Maneja cambios en los filtros de tipo, estado y búsqueda.
 */
const handleFilterChange = () => {
  renderItems(system.applyFilters(
    filterType.value,
    filterStatus.value,
    searchInput.value
  ));
};


// ============================================
// HELPERS: modales y notificaciones toast
// ============================================

/** Abre un modal */
const openModal  = modal => modal.classList.add('active');

/** Cierra un modal */
const closeModal = modal => modal.classList.remove('active');

/**
 * Muestra una notificación toast temporal.
 * @param {string} msg  - Mensaje a mostrar
 * @param {string} type - success | error | warning | info
 */
const showToast = (msg, type = 'success') => {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id        = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
};


// ============================================
// TODO 10: EVENT LISTENERS
// ============================================

// Formularios
itemForm.addEventListener('submit', handleFormSubmit);
userForm.addEventListener('submit', handleUserFormSubmit);

// Botones abrir modales
addItemBtn.addEventListener('click', () => { itemForm.reset(); openModal(itemModal); });
addUserBtn.addEventListener('click', () => { userForm.reset(); openModal(userModal); });

// Botones cerrar modales
document.getElementById('close-modal').addEventListener('click',      () => closeModal(itemModal));
document.getElementById('cancel-btn').addEventListener('click',       () => closeModal(itemModal));
document.getElementById('close-user-modal').addEventListener('click', () => closeModal(userModal));
document.getElementById('cancel-user-btn').addEventListener('click',  () => closeModal(userModal));

// Cerrar modales al hacer clic fuera del contenido
[itemModal, userModal].forEach(m =>
  m.addEventListener('click', e => { if (e.target === m) closeModal(m); })
);

// Filtros
filterType.addEventListener('change', handleFilterChange);
filterStatus.addEventListener('change', handleFilterChange);
searchInput.addEventListener('input', handleFilterChange);

// Delegación de eventos en la lista de items
itemList.addEventListener('click', handleItemAction);

// Mostrar/ocultar campo especialidad según rol seleccionado
document.getElementById('user-role').addEventListener('change', e => {
  const specialtyGroup = document.getElementById('specialty-group');
  if (specialtyGroup) {
    specialtyGroup.style.display = e.target.value === 'Instructor' ? 'block' : 'none';
  }
});

// Navegación por pestañas
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
    if (btn.dataset.tab === 'stats') renderStats(system.getStats());
  });
});


// ============================================
// TODO 11: INICIALIZACIÓN
// ============================================

/**
 * Inicializa la aplicación al cargar el DOM.
 * Renderiza el estado inicial del sistema.
 */
const init = () => {
  refreshAll();
  console.log(`✅ ${ZenFlowSystem.SYSTEM_NAME} v${ZenFlowSystem.VERSION} listo`);
  console.log(`📊 ${system.getAllItems().length} sesiones | ${system.getAllUsers().length} usuarios`);
};

// Espera al DOM antes de ejecutar
document.addEventListener('DOMContentLoaded', init);
