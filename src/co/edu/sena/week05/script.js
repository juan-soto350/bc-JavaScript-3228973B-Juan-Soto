/**
 * Dashboard ZenFlow — Week 05
 * Arrays avanzados ES2023: flatMap, toSorted, toReversed,
 * with(), findLast, findLastIndex, Array.from, reduce, chaining
 */

import { sessionData } from './data.js';

// ── Formato de minutos ──────────────────────────────────────
const fmtDuration = m => m < 60 ? `${m}m` : `${Math.floor(m/60)}h ${m%60}m`;

// ── Etiquetas de categoría ──────────────────────────────────
const CAT_LABEL = {
  breathing: '🌬️ Respiración', mindfulness: '🧠 Mindfulness',
  sleep: '🌙 Sueño', movement: '🤸 Movimiento', visualization: '🌈 Visualización',
};

// ============================================
// FUNCIÓN 1: Aplanar todas las sesiones (flatMap)
// ============================================
// Extrae cada sesión de cada registro añadiendo contexto del padre

const getAllSessions = records =>
  records.flatMap(({ id, date, instructor, studio, status }) =>
    // flatMap: por cada registro, expande su array sessions con contexto
    // sessions no está disponible aquí — necesitamos el record completo
    []
  );

// Versión correcta con acceso al record completo
const getAllSessionsFlat = records =>
  records.flatMap(record =>
    record.sessions.map(session => ({
      ...session,
      recordId:   record.id,
      date:       record.date,
      instructor: record.instructor,
      studio:     record.studio,
      status:     record.status,
    }))
  );

// ============================================
// FUNCIÓN 2: Total de asistentes por registro (map + reduce)
// ============================================

const getRecordTotals = records =>
  records.map(({ id, date, instructor, studio, status, sessions }) => ({
    id, date, instructor, studio, status,
    // reduce: suma attendees de cada sesión del registro
    totalAttendees: sessions.reduce((acc, { attendees }) => acc + attendees, 0),
    totalMinutes:   sessions.reduce((acc, { duration })  => acc + duration,  0),
    sessionCount:   sessions.length,
  }));

// ============================================
// FUNCIÓN 3: Top N instructores (chaining + toSorted)
// ============================================
// Solo registros completados, agrupa por instructor, ordena inmutablemente

const getTopInstructors = (records, n = 5) =>
  records
    .filter(r => r.status === 'completed')
    .reduce((acc, { instructor, sessions }) => {
      // Destructuring del acumulador con default
      const { total = 0, count = 0, attendees = 0 } = acc[instructor] ?? {};
      acc[instructor] = {
        total:     total + sessions.reduce((s, { duration }) => s + duration, 0),
        count:     count + sessions.length,
        attendees: attendees + sessions.reduce((s, { attendees: a }) => s + a, 0),
      };
      return acc;
    }, {})
    |> (grouped => Object.entries(grouped)
      .map(([instructor, data]) => ({ instructor, ...data }))
      // toSorted: ordena sin mutar el array original
      .toSorted((a, b) => b.attendees - a.attendees)
      .slice(0, n)
    );

// Versión sin pipeline operator (máxima compatibilidad)
const getTopInstructorsSafe = (records, n = 5) => {
  const grouped = records
    .filter(r => r.status === 'completed')
    .reduce((acc, { instructor, sessions }) => {
      const { total = 0, count = 0, attendees = 0 } = acc[instructor] ?? {};
      acc[instructor] = {
        total:     total + sessions.reduce((s, { duration }) => s + duration, 0),
        count:     count + sessions.length,
        attendees: attendees + sessions.reduce((s, { attendees: a }) => s + a, 0),
      };
      return acc;
    }, {});
  return Object.entries(grouped)
    .map(([instructor, data]) => ({ instructor, ...data }))
    .toSorted((a, b) => b.attendees - a.attendees)   // ES2023: inmutable
    .slice(0, n);
};

// ============================================
// FUNCIÓN 4: Asistentes por sala (reduce groupBy)
// ============================================

const getAttendeesByStudio = records =>
  records
    .filter(r => r.status === 'completed')
    .reduce((acc, { studio, sessions }) => {
      const total = sessions.reduce((s, { attendees }) => s + attendees, 0);
      acc[studio] = (acc[studio] ?? 0) + total;
      return acc;
    }, {});

// ============================================
// FUNCIÓN 5: Asistentes por categoría (flatMap + reduce)
// ============================================

const getAttendeesByCategory = records =>
  records
    .filter(r => r.status === 'completed')
    .flatMap(r => r.sessions)                         // aplana todas las sesiones
    .reduce((acc, { category, attendees }) => {
      acc[category] = (acc[category] ?? 0) + attendees;
      return acc;
    }, {});

// ============================================
// FUNCIÓN 6: Ranking de sesiones (flatMap + reduce + toSorted)
// ============================================

const getTopSessions = (records, limit = 10) => {
  const grouped = records
    .filter(r => r.status === 'completed')
    .flatMap(r => r.sessions)
    .reduce((acc, { name, category, duration, attendees }) => {
      const prev = acc[name] ?? { name, category, totalAttendees: 0, totalDuration: 0, times: 0 };
      acc[name] = {
        ...prev,
        totalAttendees: prev.totalAttendees + attendees,
        totalDuration:  prev.totalDuration  + duration,
        times:          prev.times + 1,
      };
      return acc;
    }, {});
  return Object.values(grouped)
    .toSorted((a, b) => b.totalAttendees - a.totalAttendees)  // ES2023
    .slice(0, limit);
};

// ============================================
// FUNCIÓN 7: Filtrar por rango de fechas
// ============================================

const filterByDate = (records, startDate, endDate) => {
  const [start, end] = [new Date(startDate), new Date(endDate)];
  return records.filter(({ date }) => {
    const d = new Date(date);
    return d >= start && d <= end;
  });
};

// ============================================
// FUNCIÓN 8: Estadísticas generales (reduce)
// ============================================

const getGeneralStats = records => {
  const completed = records.filter(r => r.status === 'completed');
  const totals    = getRecordTotals(completed);

  // reduce en un solo paso para sacar min, max, suma
  const { sum, max, min, items } = totals.reduce((acc, { totalAttendees, sessionCount }) => ({
    sum:   acc.sum   + totalAttendees,
    max:   Math.max(acc.max, totalAttendees),
    min:   Math.min(acc.min, totalAttendees),
    items: acc.items + sessionCount,
  }), { sum: 0, max: 0, min: Infinity, items: 0 });

  return {
    totalAttendees: sum,
    recordCount:    completed.length,
    avgPerRecord:   completed.length ? Math.round(sum / completed.length) : 0,
    maxAttendees:   max,
    minAttendees:   min === Infinity ? 0 : min,
    totalSessions:  items,
  };
};

// ============================================
// FUNCIÓN 9: Tendencia mensual (groupBy mes)
// ============================================

const getMonthlyTrend = records =>
  Object.entries(
    records
      .filter(r => r.status === 'completed')
      .reduce((acc, { date, sessions }) => {
        // Extrae YYYY-MM de la fecha
        const month = date.slice(0, 7);
        const { total = 0, count = 0 } = acc[month] ?? {};
        acc[month] = {
          total: total + sessions.reduce((s, { attendees }) => s + attendees, 0),
          count: count + 1,
        };
        return acc;
      }, {})
  )
  .map(([month, { total, count }]) => ({ month, total, count }))
  .toSorted((a, b) => a.month.localeCompare(b.month));  // ES2023

// ============================================
// FUNCIÓN 10: findLast / findLastIndex (ES2023)
// ============================================

// Última sesión completada de una categoría dada
const findLastCompleted = (records, category) =>
  getAllSessionsFlat(records)
    .filter(s => s.status === 'completed')
    .findLast(s => s.category === category);   // ES2023

// Índice del último registro con más de N asistentes totales
const findLastBigRecord = (records, minAttendees = 50) =>
  getRecordTotals(records)
    .findLastIndex(r => r.totalAttendees >= minAttendees);  // ES2023

// ============================================
// FUNCIÓN 11: with() — modificar sin mutar (ES2023)
// ============================================

// Marca el primer registro cancelado como 'reviewed' sin mutar el array
const markFirstCancelledReviewed = records => {
  const idx = records.findIndex(r => r.status === 'cancelled');
  if (idx === -1) return records;
  // with(): devuelve nuevo array con el elemento en idx reemplazado
  return records.with(idx, { ...records[idx], status: 'reviewed' });
};

// ============================================
// FUNCIÓN 12: Array.from — rangos y únicos
// ============================================

// Genera array de los últimos N meses como etiquetas
const getMonthLabels = (n = 6) =>
  Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (n - 1 - i));
    return d.toISOString().slice(0, 7);
  });

// Obtiene categorías únicas presentes en los datos
const getUniqueCategories = records =>
  Array.from(new Set(records.flatMap(r => r.sessions.map(s => s.category))));

// ============================================
// FUNCIÓN 13: toReversed — cronología inversa (ES2023)
// ============================================

const getRecentRecords = (records, n = 5) =>
  records
    .toSorted((a, b) => a.date.localeCompare(b.date))  // más antiguo → más reciente
    .toReversed()                                        // ES2023: invierte sin mutar
    .slice(0, n);

// ============================================
// REPORTE COMPLETO
// ============================================

const generateReport = records => ({
  generatedAt:          new Date().toISOString(),
  stats:                getGeneralStats(records),
  topInstructors:       getTopInstructorsSafe(records, 5),
  attendeesByStudio:    getAttendeesByStudio(records),
  attendeesByCategory:  getAttendeesByCategory(records),
  topSessions:          getTopSessions(records, 5),
  monthlyTrend:         getMonthlyTrend(records),
});

// ============================================
// RENDERIZADO
// ============================================

const fmtNum = n => new Intl.NumberFormat('es-CO').format(n);

const renderStats = ({ totalAttendees, recordCount, avgPerRecord, totalSessions }) => {
  document.getElementById('total-sales').textContent  = fmtNum(totalAttendees);
  document.getElementById('total-orders').textContent = recordCount;
  document.getElementById('avg-order').textContent    = fmtNum(avgPerRecord);
  document.getElementById('total-items').textContent  = totalSessions;
};

const renderTopCustomers = instructors => {
  const el = document.getElementById('top-customers');
  if (!instructors.length) { el.innerHTML = '<p class="loading">Sin datos</p>'; return; }
  el.innerHTML = instructors.map(({ instructor, attendees, count }, i) => `
    <div class="list-item">
      <span class="rank">${i + 1}</span>
      <span class="name">${instructor} (${count} sesiones)</span>
      <span class="value">${fmtNum(attendees)} asist.</span>
    </div>
  `).join('');
};

const renderSalesByRegion = studioData => {
  const el      = document.getElementById('sales-by-region');
  const entries = Object.entries(studioData);
  if (!entries.length) { el.innerHTML = '<p class="loading">Sin datos</p>'; return; }
  const max = Math.max(...entries.map(([, v]) => v));
  el.innerHTML = entries
    .toSorted((a, b) => b[1] - a[1])
    .map(([studio, total]) => `
      <div class="list-item">
        <span class="name">${studio}</span>
        <span class="value">${fmtNum(total)} asist.</span>
      </div>
      <div class="progress-bar"><div class="fill" style="width:${(total/max)*100}%"></div></div>
    `).join('');
};

const renderSalesByCategory = catData => {
  const el      = document.getElementById('sales-by-category');
  const entries = Object.entries(catData);
  if (!entries.length) { el.innerHTML = '<p class="loading">Sin datos</p>'; return; }
  const max = Math.max(...entries.map(([, v]) => v));
  el.innerHTML = entries
    .toSorted((a, b) => b[1] - a[1])
    .map(([cat, total]) => `
      <div class="list-item">
        <span class="name">${CAT_LABEL[cat] ?? cat}</span>
        <span class="value">${fmtNum(total)} asist.</span>
      </div>
      <div class="progress-bar"><div class="fill" style="width:${(total/max)*100}%"></div></div>
    `).join('');
};

const renderTopProducts = sessions => {
  const el = document.getElementById('top-products');
  if (!sessions.length) { el.innerHTML = '<p class="loading">Sin datos</p>'; return; }
  el.innerHTML = sessions.map(({ name, totalAttendees, totalDuration, times }, i) => `
    <div class="list-item">
      <span class="rank">${i + 1}</span>
      <span class="name">${name} (${times}× · ${fmtDuration(totalDuration)})</span>
      <span class="value">${fmtNum(totalAttendees)}</span>
    </div>
  `).join('');
};

const renderMonthlyTrend = trend => {
  const el = document.getElementById('monthly-trend');
  if (!trend.length) { el.innerHTML = '<p class="loading">Sin datos</p>'; return; }
  const max = Math.max(...trend.map(t => t.total));
  el.innerHTML = trend.map(({ month, total }) => `
    <div class="trend-bar" style="height:${Math.max((total/max)*100, 8)}%">
      <span class="amount">${fmtNum(total)}</span>
      <span class="label">${month.slice(5)}</span>
    </div>
  `).join('');
};

const renderRecentOrders = records => {
  const el     = document.getElementById('recent-orders');
  const recent = getRecentRecords(records, 5);
  el.innerHTML = `
    <table class="data-table">
      <thead>
        <tr><th>ID</th><th>Fecha</th><th>Instructor</th><th>Sala</th><th>Asistentes</th><th>Estado</th></tr>
      </thead>
      <tbody>
        ${getRecordTotals(recent).map(r => `
          <tr>
            <td>${r.id}</td>
            <td>${r.date}</td>
            <td>${r.instructor}</td>
            <td>${r.studio}</td>
            <td>${fmtNum(r.totalAttendees)}</td>
            <td><span class="status ${r.status}">${r.status}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
};

// ============================================
// INIT
// ============================================

const initDashboard = () => {
  console.log('🧘 ZenFlow Dashboard iniciando...');

  // Demuestra with() y findLast en consola
  const reviewed = markFirstCancelledReviewed(sessionData);
  console.log('with() — cancelado marcado:', reviewed.find(r => r.status === 'reviewed')?.id);

  const lastSleep = findLastCompleted(sessionData, 'sleep');
  console.log('findLast() — última sesión de sueño:', lastSleep?.name);

  const lastBigIdx = findLastBigRecord(sessionData, 40);
  console.log('findLastIndex() — último registro con 40+ asistentes:', sessionData[lastBigIdx]?.id);

  console.log('Array.from() — últimos 4 meses:', getMonthLabels(4));
  console.log('Categorías únicas:', getUniqueCategories(sessionData));

  const report = generateReport(sessionData);
  console.log('📊 Reporte:', report);

  renderStats(report.stats);
  renderTopCustomers(report.topInstructors);
  renderSalesByRegion(report.attendeesByStudio);
  renderSalesByCategory(report.attendeesByCategory);
  renderTopProducts(report.topSessions);
  renderMonthlyTrend(report.monthlyTrend);
  renderRecentOrders(sessionData);

  console.log('✅ Dashboard listo');
};

document.addEventListener('DOMContentLoaded', initDashboard);
