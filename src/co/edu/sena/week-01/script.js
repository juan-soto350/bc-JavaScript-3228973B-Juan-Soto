/* =====================================================
       DATOS DEL DOMINIO — ZenFlow
    ===================================================== */
    const entityData = {
      name:        'ZenFlow',
      identifier:  'ZEN-001',
      subtitle:    'App de Meditación y Mindfulness',
      location:    'Bogotá, Colombia',
      description: 'Plataforma digital de meditación y mindfulness que conecta practicantes con sesiones guiadas de instructores certificados. Accesible desde cualquier dispositivo, democratizando el acceso al bienestar mental.',
      contact: {
        email:   'hola@zenflow.app',
        phone:   '+57 300 123 4567',
        website: 'www.zenflow.app',
      },
      sessions: [
        { name: 'Respiración 4-7-8',         level: 95, category: 'Respiración'   },
        { name: 'Atención Plena',            level: 88, category: 'Mindfulness'   },
        { name: 'Body Scan para el Sueño',   level: 82, category: 'Sueño'         },
        { name: 'Visualización Guiada',      level: 76, category: 'Visualización' },
        { name: 'Mindfulness en Movimiento', level: 70, category: 'Movimiento'    },
        { name: 'Meditación de Gratitud',    level: 65, category: 'Mindfulness'   },
      ],
      links: [
        { label: 'Instagram', url: '#', icon: '📸' },
        { label: 'YouTube',   url: '#', icon: '▶️'  },
        { label: 'Spotify',   url: '#', icon: '🎵' },
        { label: 'TikTok',    url: '#', icon: '🎬' },
      ],
      stats: {
        users:       1240,
        sessions:    6,
        rating:      4.8,
        avgDuration: 18,
      },
    };

    /* =====================================================
       REFERENCIAS AL DOM
    ===================================================== */
    const btnDark      = document.getElementById('btnDark');
    const btnBW        = document.getElementById('btnBW');
    const btnCopy      = document.getElementById('btnCopy');
    const btnToggle    = document.getElementById('btnToggle');
    const sessionsList = document.getElementById('sessionsList');
    const socialRow    = document.getElementById('socialRow');
    const statsRow     = document.getElementById('statsRow');
    const toast        = document.getElementById('toast');
    const htmlEl       = document.documentElement;

    /* =====================================================
       RENDERIZAR SESIONES
    ===================================================== */
    let showAll = false;

    const renderSessions = (all = false) => {
      const visible = all ? entityData.sessions : entityData.sessions.slice(0, 4);
      sessionsList.innerHTML = visible.map(({ name, level, category }) => `
        <div class="session-card">
          <div class="s-name">${name}</div>
          <div class="s-row">
            <div class="bar-track">
              <div class="bar-fill" style="width:${level}%"></div>
            </div>
            <span>${level}%</span>
          </div>
          <div class="s-tag">🏷️ ${category}</div>
        </div>
      `).join('');
    };

    /* =====================================================
       RENDERIZAR REDES SOCIALES
    ===================================================== */
    const renderLinks = () => {
      socialRow.innerHTML = entityData.links.map(({ label, url, icon }) => `
        <a href="${url}" class="social-pill" target="_blank" rel="noopener">
          <span>${icon}</span><span>${label}</span>
        </a>
      `).join('');
    };

    /* =====================================================
       RENDERIZAR ESTADÍSTICAS
    ===================================================== */
    const renderStats = () => {
      const { stats, sessions } = entityData;

      // Promedio con reduce
      const avgLevel = Math.round(
        sessions.reduce((acc, s) => acc + s.level, 0) / sessions.length
      );

      const items = [
        { val: stats.users.toLocaleString('es-CO'), lbl: 'Usuarios'       },
        { val: stats.sessions,                      lbl: 'Sesiones'       },
        { val: `⭐ ${stats.rating}`,                lbl: 'Rating'         },
        { val: `${stats.avgDuration} min`,          lbl: 'Duración Prom.' },
        { val: `${avgLevel}%`,                      lbl: 'Nivel Prom.'    },
      ];

      statsRow.innerHTML = items.map(({ val, lbl }) => `
        <div class="stat-box">
          <span class="stat-val">${val}</span>
          <span class="stat-lbl">${lbl}</span>
        </div>
      `).join('');
    };

    /* =====================================================
       GESTIÓN DE TEMAS
    ===================================================== */
    const STORAGE_KEY = 'zenflow-theme';

    const applyTheme = (theme) => {
      htmlEl.dataset.theme = theme;
      localStorage.setItem(STORAGE_KEY, theme);
      const isDark = theme === 'dark' || theme === 'bw-dark';
      const isBW   = theme === 'bw'   || theme === 'bw-dark';
      btnDark.textContent = isDark ? '☀️' : '🌙';
      btnBW.textContent   = isBW   ? '🎨' : '◑';
    };

    // Luna/Sol → ciclo light ↔ dark
    const toggleDark = () => {
      const cur = htmlEl.dataset.theme;
      if (cur === 'bw')      { applyTheme('light'); return; }
      if (cur === 'bw-dark') { applyTheme('dark');  return; }
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    };

    // ◑ → color ↔ B&W (conserva claro/oscuro)
    const toggleBW = () => {
      const cur = htmlEl.dataset.theme;
      if (cur === 'bw')      { applyTheme('light'); showToast('🎨 Color restaurado'); return; }
      if (cur === 'bw-dark') { applyTheme('dark');  showToast('🎨 Color restaurado'); return; }
      applyTheme(cur === 'dark' ? 'bw-dark' : 'bw');
      showToast('⬛ Modo blanco y negro activado');
    };

    const loadTheme = () => {
      applyTheme(localStorage.getItem(STORAGE_KEY) ?? 'light');
    };

    /* =====================================================
       COPIAR INFORMACIÓN
    ===================================================== */
    const copyInfo = () => {
      const { name, identifier, subtitle, location, contact } = entityData;
      const text = `${name} (${identifier})\n${subtitle} | Salud y Bienestar\n📍 ${location}\n📧 ${contact.email}\n📱 ${contact.phone}\n🌐 ${contact.website}`;
      navigator.clipboard.writeText(text)
        .then(()  => showToast('📋 ¡Información copiada!'))
        .catch(()  => showToast('❌ No se pudo copiar'));
    };

    /* =====================================================
       TOGGLE VER MÁS / MENOS
    ===================================================== */
    const handleToggle = () => {
      showAll = !showAll;
      renderSessions(showAll);
      btnToggle.textContent = showAll ? 'Ver menos ↑' : 'Ver más sesiones ↓';
    };

    /* =====================================================
       TOAST
    ===================================================== */
    let toastTimer = null;
    const showToast = (msg) => {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
    };

    /* =====================================================
       EVENT LISTENERS
    ===================================================== */
    btnDark.addEventListener('click', toggleDark);
    btnBW.addEventListener('click', toggleBW);
    btnCopy.addEventListener('click', copyInfo);
    btnToggle.addEventListener('click', handleToggle);

    /* =====================================================
       INIT
    ===================================================== */
    const init = () => {
      loadTheme();
      renderSessions();
      renderLinks();
      renderStats();
      console.log('✅ ZenFlow inicializado correctamente');
    };

    init();