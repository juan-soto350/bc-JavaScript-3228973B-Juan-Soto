// Datos de sesiones ZenFlow — mínimo 10 registros con items anidados

export const sessionData = [
  {
    id: 'ZEN001', date: '2024-01-08', instructor: 'Ana López', studio: 'Sala Norte',
    sessions: [
      { name: 'Respiración 4-7-8',    category: 'breathing',     duration: 12, attendees: 18 },
      { name: 'Pranayama Básico',      category: 'breathing',     duration: 15, attendees: 14 },
    ], status: 'completed',
  },
  {
    id: 'ZEN002', date: '2024-01-15', instructor: 'Carlos Ruiz', studio: 'Sala Sur',
    sessions: [
      { name: 'Atención Plena Diaria', category: 'mindfulness',   duration: 20, attendees: 22 },
      { name: 'Escaneo Corporal',      category: 'mindfulness',   duration: 25, attendees: 19 },
    ], status: 'completed',
  },
  {
    id: 'ZEN003', date: '2024-01-22', instructor: 'María García', studio: 'Sala Este',
    sessions: [
      { name: 'Body Scan para Dormir', category: 'sleep',         duration: 30, attendees: 15 },
      { name: 'Relajación Profunda',   category: 'sleep',         duration: 35, attendees: 12 },
    ], status: 'completed',
  },
  {
    id: 'ZEN004', date: '2024-02-05', instructor: 'Luisa Torres', studio: 'Sala Oeste',
    sessions: [
      { name: 'Yoga Restaurativo',     category: 'movement',      duration: 45, attendees: 20 },
      { name: 'Tai Chi Suave',         category: 'movement',      duration: 40, attendees: 16 },
    ], status: 'completed',
  },
  {
    id: 'ZEN005', date: '2024-02-12', instructor: 'Pedro Niño', studio: 'Sala Norte',
    sessions: [
      { name: 'Viaje al Bosque',       category: 'visualization', duration: 25, attendees: 17 },
      { name: 'Luz Interior',          category: 'visualization', duration: 20, attendees: 21 },
    ], status: 'completed',
  },
  {
    id: 'ZEN006', date: '2024-02-20', instructor: 'Ana López', studio: 'Sala Sur',
    sessions: [
      { name: 'Wim Hof Básico',        category: 'breathing',     duration: 18, attendees: 13 },
      { name: 'Coherencia Cardíaca',   category: 'breathing',     duration: 10, attendees: 24 },
      { name: 'Mindfulness en 5 min',  category: 'mindfulness',   duration:  5, attendees: 30 },
    ], status: 'completed',
  },
  {
    id: 'ZEN007', date: '2024-03-04', instructor: 'Carlos Ruiz', studio: 'Sala Este',
    sessions: [
      { name: 'Qigong Matutino',       category: 'movement',      duration: 35, attendees:  9 },
      { name: 'Stretching Consciente', category: 'movement',      duration: 30, attendees: 11 },
    ], status: 'pending',
  },
  {
    id: 'ZEN008', date: '2024-03-11', instructor: 'María García', studio: 'Sala Norte',
    sessions: [
      { name: 'Meditación de Gratitud',category: 'mindfulness',   duration: 15, attendees: 26 },
      { name: 'Chakra Visualization',  category: 'visualization', duration: 30, attendees: 18 },
    ], status: 'completed',
  },
  {
    id: 'ZEN009', date: '2024-03-18', instructor: 'Luisa Torres', studio: 'Sala Sur',
    sessions: [
      { name: 'Yoga Nidra',            category: 'sleep',         duration: 45, attendees: 14 },
      { name: 'Sonidos Binaurales',     category: 'sleep',         duration: 40, attendees: 10 },
      { name: 'Respiración Box',       category: 'breathing',     duration: 12, attendees: 22 },
    ], status: 'completed',
  },
  {
    id: 'ZEN010', date: '2024-04-02', instructor: 'Pedro Niño', studio: 'Sala Oeste',
    sessions: [
      { name: 'Viaje Astral Guiado',   category: 'visualization', duration: 35, attendees:  8 },
      { name: 'Sanación Interior',     category: 'visualization', duration: 28, attendees: 16 },
    ], status: 'cancelled',
  },
  {
    id: 'ZEN011', date: '2024-04-09', instructor: 'Ana López', studio: 'Sala Norte',
    sessions: [
      { name: 'Pranayama Avanzado',    category: 'breathing',     duration: 20, attendees: 19 },
      { name: 'Meditación Zen',        category: 'mindfulness',   duration: 30, attendees: 23 },
    ], status: 'completed',
  },
  {
    id: 'ZEN012', date: '2024-04-16', instructor: 'Carlos Ruiz', studio: 'Sala Este',
    sessions: [
      { name: 'Danza Consciente',      category: 'movement',      duration: 50, attendees: 12 },
      { name: 'Body Scan Express',     category: 'sleep',         duration: 20, attendees: 17 },
    ], status: 'completed',
  },
];
