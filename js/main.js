// ── TRADUCCIONES ──
const t = {
  es: {
    'planeta.arte':        'Arte',
    'planeta.videojuegos': 'Videojuegos',
    'planeta.escritos':    'Escritos',
    'planeta.resenas':     'Reseñas',
    'planeta.contacto':    'Contacto',
    'btn.volver':          'Volver al sistema',
    'tag.narrativa':       'Narrativa',
    'tag.personajes':      'Diseño de personajes',
    'contacto.email':      'Email',
    'panel.contacto':      'Redes y contacto',
    'copy.copiado':        '¡Copiado!',
    'bio.p1': 'Desarrollador de videojuegos con foco en arte y narrativa. Me muevo entre el diseño de personajes, la construcción de mundos, el guion y la narrativa interactiva — integrando todo con la implementación técnica de interfaces, sistemas de diálogo y mecánicas de juego.',
    'bio.p2': 'Trabajo tanto en entornos 2D (pixel art) como 3D, y participé en proyectos completos desde la concepción creativa hasta la implementación final en Unity, Unreal Engine y Ren\'Py. Estudiante de Diseño e Ingeniería en Videojuegos en UADE (graduación 2026).',
    'card.onna.rol':   'UI/UX · Narrativa',
    'card.onna.desc':  'Roguelike isométrico de acción donde la salud es tiempo. Derrota enemigos para absorber energía vital y sobrevivir runs de minutos intensos.',
    'card.alice.rol':  'Arte · Narrativa',
    'card.alice.desc': 'Novela visual thriller donde interpretás a un psicólogo policial investigando múltiples asesinatos. ¿Alice es culpable o también una víctima?',
    'card.sands.rol':  'Arte · Narrativa',
    'card.sands.desc': 'Horror de supervivencia que mezcla el Antiguo Egipto con el Viejo Oeste. Un grupo de mercenarios explora templos mientras enfrenta criaturas sobrenaturales.',
    'card.crimson.rol':  'Arte · UI/UX · Level Design',
    'card.crimson.desc': 'RPG táctico de survival horror a bordo de un petrolero en el Atlántico Norte. Un equipo de operaciones especiales aborda el barco silenciado, con munición limitada y sin extracción.',
    'panel.arte':        'Ilustraciones, diseños y trabajos visuales',
    'panel.videojuegos': 'Proyectos y juegos en los que participé',
    'panel.escritos':    'Fragmentos de mi novela y mis cuentos',
    'panel.cv':          'Descargar CV',
    'planeta.cv':        'CV',
    'lightbox.ver':      'Ver en itch.io →',
    'arte.crimson.desc':  'Simulación de una PDA para un juego de survival horror en desarrollo. Recrea la estética de las viejas pantallas CRT, con efecto retro.',
    'arte.onnaui.desc':   'Interfaces pensadas para crear una estética steampunk mezclada con partes alienígenas, logrando una combinación entre lo metálico y lo orgánico. Todo hecho en pixel art.',
    'arte.pixelchar.desc':'Asset pack con un personaje jugador y sus animaciones en pixel art. Incluye sprite sheets para ataques y animaciones generales.',
    'arte.enemies.desc':  'Pack de enemigos en pixel art. Incluye bandidos y druidas con clases: Warrior, Archer, Cavalry, Levy, Spearman. Animaciones de idle, ataque y daño.',
    'arte.charrpg.desc':  'Pack de personajes para juegos de rol en pixel art. Incluye guerreros, arqueros, caballería, lanceros y sus variantes con animaciones básicas.',
    'arte.testzone.desc': 'Colección de assets 2D en pixel art para uso como placeholders en desarrollo. Ideal para testear mecánicas y diseño de niveles antes del arte final.',
  },
  en: {
    'planeta.arte':        'Art',
    'planeta.videojuegos': 'Video Games',
    'planeta.escritos':    'Writing',
    'planeta.resenas':     'Reviews',
    'planeta.contacto':    'Contact',
    'btn.volver':          'Back to system',
    'tag.narrativa':       'Narrative',
    'tag.personajes':      'Character Design',
    'contacto.email':      'Email',
    'panel.contacto':      'Socials and contact',
    'copy.copiado':        'Copied!',
    'bio.p1': 'Game developer with a strong artistic and narrative focus. I work across character design, worldbuilding, scriptwriting, and interactive storytelling — integrating it all with the technical implementation of interfaces, dialogue systems, and gameplay mechanics.',
    'bio.p2': 'Experienced in both 2D (pixel art) and 3D environments, contributing to full-cycle projects from creative conception to implementation in Unity, Unreal Engine, and Ren\'Py. Currently studying Video Game Design & Engineering at UADE (graduating 2026).',
    'card.onna.rol':   'UI/UX · Narrative',
    'card.onna.desc':  'Fast-paced isometric action roguelike where health functions as time, constantly draining. Defeat enemies to absorb vital energy and survive intense runs lasting minutes.',
    'card.alice.rol':  'Art · Narrative',
    'card.alice.desc': 'A thriller visual novel where you play as a police psychologist investigating multiple murders. Is Alice guilty — or just another victim?',
    'card.sands.rol':  'Art · Narrative',
    'card.sands.desc': 'A survival horror experience blending ancient Egyptian and Wild West aesthetics. A mercenary band explores temples while confronting supernatural creatures.',
    'card.crimson.rol':  'Art · UI/UX · Level Design',
    'card.crimson.desc': 'A tactical survival horror RPG aboard a tanker in the North Atlantic. A special ops team boards the silent ship with limited ammo and no extraction.',
    'panel.arte':        'Illustrations, designs and visual work',
    'panel.videojuegos': 'Projects and games I worked on',
    'panel.escritos':    'Excerpts from my novel and short stories',
    'panel.cv':          'Download CV',
    'planeta.cv':        'CV',
    'lightbox.ver':      'View on itch.io →',
    'arte.crimson.desc':  'A PDA simulation for a survival horror game in development. It recreates the aesthetic of old CRT screens, with a retro effect.',
    'arte.onnaui.desc':   'Interfaces designed to create a steampunk aesthetic blended with alien elements, achieving a mix between the metallic and the organic. All made in pixel art.',
    'arte.pixelchar.desc':'Asset pack featuring a player character and its pixel art animations. Includes sprite sheets for attacks and general animations.',
    'arte.enemies.desc':  'Pixel art enemy pack. Includes bandits and druids with classes: Warrior, Archer, Cavalry, Levy, Spearman. Idle, attack and hurt animations.',
    'arte.charrpg.desc':  'Pixel art character pack for role-playing games. Includes warriors, archers, cavalry, spearmen and their variants with basic animations.',
    'arte.testzone.desc': '2D pixel art asset collection for use as placeholders during development. Ideal for testing mechanics and level design before the final art.',
  }
};

let idioma = 'en';
// localStorage puede faltar o lanzar (iframes con sandbox, modo privado)
function lsIdioma() { try { return localStorage.getItem('sheina-lang'); } catch (e) { return null; } }
let lbProyecto = null;

// persistir=false al cargar: aplica el idioma sin dejarlo guardado, así el
// selector ES/EN de la intro sigue apareciendo en la primera visita
function aplicarIdioma(lang, persistir = true) {
  idioma = lang;
  if (persistir) try { localStorage.setItem('sheina-lang', lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[lang][key] !== undefined) el.textContent = t[lang][key];
  });
  document.querySelectorAll('.lang-sw-btn').forEach(btn => {
    btn.classList.toggle('activo', btn.dataset.lang === lang);
  });
  if (lbProyecto?.descKey) {
    const el = document.getElementById('lb-desc');
    if (el) el.textContent = t[lang][lbProyecto.descKey] || '';
  }
  if (lectorObra) renderLector();
  if (lbProyecto?.rolKey) {
    const el = document.getElementById('lb-rol');
    if (el) el.textContent = t[lang][lbProyecto.rolKey] || '';
  }
}

// ── ESTRELLAS ──
const canvas = document.getElementById('estrellas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function dibujarGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const spacing = 38;

  // Grilla de puntos
  for (let x = spacing; x < canvas.width; x += spacing) {
    for (let y = spacing; y < canvas.height; y += spacing) {
      ctx.beginPath();
      ctx.arc(x, y, 0.9, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(208,221,245,0.15)';
      ctx.fill();
    }
  }

  // Algunos puntos más brillantes aleatorios
  for (let i = 0; i < 40; i++) {
    const x = pr(42 + i * 7.3) * canvas.width;
    const y = pr(42 + i * 3.7) * canvas.height;
    ctx.beginPath();
    ctx.arc(x, y, 1.3, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(208,221,245,${0.3 + pr(i * 2.1) * 0.3})`;
    ctx.fill();
  }
}

function pr(seed) { const x = Math.sin(seed) * 10000; return x - Math.floor(x); }

resizeCanvas(); dibujarGrid();
window.addEventListener('resize', () => { resizeCanvas(); dibujarGrid(); });

// ── ANIMACIONES: ASTEROIDES Y COMETAS ──
const animCanvas = document.getElementById('animaciones');
const actx = animCanvas.getContext('2d');

function resizeAnimCanvas() {
  animCanvas.width = window.innerWidth;
  animCanvas.height = window.innerHeight;
}
resizeAnimCanvas();
window.addEventListener('resize', resizeAnimCanvas);

// Cometas
const cometas = [];
let ultimoCometa = null;
let intervaloCometa = 9000 + Math.random() * 10000;

function crearCometa(w, h) {
  const lado = Math.floor(Math.random() * 4);
  let x, y;
  if      (lado === 0) { x = -20;    y = Math.random() * h; }
  else if (lado === 1) { x = w + 20; y = Math.random() * h; }
  else if (lado === 2) { x = Math.random() * w; y = -20; }
  else                 { x = Math.random() * w; y = h + 20; }

  // Apunta hacia el centro con algo de variación
  const tx = w / 2 + (Math.random() - 0.5) * w * 0.5;
  const ty = h / 2 + (Math.random() - 0.5) * h * 0.4;
  const dx = tx - x, dy = ty - y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const spd  = 1.8 + Math.random() * 2.2;

  cometas.push({
    x, y,
    vx: (dx / dist) * spd,
    vy: (dy / dist) * spd,
    trail: [],
    trailMax: 35 + Math.floor(Math.random() * 25),
    size: 1.4 + Math.random() * 1.2,
    alpha: 0.7 + Math.random() * 0.3,
  });
}

function animLoop(ts) {
  const w = animCanvas.width;
  const h = animCanvas.height;
  
  if (ultimoCometa === null) ultimoCometa = ts;
  actx.clearRect(0, 0, w, h);

  // ── Cometas ──
  if (ts - ultimoCometa > intervaloCometa) {
    crearCometa(w, h);
    ultimoCometa = ts;
    intervaloCometa = 9000 + Math.random() * 10000;
  }

  for (let i = cometas.length - 1; i >= 0; i--) {
    const c = cometas[i];
    c.trail.push({ x: c.x, y: c.y });
    if (c.trail.length > c.trailMax) c.trail.shift();

    // Trail
    c.trail.forEach((pt, idx) => {
      const t = idx / c.trail.length;
      actx.beginPath();
      actx.arc(pt.x, pt.y, c.size * t * 0.7, 0, Math.PI * 2);
      actx.fillStyle = `rgba(208,221,245,${t * c.alpha * 0.45})`;
      actx.fill();
    });

    // Cabeza brillante
    actx.beginPath();
    actx.arc(c.x, c.y, c.size, 0, Math.PI * 2);
    actx.fillStyle = `rgba(255,255,255,${c.alpha})`;
    actx.fill();

    // Pequeño destello
    actx.beginPath();
    actx.arc(c.x, c.y, c.size * 2.2, 0, Math.PI * 2);
    actx.fillStyle = `rgba(208,221,245,${c.alpha * 0.15})`;
    actx.fill();

    c.x += c.vx;
    c.y += c.vy;

    if (c.x < -150 || c.x > w + 150 || c.y < -150 || c.y > h + 150) {
      cometas.splice(i, 1);
    }
  }

  // ── Trail del cursor ──
  const nowMs = performance.now();
  mouseTrail.forEach(pt => {
    const age = (nowMs - pt.t) / 400;
    if (age >= 1) return;
    const a = (1 - age) * (1 - age) * 0.13;
    const r = (1 - age) * 2;
    actx.beginPath();
    actx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
    actx.fillStyle = `rgba(208,221,245,${a})`;
    actx.fill();
  });

  // ── Lerp cursor ring ──
  ringX += (rawMouseX - ringX) * 0.1;
  ringY += (rawMouseY - ringY) * 0.1;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';

  requestAnimationFrame(animLoop);
}

requestAnimationFrame(animLoop);

// ── CURSOR ──
const cursorDot  = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');
let rawMouseX = -200, rawMouseY = -200;
let ringX = -200, ringY = -200;
const mouseTrail = [];

document.addEventListener('mousemove', e => {
  rawMouseX = e.clientX;
  rawMouseY = e.clientY;
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top  = e.clientY + 'px';
  mouseTrail.push({ x: e.clientX, y: e.clientY, t: performance.now() });
  if (mouseTrail.length > 60) mouseTrail.shift();
});

document.addEventListener('mouseleave', () => {
  cursorDot.classList.add('oculto');
  cursorRing.classList.add('oculto');
});
document.addEventListener('mouseenter', () => {
  cursorDot.classList.remove('oculto');
  cursorRing.classList.remove('oculto');
});

function registrarHover(selectorOrEl) {
  const els = typeof selectorOrEl === 'string'
    ? document.querySelectorAll(selectorOrEl)
    : [selectorOrEl];
  els.forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
  });
}

// Abre un link en pestaña nueva con un <a> real: window.open falla en
// algunos visores embebidos
function abrirLink(url) {
  const a = document.createElement('a');
  a.href = url; a.target = '_blank'; a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

// ── ELEMENTOS ──
const intro        = document.getElementById('intro');
const introNombre  = document.getElementById('intro-nombre');
const langSelect   = document.getElementById('lang-select');
const sistemaSolar = document.getElementById('sistema-solar');
const planetaTooltip = document.getElementById('planeta-tooltip');
const sol          = document.getElementById('sol');

// ── FLUJO: NOMBRE → IDIOMA → SISTEMA ──
introNombre.addEventListener('click', () => {
  introNombre.style.pointerEvents = 'none';
  introNombre.classList.add('iniciado');
  const stored = lsIdioma();
  if (stored) {
    aplicarIdioma(stored);
    intro.classList.add('zoom-out');
    setTimeout(() => { intro.classList.add('saliendo'); sistemaSolar.classList.add('visible'); }, 500);
    setTimeout(() => { intro.style.display = 'none'; }, 1000);
  } else {
    langSelect.classList.add('visible');
  }
});

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang;
    aplicarIdioma(lang);

    intro.classList.add('zoom-out');
    setTimeout(() => {
      intro.classList.add('saliendo');
      sistemaSolar.classList.add('visible');
    }, 500);
    setTimeout(() => { intro.style.display = 'none'; }, 1000);
  });
});

// ── TRANSICIÓN HOLOGRÁFICA ──
function transicionHolograma(callback, rect) {
  const cvs = document.createElement('canvas');
  const W = rect ? Math.round(rect.width)  : window.innerWidth;
  const H = rect ? Math.round(rect.height) : window.innerHeight;
  if (rect) {
    cvs.style.cssText = `position:fixed;left:${Math.round(rect.left)}px;top:${Math.round(rect.top)}px;z-index:600;pointer-events:all`;
  } else {
    cvs.style.cssText = 'position:fixed;inset:0;z-index:600;pointer-events:all';
  }
  cvs.width  = W;
  cvs.height = H;
  document.body.appendChild(cvs);
  const c = cvs.getContext('2d');

  const SP = 18;
  const pts = [];
  for (let x = SP / 2; x < W; x += SP)
    for (let y = SP / 2; y < H; y += SP)
      pts.push([x, y]);
  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }

  const FILL = 38, HOLD = 8, FADE = 36, TOTAL = FILL + HOLD + FADE;
  let f = 0, done = false;

  function tick() {
    f++;
    c.clearRect(0, 0, W, H);

    if (f <= FILL) {
      const p = f / FILL;
      c.fillStyle = `rgba(3,3,6,${0.55 + p * 0.38})`;
      c.fillRect(0, 0, W, H);
      const n = Math.floor(p * pts.length);
      for (let i = 0; i < n; i++) {
        const flicker = 0.3 + 0.7 * ((Math.sin(f * 0.45 + i * 0.08) + 1) / 2);
        c.fillStyle = `rgba(208,221,245,${flicker * 0.6})`;
        c.beginPath(); c.arc(pts[i][0], pts[i][1], 1.1, 0, Math.PI * 2); c.fill();
      }
    } else if (f <= FILL + HOLD) {
      if (!done) { done = true; callback(); }
      c.fillStyle = 'rgba(3,3,6,0.93)';
      c.fillRect(0, 0, W, H);
      pts.forEach(([x, y]) => {
        c.fillStyle = 'rgba(208,221,245,0.5)';
        c.beginPath(); c.arc(x, y, 1.1, 0, Math.PI * 2); c.fill();
      });
    } else {
      const p = (f - FILL - HOLD) / FADE;
      const bgA = Math.max(0, 0.93 * (1 - p));
      if (bgA > 0) { c.fillStyle = `rgba(3,3,6,${bgA})`; c.fillRect(0, 0, W, H); }
      const n = Math.floor((1 - p) * pts.length);
      for (let i = 0; i < n; i++) {
        c.fillStyle = `rgba(208,221,245,${(1 - p) * 0.5})`;
        c.beginPath(); c.arc(pts[i][0], pts[i][1], 1.1, 0, Math.PI * 2); c.fill();
      }
    }

    if (f < TOTAL) requestAnimationFrame(tick);
    else cvs.remove();
  }

  requestAnimationFrame(tick);
}

// ── NAVEGACIÓN ──
const backdrop = document.getElementById('overlay-backdrop');

function abrirSeccion(id) {
  planetaTooltip.classList.remove('visible');
  backdrop.classList.add('visible');
  sistemaSolar.style.pointerEvents = 'none';
  // panel de sección (sol): botón en su lugar por defecto, abajo al centro
  const bc = document.getElementById('hud-cerrar');
  bc.style.top = bc.style.bottom = '';
  bc.classList.add('visible');

  const sec = document.getElementById('sec-' + id);

  // Pre-render invisible para medir el rect
  sec.style.transition = 'none';
  sec.style.opacity = '0';
  sec.style.visibility = 'visible';
  sec.classList.add('activa');

  requestAnimationFrame(() => {
    const rect = sec.getBoundingClientRect();
    sec.style.opacity = '0';

    transicionHolograma(() => {
      sec.style.transition = '';
      sec.style.opacity = '';

    }, rect);
  });
}

// Acerca la cámara 3D al cuerpo elegido y, al llegar, ejecuta abrir().
// Si no hay escena 3D (sin WebGL), abre directo.
function conZoom(id, abrir) {
  planetaTooltip.classList.remove('visible');
  sistemaSolar.style.pointerEvents = 'none';
  if (window.Universo3D) window.Universo3D.enfocar(id).then(abrir);
  else abrir();
}

// Con escena 3D, los proyectos se muestran como puntos sobre el planeta
// (HUD); sin ella, se usan las grillas de tarjetas de siempre.
const conHud = (tipo, grillaVieja) => () => window.Universo3D ? abrirHud(tipo) : grillaVieja();

function volverAlSistema() {
  cerrarHud();
  window.Universo3D?.liberar();
  document.querySelectorAll('.seccion.activa').forEach(s => {
    s.style.transition = 'none';
    s.style.opacity = '0';
    s.style.visibility = 'hidden';
    s.classList.remove('activa');
    void s.offsetWidth;
    s.style.transition = '';
    s.style.opacity = '';
    s.style.visibility = '';
  });
  juegosCards.classList.remove('activo');
  juegosGrid.querySelectorAll('.game-card').forEach(c => c.classList.remove('activo'));
  arteCards.classList.remove('activo');
  arteGrid.querySelectorAll('.arte-card').forEach(c => c.classList.remove('activo'));
  contactoCards.classList.remove('activo');
  contactoGrid.querySelectorAll('.contacto-card').forEach(c => c.classList.remove('activo'));
  arteCerrar.classList.remove('visible');
  juegosCerrar.classList.remove('visible');
  cerrarLightbox();
  cerrarLector();
  backdrop.classList.remove('visible', 'blur', 'hud');
  sistemaSolar.style.pointerEvents = '';
}

// Con el HUD de un planeta o la bio abiertos se vuelve solo con el botón
// (o Esc), no con un clic suelto. El resto de los paneles sí cierran afuera.
const enFocoFijo = () =>
  document.getElementById('hud').classList.contains('activo') ||
  !!document.querySelector('.seccion.activa');
backdrop.addEventListener('click', () => { if (!enFocoFijo()) volverAlSistema(); });

sol.addEventListener('click', () => conZoom('sol', () => abrirSeccion('bio')));

document.querySelectorAll('.planeta').forEach(planeta => {
  if (planeta.classList.contains('apagado')) return;

  planeta.addEventListener('mouseenter', () => {
    const key = 'panel.' + planeta.dataset.seccion;
    const desc = t[idioma][key];
    if (desc) {
      const rect = planeta.getBoundingClientRect();
      planetaTooltip.textContent = desc;
      planetaTooltip.style.left = '-9999px';
      planetaTooltip.style.visibility = 'hidden';
      planetaTooltip.classList.add('visible');
      const tw = planetaTooltip.offsetWidth;
      let left = rect.right + 16;
      if (left + tw > window.innerWidth - 16) left = rect.left - tw - 16;
      planetaTooltip.style.left = left + 'px';
      planetaTooltip.style.top  = (rect.top + rect.height / 2) + 'px';
      planetaTooltip.style.visibility = '';
    }
  });
  planeta.addEventListener('mouseleave', () => planetaTooltip.classList.remove('visible'));

  planeta.addEventListener('click', () => {
    if (planeta.dataset.href) {
      abrirLink(planeta.dataset.href);
    } else if (planeta.dataset.download) {
      const fname = idioma === 'en' ? 'Lorenzo_Lodigiani_EN.pdf' : 'Lorenzo_Lodigiani_ES.pdf';
      abrirLink('docs/' + fname);
    } else if (planeta.dataset.seccion === 'videojuegos') {
      conZoom('videojuegos', conHud('videojuegos', abrirJuegos));
    } else if (planeta.dataset.seccion === 'arte') {
      conZoom('arte', conHud('arte', abrirArte));
    } else if (planeta.dataset.seccion === 'escritos') {
      conZoom('escritos', () => window.Universo3D ? abrirHud('escritos') : abrirLector('gris'));
    } else if (planeta.dataset.seccion === 'contacto') {
      conZoom('contacto', conHud('contacto', abrirContacto));
    } else if (planeta.dataset.seccion) {
      abrirSeccion(planeta.dataset.seccion);
    }
  });
});


// ── CONTACTO ──
const contactoCards = document.getElementById('contacto-cards');
const contactoGrid  = document.getElementById('contacto-grid');

// Íconos (viewBox 24x24, se pintan con fill: var(--gold) desde el CSS)
const ICONOS = {
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  github: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
  // itch.io e email: trazos propios, en la línea gráfica del sitio
  itch: 'M3 5h18a1 1 0 0 1 1 1v2.2c0 1.2-.9 2.3-2.1 2.3-1 0-1.9-.7-2.2-1.6-.3.9-1.2 1.6-2.2 1.6s-1.9-.7-2.2-1.6c-.3.9-1.2 1.6-2.2 1.6s-1.9-.7-2.2-1.6c-.3.9-1.2 1.6-2.2 1.6S5.6 9.7 5.3 8.8C5 9.7 4.1 10.4 3.1 10.4 1.9 10.4 1 9.3 1 8.1V6a1 1 0 0 1 1-1zm1.2 7.2c.6.4 1.3.6 2 .6.9 0 1.7-.3 2.3-.9.6.6 1.4.9 2.3.9h2.4c.9 0 1.7-.3 2.3-.9.6.6 1.4.9 2.3.9.7 0 1.4-.2 2-.6V19a1 1 0 0 1-1 1H5.2a1 1 0 0 1-1-1v-6.8zM9 14h6v2H9v-2z',
  // libro abierto (planeta Escritos)
  libro: 'M12 6.5C10.3 5.2 8 4.6 4 4.6a1 1 0 0 0-1 1v11.8a1 1 0 0 0 1 1c3.6 0 5.6.5 7.2 1.8.2.1.4.2.8.2s.6-.1.8-.2c1.6-1.3 3.6-1.8 7.2-1.8a1 1 0 0 0 1-1V5.6a1 1 0 0 0-1-1c-4 0-6.3.6-8 1.9zm-1 11.2c-1.4-.7-3.1-1-5.5-1.1V6.7c2.7.1 4.4.6 5.5 1.5v9.5zm2 0V8.2c1.1-.9 2.8-1.4 5.5-1.5v9.9c-2.4.1-4.1.4-5.5 1.1z',
  email: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm.8 2L12 12.6 20.2 7H3.8zM20 8.9l-7.4 5a1 1 0 0 1-1.2 0L4 8.9V17h16V8.9z',
};

const CONTACTOS = [
  { id: 'linkedin',  label: 'LinkedIn',  href: 'https://www.linkedin.com/in/lorenzo-lodigiani-8046a3265/' },
  { id: 'github',    label: 'GitHub',    href: 'https://github.com/warreR33' },
  { id: 'itch',      label: 'itch.io',   href: 'https://mistsheina.itch.io' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/mistsheina/' },
  { id: 'email',     label: 'Email',     labelKey: 'contacto.email', email: 'lodigianilorenzo3@gmail.com' },
];

function generarContacto() {
  contactoGrid.innerHTML = '';
  CONTACTOS.forEach(c => {
    const card = document.createElement('div');
    card.className = 'contacto-card';
    card.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONOS[c.id]}"/></svg>
      <span class="contacto-card-label"${c.labelKey ? ` data-i18n="${c.labelKey}"` : ''}>${c.label}</span>
    `;
    card.addEventListener('click', () => {
      if (c.email) {
        const label = card.querySelector('.contacto-card-label');
        navigator.clipboard.writeText(c.email).then(() => {
          label.textContent = t[idioma]['copy.copiado'];
          setTimeout(() => { label.textContent = t[idioma]['contacto.email']; }, 1800);
        }).catch(() => {
          // sin permiso de portapapeles: se muestra el mail para copiarlo a mano
          label.textContent = c.email;
          setTimeout(() => { label.textContent = t[idioma]['contacto.email']; }, 4000);
        });
      } else {
        abrirLink(c.href);
      }
    });
    registrarHover(card);
    contactoGrid.appendChild(card);
  });
}

function abrirContacto() {
  planetaTooltip.classList.remove('visible');
  backdrop.classList.add('visible', 'blur');
  sistemaSolar.style.pointerEvents = 'none';
  contactoCards.classList.add('activo');

  contactoGrid.querySelectorAll('.contacto-card').forEach((card, i) => {
    setTimeout(() => {
      const rect = card.getBoundingClientRect();
      transicionHolograma(() => {
        card.classList.add('activo');
      }, rect);
    }, i * 200);
  });
}

// ── PULSO DE CLICK ──
document.addEventListener('click', e => {
  const r = document.createElement('div');
  r.className = 'click-ripple';
  r.style.left = e.clientX + 'px';
  r.style.top  = e.clientY + 'px';
  document.body.appendChild(r);
  r.addEventListener('animationend', () => r.remove());
});

// Hover del cursor sobre interactivos
registrarHover('a, button, .planeta, #sol, #intro-nombre, .arte-card, .game-card');

// ── SELECTOR DE IDIOMA EN SISTEMA SOLAR ──
document.querySelectorAll('.lang-sw-btn').forEach(btn => {
  btn.addEventListener('click', () => aplicarIdioma(btn.dataset.lang));
});

// ── DATOS DE PROYECTOS ──
const PROYECTOS_ARTE = [
  {
    titulo: 'Crimson Draft',
    tag: 'UI / UX',
    icono: 'media/Crimson_Draft_UI.png',
    imgs: [
      'media/crimson_draft_1.mp4',
      'media/crimson_draft_2.mp4',
      'media/crimson_draft_3.mp4'
    ],
    descKey: 'arte.crimson.desc'
  },
  {
    titulo: 'ONИA — UI',
    tag: 'UI / UX',
    href: 'https://insulagames.itch.io/onna',
    icono: 'media/ONNA_UI.png',
    imgs: [
      'media/onna_ui_1.mp4',
      'media/onna_ui_2.mp4',
      'media/onna_ui_3.mp4',
      'media/2026-08-18%2011-22-27.00_02_13_12.Imagen%20fija001.png'
    ],
    descKey: 'arte.onnaui.desc'
  },
  {
    titulo: '2D PixelArt Character',
    tag: 'Asset Pack',
    href: 'https://mistsheina.itch.io/blue-player',
    imgs: [
      'https://img.itch.zone/aW1hZ2UvMjY1NDk1MS8xNTgxOTY0My5naWY=/original/lm%2BkBr.gif'
    ],
    descKey: 'arte.pixelchar.desc'
  },
  {
    titulo: '2D Enemies',
    tag: 'Asset Pack',
    href: 'https://mistsheina.itch.io/2d-enemies',
    imgs: [
      'https://img.itch.zone/aW1hZ2UvMzQ4MjUyMy8yMDc3NjA0Ny5naWY=/original/qswvYU.gif',
      'https://img.itch.zone/aW1hZ2UvMzQ4MjUyMy8yMDc3NjA0OC5naWY=/original/ZB3p7m.gif'
    ],
    descKey: 'arte.enemies.desc'
  },
  {
    titulo: 'Characters For RPG',
    tag: 'Asset Pack',
    href: 'https://mistsheina.itch.io/characters-for-trpg-game',
    icono: 'media/Characters_For_RPG.png',
    imgs: [
      'https://img.itch.zone/aW1nLzE1ODY4OTc2LnBuZw==/original/IfB8r%2F.png',
      'https://img.itch.zone/aW1hZ2UvMjY2MzA1OS8xNTg2ODkzOC5wbmc=/original/rNdvRW.png',
      'https://img.itch.zone/aW1hZ2UvMjY2MzA1OS8xNTg2ODkzOS5wbmc=/original/8THMxs.png',
      'https://img.itch.zone/aW1hZ2UvMjY2MzA1OS8xNTg2ODk0MS5wbmc=/original/67fXxi.png',
      'https://img.itch.zone/aW1hZ2UvMjY2MzA1OS8xNTg2ODk0MC5wbmc=/original/f9rrOQ.png',
      'https://img.itch.zone/aW1hZ2UvMjY2MzA1OS8xNTg2ODk0Mi5wbmc=/original/VjiYmD.png',
      'https://img.itch.zone/aW1hZ2UvMjY2MzA1OS8xNTg2ODk0NS5wbmc=/original/SeVyS8.png',
      'https://img.itch.zone/aW1hZ2UvMjY2MzA1OS8xNTg2ODk0NC5wbmc=/original/9SjkPS.png',
      'https://img.itch.zone/aW1hZ2UvMjY2MzA1OS8xNTg2ODk0My5wbmc=/original/w7Cv1W.png',
      'https://img.itch.zone/aW1hZ2UvMjY2MzA1OS8xNTg2ODk0Ni5wbmc=/original/7OuxDM.png',
      'https://img.itch.zone/aW1hZ2UvMjY2MzA1OS8xNTg2ODk0Ny5wbmc=/original/QE7PKD.png'
    ],
    descKey: 'arte.charrpg.desc'
  },
  {
    titulo: 'Test Zone TileSet Bundle',
    tag: 'Asset Pack',
    href: 'https://mistsheina.itch.io/test-zone-tileset-bundle',
    icono: 'media/Test_Zone_Title.png',
    imgs: [
      'https://img.itch.zone/aW1nLzIzMzg0MzQxLnBuZw==/original/F%2BV6SJ.png',
      'https://img.itch.zone/aW1nLzIzMzg0NTc1LnBuZw==/original/tY862y.png',
      'https://img.itch.zone/aW1nLzIzMzg0NTgxLnBuZw==/original/ZJK8lY.png',
      'https://img.itch.zone/aW1hZ2UvMzkyMTYwMy8yMzM5MDg4NC5wbmc=/original/oHVQXr.png',
      'https://img.itch.zone/aW1hZ2UvMzkyMTYwMy8yMzM5MDg4OC5wbmc=/original/xZBYSC.png',
      'https://img.itch.zone/aW1hZ2UvMzkyMTYwMy8yMzM5MDg4OS5wbmc=/original/WsuzDg.png'
    ],
    descKey: 'arte.testzone.desc'
  }
];

const PROYECTOS_JUEGOS = [
  {
    titulo: 'Crimson Draft',
    genero: 'Survival Horror · Tactical · RPG',
    rolKey: 'card.crimson.rol',
    descKey: 'card.crimson.desc',
    href: 'https://phaseoneworks.itch.io/crimson-draft',
    icono: 'media/Crimson_Draft.webp',
    imgs: [
      'https://img.itch.zone/aW1hZ2UvNTIwNDgyNS8zMzkxNjMzNy5wbmc=/original/axystZ.png',
      'https://img.itch.zone/aW1hZ2UvNTIwNDgyNS8zMzkxNjMzMS5wbmc=/original/iM1k0%2B.png',
      'https://img.itch.zone/aW1hZ2UvNTIwNDgyNS8zMzkxNjMwNS5qcGc=/original/LgFPdW.jpg',
      'https://img.itch.zone/aW1hZ2UvNTIwNDgyNS8zMzkxNjMwNy5wbmc=/original/Y3Q4YW.png',
      'https://img.itch.zone/aW1hZ2UvNTIwNDgyNS8zMzkxNjMwNC5wbmc=/original/vETa3%2B.png',
      'https://img.itch.zone/aW1hZ2UvNTIwNDgyNS8zMzkxNjMwMi5wbmc=/original/o92LGC.png',
      'https://img.itch.zone/aW1hZ2UvNTIwNDgyNS8zMzkxNjMwMy5wbmc=/original/dIsOjK.png',
      'https://img.itch.zone/aW1hZ2UvNTIwNDgyNS8zMzkxNjM2MC5wbmc=/original/C2VKd0.png',
      'https://img.itch.zone/aW1hZ2UvNTIwNDgyNS8zMzkxNjM1NC5wbmc=/original/DHwaBA.png',
      'https://img.itch.zone/aW1hZ2UvNTIwNDgyNS8zMzkxNjM3MC5wbmc=/original/ps5Hgw.png',
      'https://img.itch.zone/aW1hZ2UvNTIwNDgyNS8zMzkxNjM4MC5wbmc=/original/JhamWW.png'
    ]
  },
  {
    titulo: 'ONИA',
    genero: 'Action · Shooter · Roguelike',
    rolKey: 'card.onna.rol',
    descKey: 'card.onna.desc',
    href: 'https://insulagames.itch.io/onna',
    icono: 'media/Onna.png',
    imgs: [
      'https://img.itch.zone/aW1nLzIzOTYzMjA5LnBuZw==/original/q4hEEK.png',
      'https://img.itch.zone/aW1hZ2UvNDAxODMzNy8yMzk2MjMzNS5wbmc=/original/bok2fC.png',
      'https://img.itch.zone/aW1hZ2UvNDAxODMzNy8yMzk2MjMzNi5wbmc=/original/uCnE7c.png',
      'https://img.itch.zone/aW1hZ2UvNDAxODMzNy8yMzk2MjMzNy5wbmc=/original/Vu%2BFH%2F.png',
      'https://img.itch.zone/aW1hZ2UvNDAxODMzNy8yMzk2MjMzMy5wbmc=/original/p035Py.png',
      'https://img.itch.zone/aW1hZ2UvNDAxODMzNy8yMzk2MjMzNC5wbmc=/original/F3oDLx.png',
      'https://img.itch.zone/aW1hZ2UvNDAxODMzNy8yMzk2MjMzMi5wbmc=/original/gDtU41.png'
    ]
  },
  {
    titulo: 'Alice Not More',
    genero: 'Visual Novel · Thriller',
    rolKey: 'card.alice.rol',
    descKey: 'card.alice.desc',
    href: 'https://theshininggames.itch.io/alicenotmore',
    icono: 'media/Alice.png',
    imgs: [
      'https://img.itch.zone/aW1nLzEzMjA3NTkxLnBuZw==/original/tQmdor.png',
      'https://img.itch.zone/aW1hZ2UvMjE1NTc5Ni8xMjcwNzI1OC5wbmc=/original/BTdkt8.png',
      'https://img.itch.zone/aW1hZ2UvMjE1NTc5Ni8xMjcwNzI3Ni5wbmc=/original/wi2ZqZ.png',
      'https://img.itch.zone/aW1hZ2UvMjE1NTc5Ni8xMjcwNzI3OS5wbmc=/original/XAGFZ9.png',
      'https://img.itch.zone/aW1hZ2UvMjE1NTc5Ni8xMjcwNzI4OS5wbmc=/original/DHWFBs.png',
      'https://img.itch.zone/aW1hZ2UvMjE1NTc5Ni8xMjcwNzI5Ny5wbmc=/original/6QYI6X.png'
    ]
  },
  {
    titulo: 'Sands of the Damned',
    genero: 'Survival · Horror · Adventure',
    rolKey: 'card.sands.rol',
    descKey: 'card.sands.desc',
    href: 'https://theshininggames.itch.io/sands-of-the-damned',
    icono: 'media/Sands.jpg',
    imgs: [
      'https://img.itch.zone/aW1nLzE2OTUyMTY1LnBuZw==/original/RBSubQ.png',
      'https://img.itch.zone/aW1hZ2UvMjgzNzE4Mi8xNjk3NDY4Ni5wbmc=/original/nSb53E.png',
      'https://img.itch.zone/aW1hZ2UvMjgzNzE4Mi8xNjk3NDY4OS5wbmc=/original/GCMSVd.png',
      'https://img.itch.zone/aW1hZ2UvMjgzNzE4Mi8xNjk3NDY5MS5wbmc=/original/jYm%2Bho.png'
    ]
  }
];

// ── GENERACIÓN DE TARJETAS (ARTE) ──
const arteCards = document.getElementById('arte-cards');
const arteGrid  = document.getElementById('arte-grid');
const arteCerrar = document.getElementById('arte-cerrar');
arteCerrar.addEventListener('click', volverAlSistema);

function generarArte() {
  arteGrid.innerHTML = '';
  PROYECTOS_ARTE.forEach(p => {
    const card = document.createElement('div');
    card.className = 'arte-card';
    card.innerHTML = `
      <img src="${p.icono || p.imgs[0]}" alt="${p.titulo}" loading="lazy" decoding="async" />
      <div class="arte-card-overlay">
        <span class="arte-card-titulo">${p.titulo}</span>
        <span class="arte-card-tag">${p.tag}</span>
      </div>
    `;
    card.addEventListener('click', () => abrirLightbox(p, 0));
    registrarHover(card);
    arteGrid.appendChild(card);
  });
}

function abrirArte() {
  planetaTooltip.classList.remove('visible');
  backdrop.classList.add('visible', 'blur');
  sistemaSolar.style.pointerEvents = 'none';
  arteCards.classList.add('activo');
  arteCerrar.classList.add('visible');

  arteGrid.querySelectorAll('.arte-card').forEach((card, i) => {
    setTimeout(() => {
      const rect = card.getBoundingClientRect();
      transicionHolograma(() => {
        card.classList.add('activo');
      }, rect);
    }, i * 220);
  });
}

// ── GENERACIÓN DE TARJETAS (VIDEOJUEGOS) ──
const juegosCards = document.getElementById('juegos-cards');
const juegosGrid   = document.getElementById('juegos-grid');
const juegosCerrar = document.getElementById('juegos-cerrar');
juegosCerrar.addEventListener('click', volverAlSistema);

function generarJuegos() {
  juegosGrid.innerHTML = '';
  PROYECTOS_JUEGOS.forEach(p => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.innerHTML = `
      <div class="game-card-icono">
        <img src="${p.icono}" alt="${p.titulo}" loading="lazy" decoding="async" />
      </div>
      <p class="game-card-nombre">${p.titulo}</p>
      <p class="game-card-rol" data-i18n="${p.rolKey}">${t[idioma][p.rolKey] || ''}</p>
      <p class="game-card-desc" data-i18n="${p.descKey}">${t[idioma][p.descKey] || ''}</p>
    `;
    card.addEventListener('click', () => abrirLightbox(p, 0));
    registrarHover(card);
    juegosGrid.appendChild(card);
  });
}

function abrirJuegos() {
  planetaTooltip.classList.remove('visible');
  backdrop.classList.add('visible', 'blur');
  sistemaSolar.style.pointerEvents = 'none';
  juegosCards.classList.add('activo');
  juegosCerrar.classList.add('visible');

  juegosGrid.querySelectorAll('.game-card').forEach((card, i) => {
    setTimeout(() => {
      const rect = card.getBoundingClientRect();
      transicionHolograma(() => {
        card.classList.add('activo');
      }, rect);
    }, i * 320);
  });
}


// ── HUD DE PLANETA ──
// Al enfocar un planeta, cada elemento (proyecto, red, etc.) se muestra como
// un punto sobre la superficie, unido por una línea a un box con su contenido.
// Las posiciones de los puntos las entrega universo3d.js cada frame.
const hud       = document.getElementById('hud');
const hudSvg    = document.getElementById('hud-svg');
const hudPuntos = document.getElementById('hud-puntos');
const hudBoxes  = document.getElementById('hud-boxes');
const hudCerrar = document.getElementById('hud-cerrar');
const NS        = 'http://www.w3.org/2000/svg';
hudCerrar.addEventListener('click', volverAlSistema);

let hudItems = [];
let hudListo = false;      // ya se distribuyeron los boxes
let hudRelayout = false;   // el viewport cambió: recalcular posiciones de los boxes
let hudGen = 0;            // invalida animaciones pendientes al cerrar

function ejecutarContacto(c, labelEl) {
  if (c.email) {
    navigator.clipboard.writeText(c.email).then(() => {
      labelEl.textContent = t[idioma]['copy.copiado'];
      setTimeout(() => { labelEl.textContent = t[idioma]['contacto.email']; }, 1800);
    }).catch(() => {
      labelEl.textContent = c.email;
      setTimeout(() => { labelEl.textContent = t[idioma]['contacto.email']; }, 4000);
    });
  } else {
    abrirLink(c.href);
  }
}

function datosHud(tipo) {
  if (tipo === 'arte') {
    return PROYECTOS_ARTE.map(p => ({
      img: p.icono || p.imgs[0], titulo: p.titulo, sub: p.tag,
      accion: rect => abrirLightbox(p, 0, rect),
    }));
  }
  if (tipo === 'videojuegos') {
    return PROYECTOS_JUEGOS.map(p => ({
      img: p.icono, titulo: p.titulo, sub: p.genero,
      accion: rect => abrirLightbox(p, 0, rect),
    }));
  }
  if (tipo === 'escritos') {
    return Object.keys(ESCRITOS_OBRAS).map(k => ({
      icono: ICONOS.libro,
      titulo: ESCRITOS_OBRAS[k].nombre,
      sub: ESCRITOS_OBRAS[k].tipo[idioma],
      accion: rect => abrirLector(k, rect),
    }));
  }
  return CONTACTOS.map(c => ({
    icono: ICONOS[c.id], titulo: c.label, labelKey: c.labelKey,
    accion: (rect, el) => ejecutarContacto(c, el.querySelector('.hud-box-titulo')),
  }));
}

function abrirHud(tipo) {
  const gen = ++hudGen;
  const datos = datosHud(tipo);
  hudListo = false;
  hudItems = datos.map(d => {
    const box = document.createElement('div');
    box.className = 'hud-box';
    const media = d.icono
      ? `<div class="hud-box-img hud-box-icono"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d.icono}"/></svg></div>`
      : `<div class="hud-box-img"><img src="${d.img}" alt="" decoding="async" /></div>`;
    box.innerHTML = `${media}<div class="hud-box-txt">
      <span class="hud-box-titulo"${d.labelKey ? ` data-i18n="${d.labelKey}"` : ''}>${d.titulo}</span>
      ${d.sub ? `<span class="hud-box-sub">${d.sub}</span>` : ''}</div>`;
    const dot = document.createElement('div');
    dot.className = 'hud-punto';
    const poly = document.createElementNS(NS, 'polyline');
    poly.setAttribute('pathLength', '1');
    hudBoxes.appendChild(box);
    hudPuntos.appendChild(dot);
    hudSvg.appendChild(poly);

    const it = { d, box, dot, poly, dotIndex: 0, ancla: null, visible: false };
    const hover = on => [box, dot, poly].forEach(e => e.classList.toggle('hover', on));
    [box, dot].forEach(e => {
      e.addEventListener('mouseenter', () => hover(true));
      e.addEventListener('mouseleave', () => hover(false));
      e.addEventListener('click', () => { if (it.visible) d.accion(box.getBoundingClientRect(), box); });
    });
    registrarHover(box); registrarHover(dot);
    return it;
  });
  aplicarIdioma(idioma, false);

  planetaTooltip.classList.remove('visible');
  backdrop.classList.add('visible', 'hud');
  document.body.classList.add('en-foco');
  hudCerrar.classList.add('visible');
  hud.classList.add('activo');

  window.Universo3D.configurarFoco(hudItems.length, datos3d => {
    if (gen !== hudGen) return;
    if (!hudListo) { distribuirHud(datos3d); hudListo = true; revelarHud(gen); }
    else if (hudRelayout) { distribuirHud(datos3d); hudRelayout = false; }
    actualizarHud(datos3d);
  });
}

// Reparte los boxes en dos grupos a ambos lados del planeta (en pantallas
// angostas: arriba y abajo) ordenados según la posición de su punto, para
// que las líneas casi no se crucen.
function distribuirHud(d) {
  const W = window.innerWidth, H = window.innerHeight;
  const vertical = W < 820;
  const n = hudItems.length;
  const bw = vertical ? Math.max(96, Math.min(150, (W - 32 - 16) / 3)) : Math.min(250, Math.max(190, W * 0.16));
  const bh = vertical ? 96 : 76;
  const sep = 16, margen = vertical ? 28 : 64;

  const orden = d.puntos.map((_, i) => i);
  orden.sort((a, b) => vertical ? d.puntos[a].y - d.puntos[b].y : d.puntos[a].x - d.puntos[b].x);
  const mitad = Math.ceil(n / 2);
  const grupos = [orden.slice(0, mitad), orden.slice(mitad)];
  const cruzado = vertical ? 'x' : 'y';
  grupos.forEach(g => g.sort((a, b) => d.puntos[a][cruzado] - d.puntos[b][cruzado]));

  let k = 0;
  grupos.forEach((g, lado) => {          // lado 0: izquierda/arriba · 1: derecha/abajo
    const m = g.length;
    g.forEach((di, j) => {
      const it = hudItems[k++];
      it.dotIndex = di;
      let x, y, ax, ay, ex, ey;
      if (!vertical) {
        const total = m * bh + (m - 1) * sep;
        y = Math.min(H - bh - 16, Math.max(70, d.cy - total / 2 + j * (bh + sep)));
        x = lado === 0 ? d.cx - d.rPx - margen - bw : d.cx + d.rPx + margen;
        x = Math.min(W - bw - 16, Math.max(16, x));
        ax = lado === 0 ? x + bw : x; ay = y + bh / 2;
        ex = ax + (lado === 0 ? 34 : -34); ey = ay;
      } else {
        const total = m * bw + (m - 1) * 8;
        x = d.cx - total / 2 + j * (bw + 8);
        x = Math.min(W - bw - 12, Math.max(12, x));
        y = lado === 0 ? Math.max(64, d.cy - d.rPx - margen - bh) : Math.min(H - bh - 12, d.cy + d.rPx + margen);
        ax = x + bw / 2; ay = lado === 0 ? y + bh : y;
        ex = ax; ey = ay + (lado === 0 ? 26 : -26);
      }
      it.box.style.left = x + 'px'; it.box.style.top = y + 'px';
      it.box.style.width = bw + 'px'; it.box.style.height = bh + 'px';
      it.box.classList.toggle('vertical', vertical);
      it.ancla = [ax, ay]; it.codo = [ex, ey];
    });
  });
}

function actualizarHud(d) {
  // el botón Volver queda justo debajo del planeta enfocado
  // (en vertical los boxes ocupan arriba y abajo: ahí el botón queda al pie de la pantalla)
  if (d.rPx && innerWidth > 820) {
    hudCerrar.style.top = Math.min(innerHeight - 56, d.cy + (d.rBtn || d.rPx) + 28) + 'px';
    hudCerrar.style.bottom = 'auto';
  }
  hudItems.forEach(it => {
    const p = d.puntos[it.dotIndex];
    it.visible = p.visible;
    it.dot.style.left = p.x.toFixed(1) + 'px';
    it.dot.style.top  = p.y.toFixed(1) + 'px';
    it.dot.classList.toggle('oculto', !p.visible);
    it.poly.setAttribute('points', `${p.x.toFixed(1)},${p.y.toFixed(1)} ${it.codo[0]},${it.codo[1]} ${it.ancla[0]},${it.ancla[1]}`);
  });
}

// Aparición escalonada: punto → línea → box (barrido con parpadeo, en CSS:
// es liviano y no compite con el render WebGL)
function revelarHud(gen) {
  hudItems.forEach((it, i) => {
    setTimeout(() => {
      if (gen !== hudGen) return;
      it.dot.classList.add('activo');
      it.poly.classList.add('activo');
      setTimeout(() => { if (gen === hudGen) it.box.classList.add('activo'); }, 350);
    }, i * 260);
  });
}

function cerrarHud() {
  hudGen++;
  window.Universo3D?.configurarFoco(0);
  // (no se reposiciona el botón aquí: se desvanece donde está, sin saltar)
  hud.classList.remove('activo');
  hudCerrar.classList.remove('visible');
  document.body.classList.remove('en-foco');
  hudItems = [];
  hudBoxes.innerHTML = ''; hudPuntos.innerHTML = ''; hudSvg.innerHTML = '';
}

window.addEventListener('resize', () => { hudRelayout = true; });

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (document.getElementById('lightbox').classList.contains('activo')) return;
  if (document.getElementById('lector').classList.contains('activo')) return;
  if (enFocoFijo()) volverAlSistema();
});


// ── LECTOR DE ESCRITOS ──
// El planeta muestra dos obras (Gris y Alice). Al abrir una, el lector muestra
// primero el índice de sus fragmentos y, al elegir uno, el texto con
// anterior / siguiente dentro de esa obra.
const lector       = document.getElementById('lector');
const lectorVent   = document.getElementById('lector-ventana');
const lectorObraEl = document.getElementById('lector-obra');
const lectorTitulo = document.getElementById('lector-titulo');
const lectorTexto  = document.getElementById('lector-texto');
const lectorCont   = document.getElementById('lector-contador');
const lectorLink   = document.getElementById('lector-link');
const lectorLista  = document.getElementById('lector-lista');
const lectorPrev   = document.getElementById('lector-prev');
const lectorNext   = document.getElementById('lector-next');
let lectorObra = null;   // 'gris' | 'alice' | null (cerrado)
let lectorPos  = -1;     // posición dentro de la obra; -1 = índice

const fragmentosDe = obra => ESCRITOS.filter(e => e.obra === obra);

function renderLector() {
  const obra = ESCRITOS_OBRAS[lectorObra];
  const frags = fragmentosDe(lectorObra);
  const enLista = lectorPos < 0;
  lectorTexto.innerHTML = '';

  if (enLista) {
    lectorObraEl.textContent = obra.tipo[idioma];
    lectorTitulo.textContent = obra.nombre;
    const desc = document.createElement('p');
    desc.className = 'lector-desc';
    desc.textContent = obra.desc[idioma];
    lectorTexto.appendChild(desc);
    const ul = document.createElement('div');
    ul.className = 'lector-indice';
    frags.forEach((f, i) => {
      const b = document.createElement('button');
      b.className = 'lector-item';
      b.innerHTML = '<span class="lector-item-n"></span><span class="lector-item-t"></span><span class="lector-item-r"></span>';
      b.children[0].textContent = String(i + 1).padStart(2, '0');
      b.children[1].textContent = f.titulo[idioma] || f.titulo.es;
      b.children[2].textContent = f.ref[idioma] || '';
      b.addEventListener('click', () => { lectorPos = i; renderLector(); });
      lectorTexto.appendChild(ul).appendChild(b);
    });
    registrarHover('.lector-item');
  } else {
    const f = frags[lectorPos];
    const ref = f.ref[idioma] ? ' · ' + f.ref[idioma] : '';
    lectorObraEl.textContent = obra.nombre + ' · ' + obra.tipo[idioma] + ref;
    lectorTitulo.textContent = f.titulo[idioma] || f.titulo.es;
    (f.texto[idioma] || f.texto.es).forEach(par => {
      const p = document.createElement('p');
      p.textContent = par;
      if (par === '[…]') p.className = 'lector-corte';
      lectorTexto.appendChild(p);
    });
  }
  lectorTexto.scrollTop = 0;

  lectorLista.style.display = enLista ? 'none' : '';
  lectorLista.textContent = '← ' + (idioma === 'en' ? 'Index' : 'Índice');
  lectorPrev.style.display = lectorNext.style.display = lectorCont.style.display = enLista ? 'none' : '';
  lectorCont.textContent = `${lectorPos + 1} / ${frags.length}`;
  if (obra.href) {
    lectorLink.href = obra.href;
    lectorLink.textContent = obra.hrefTexto[idioma];
    lectorLink.style.display = '';
  } else {
    lectorLink.style.display = 'none';
  }
}

function abrirLector(obra, origen) {
  lectorObra = obra;
  lectorPos = -1;
  renderLector();
  if (origen) desplegarDesde(origen, lectorVent);
  lector.classList.add('activo');
  document.body.style.overflow = 'hidden';
}

function cerrarLector() {
  lector.classList.remove('activo');
  document.body.style.overflow = '';
  lectorObra = null;
}

function pasarLector(d) {
  const n = fragmentosDe(lectorObra).length;
  lectorPos = (lectorPos + d + n) % n;
  renderLector();
}

document.getElementById('lector-bg').addEventListener('click', cerrarLector);
document.getElementById('lector-cerrar').addEventListener('click', cerrarLector);
lectorPrev.addEventListener('click', () => pasarLector(-1));
lectorNext.addEventListener('click', () => pasarLector(1));
lectorLista.addEventListener('click', () => { lectorPos = -1; renderLector(); });
registrarHover('#lector-cerrar, #lector-prev, #lector-next, #lector-lista, #lector-link');
document.addEventListener('keydown', e => {
  if (!lector.classList.contains('activo')) return;
  if (e.key === 'Escape') cerrarLector();
  if (lectorPos >= 0 && e.key === 'ArrowLeft')  pasarLector(-1);
  if (lectorPos >= 0 && e.key === 'ArrowRight') pasarLector(1);
});

// ── LIGHTBOX ──
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lb-img');
const lbPrev    = document.getElementById('lb-prev');
const lbNext    = document.getElementById('lb-next');
const lbCounter = document.getElementById('lb-counter');
const lbTitulo  = document.getElementById('lb-titulo');
const lbTag     = document.getElementById('lb-tag');
const lbRol     = document.getElementById('lb-rol');
const lbDesc    = document.getElementById('lb-desc');
const lbLink    = document.getElementById('lb-link');
const lbVideo   = document.getElementById('lb-video');
let lbImgIdx = 0;

const esVideo = url => /\.(mp4|webm)$/i.test(url);

// Muestra el medio actual: usa <video> o <img> según la extensión
function mostrarMedia() {
  const url = lbProyecto.imgs[lbImgIdx];
  if (esVideo(url)) {
    lbImg.removeAttribute('src');
    lbImg.style.display = 'none';
    lbVideo.style.display = '';
    lbVideo.src = url;
    lbVideo.play().catch(() => {});
  } else {
    lbVideo.pause();
    lbVideo.removeAttribute('src');
    lbVideo.load();
    lbVideo.style.display = 'none';
    lbImg.style.display = '';
    lbImg.src = url;
  }
  actualizarCounter();
}

function abrirLightbox(proyecto, imgIdx, origen) {
  lbProyecto = proyecto;
  lbImgIdx   = imgIdx ?? 0;
  lbImg.alt      = proyecto.titulo;
  lbTitulo.textContent = proyecto.titulo;
  lbTag.textContent    = proyecto.tag || proyecto.genero || '';
  lbRol.textContent    = proyecto.rolKey ? (t[idioma][proyecto.rolKey] || '') : '';
  lbDesc.textContent   = proyecto.descKey ? (t[idioma][proyecto.descKey] || '') : (proyecto.desc || '');
  // Proyectos sin publicar (en desarrollo) no llevan link a itch
  lbLink.href = proyecto.href || '#';
  lbLink.style.display = proyecto.href ? '' : 'none';
  mostrarMedia();
  lbPrev.style.visibility = proyecto.imgs.length > 1 ? 'visible' : 'hidden';
  lbNext.style.visibility = proyecto.imgs.length > 1 ? 'visible' : 'hidden';
  if (origen) desplegarDesde(origen);
  lightbox.classList.add('activo');
  document.body.style.overflow = 'hidden';
}

// La ventana nace del box que se clickeó y se despliega hasta su tamaño final
const lbContenido = document.getElementById('lightbox-contenido');
function desplegarDesde(r, el = lbContenido) {
  el.style.transition = 'none';
  el.style.transform = 'none';
  const f = el.getBoundingClientRect();
  const dx = (r.left + r.width / 2) - (f.left + f.width / 2);
  const dy = (r.top + r.height / 2) - (f.top + f.height / 2);
  el.style.transform = `translate(${dx}px, ${dy}px) scale(${r.width / f.width}, ${r.height / f.height})`;
  void el.offsetWidth;
  el.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
  el.style.transform = '';
  setTimeout(() => { el.style.transition = ''; }, 650);
}

function actualizarCounter() {
  lbCounter.textContent = lbProyecto.imgs.length > 1
    ? `${lbImgIdx + 1} / ${lbProyecto.imgs.length}` : '';
}

function cerrarLightbox() {
  lightbox.classList.remove('activo');
  document.body.style.overflow = '';
  // cortar la reproducción para que no siga corriendo en segundo plano
  lbVideo.pause();
  lbVideo.removeAttribute('src');
  lbVideo.load();
  lbProyecto = null;
}

lbPrev.addEventListener('click', () => {
  lbImgIdx = (lbImgIdx - 1 + lbProyecto.imgs.length) % lbProyecto.imgs.length;
  mostrarMedia();
});
lbNext.addEventListener('click', () => {
  lbImgIdx = (lbImgIdx + 1) % lbProyecto.imgs.length;
  mostrarMedia();
});
document.getElementById('lightbox-bg').addEventListener('click', cerrarLightbox);
document.getElementById('lightbox-close').addEventListener('click', cerrarLightbox);
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('activo')) return;
  if (e.key === 'Escape') { cerrarLightbox(); return; }
  if (!lbProyecto || lbProyecto.imgs.length < 2) return;
  if (e.key === 'ArrowLeft')  { lbImgIdx = (lbImgIdx - 1 + lbProyecto.imgs.length) % lbProyecto.imgs.length; mostrarMedia(); }
  if (e.key === 'ArrowRight') { lbImgIdx = (lbImgIdx + 1) % lbProyecto.imgs.length; mostrarMedia(); }
});

generarArte();
generarJuegos();
generarContacto();

// Idioma por defecto: inglés (o el último elegido, si ya eligió alguna vez)
aplicarIdioma(lsIdioma() || 'en', false);
