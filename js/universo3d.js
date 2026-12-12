// ── UNIVERSO 3D ──
// Escena Three.js del sistema solar: sol, planetas, órbitas, cinturón de
// asteroides y líneas de constelación, vistos con una cámara en perspectiva.
//
// El HTML conserva un <div class="planeta"> por planeta (y #sol) como zona de
// click/hover y etiqueta. Acá se reubican cada frame sobre la proyección 2D
// del cuerpo 3D, así main.js (tooltip, clicks, idioma) no necesita saber
// nada de 3D.
import * as THREE from 'three';

const canvas = document.getElementById('universo-canvas');
const host   = document.getElementById('universo');
const solEl  = document.getElementById('sol');

const PALETA = new THREE.Color(0xd0ddf5);   // --gold del sitio

// ── CONFIGURACIÓN DE LOS CUERPOS ──
// orbita: radio de la órbita · ang0: ángulo inicial (0=derecha, 90=frente a
// la cámara, 270=fondo) · vel: velocidad orbital (rad/s) · rad: radio del planeta
const PLANETAS = [
  { id: 'videojuegos', orbita: 250, ang0: 270, vel: 0.030, rad: 36, rot: 0.25,
    c1: '#6f8fc4', c2: '#eaf1ff', bandas: 7, warp: 2.2, seed: 11, halo: '#9db8ee' },
  { id: 'contacto',    orbita: 315, ang0:  90, vel: 0.024, rad: 31, rot: 0.40,
    c1: '#2f78b4', c2: '#a8e4ff', bandas: 9, warp: 1.6, seed: 23, halo: '#78beff' },
  { id: 'escritos',    orbita: 382, ang0: 315, vel: 0.021, rad: 34, rot: 0.22,
    c1: '#3f8a86', c2: '#dff6ef', bandas: 6, warp: 3.2, seed: 71, halo: '#8fe3d2' },
  { id: 'arte',        orbita: 450, ang0:   0, vel: 0.019, rad: 44, rot: 0.18,
    c1: '#5d5f95', c2: '#d4cff5', bandas: 4, warp: 4.0, seed: 37, halo: '#b3a8f0' },
  { id: 'cv',          orbita: 525, ang0: 180, vel: 0.015, rad: 33, rot: 0.30,
    c1: '#4f6fa6', c2: '#e2ebfb', bandas: 5, warp: 2.8, seed: 53, halo: '#8ab0e8', anillo: true },
];
const CADENA = ['videojuegos', 'escritos', 'arte', 'contacto', 'cv'];   // orden de la constelación
const RADIO_SOL = 78;

// ── UTILIDADES: textura procedural ──
function hash(i, j, seed) {
  let h = (i * 374761393 + j * 668265263 + seed * 144665) | 0;
  h = (h ^ (h >>> 13)) * 1274126177 | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
// Ruido de valor, repetible en horizontal (periodo "per") para que no se vea
// la costura en la esfera
function vnoise(x, y, per, seed) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const sx = xf * xf * (3 - 2 * xf), sy = yf * yf * (3 - 2 * yf);
  const m = n => ((n % per) + per) % per;
  const a = hash(m(xi),     yi,     seed), b = hash(m(xi + 1), yi,     seed);
  const c = hash(m(xi),     yi + 1, seed), d = hash(m(xi + 1), yi + 1, seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}
function fbm(u, v, seed) {
  let amp = 0.5, tot = 0, freq = 4;
  for (let o = 0; o < 4; o++) {
    tot += vnoise(u * freq, v * freq, freq, seed + o * 7) * amp;
    amp *= 0.5; freq *= 2;
  }
  return tot;
}

function texturaPlaneta({ c1, c2, bandas, warp, seed }) {
  const W = 512, H = 256;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const img = g.createImageData(W, H);
  const A = new THREE.Color(c1), B = new THREE.Color(c2);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W, v = y / H;
      const n = fbm(u, v, seed);
      const banda = 0.5 + 0.5 * Math.sin((v + (n - 0.5) * 0.18 * warp) * Math.PI * 2 * bandas);
      const t = Math.min(1, Math.max(0, banda * 0.65 + n * 0.55 - 0.1));
      const i = (y * W + x) * 4;
      img.data[i]     = (A.r + (B.r - A.r) * t) * 255;
      img.data[i + 1] = (A.g + (B.g - A.g) * t) * 255;
      img.data[i + 2] = (A.b + (B.b - A.b) * t) * 255;
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function texturaSol() {
  const S = 256;
  const cv = document.createElement('canvas');
  cv.width = S * 2; cv.height = S;
  const g = cv.getContext('2d');
  const img = g.createImageData(S * 2, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S * 2; x++) {
      const n = fbm(x / (S * 2), y / S, 91);
      const t = 0.88 + (n - 0.5) * 0.85;
      const i = (y * S * 2 + x) * 4;
      img.data[i]     = Math.min(255, 205 * t + 28);
      img.data[i + 1] = Math.min(255, 222 * t + 22);
      img.data[i + 2] = Math.min(255, 250 * t + 8);
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function texturaGlow(stops) {
  const S = 256;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');
  const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  stops.forEach(([p, c]) => grad.addColorStop(p, c));
  g.fillStyle = grad;
  g.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ── FALLBACK SIN WEBGL ──
// Si el navegador no puede crear el contexto, los planetas se reparten en
// círculo alrededor del centro para que el sitio siga siendo navegable.
function sinWebGL(planetaEls) {
  const reposicionar = () => {
    const w = host.clientWidth, h = host.clientHeight;
    const r = Math.min(w, h) * 0.32;
    solEl.style.setProperty('--x', w / 2 + 'px');
    solEl.style.setProperty('--y', h / 2 + 'px');
    solEl.style.setProperty('--d', Math.min(w, h) * 0.22 + 'px');
    PLANETAS.forEach((p, i) => {
      const a = (p.ang0 * Math.PI) / 180;
      const el = planetaEls[p.id];
      el.style.setProperty('--x', w / 2 + Math.cos(a) * r + 'px');
      el.style.setProperty('--y', h / 2 + Math.sin(a) * r + 'px');
      el.style.setProperty('--d', '44px');
      el.style.background = 'radial-gradient(circle at 35% 35%, #fff, ' + p.halo + ')';
    });
  };
  reposicionar();
  window.addEventListener('resize', reposicionar);
}

const planetaEls = {};
document.querySelectorAll('.planeta').forEach(el => { planetaEls[el.dataset.seccion] = el; });

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
} catch (e) {
  console.warn('WebGL no disponible, uso el layout plano', e);
}

if (!renderer) {
  sinWebGL(planetaEls);
} else {
  iniciar();
}

function iniciar() {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 10, 8000);

  // ── LUCES ──
  scene.add(new THREE.AmbientLight(0x8fa3c8, 0.5));
  const luzSol = new THREE.PointLight(0xffffff, 7, 0, 0);
  scene.add(luzSol);
  // Luz de relleno que solo aparece al enfocar un planeta: ilumina la cara
  // que mira a la cámara para que los puntos se vean sobre la superficie
  const luzFoco = new THREE.DirectionalLight(0xbcd0ff, 0);
  scene.add(luzFoco, luzFoco.target);

  // ── SOL ──
  const sol = new THREE.Group();
  scene.add(sol);

  const esferaSol = new THREE.Mesh(
    new THREE.SphereGeometry(RADIO_SOL, 64, 48),
    new THREE.MeshBasicMaterial({ map: texturaSol() })
  );
  sol.add(esferaSol);

  const glowTex = texturaGlow([
    [0.00, 'rgba(208,221,245,0.55)'],
    [0.30, 'rgba(208,221,245,0.22)'],
    [0.60, 'rgba(208,221,245,0.06)'],
    [1.00, 'rgba(208,221,245,0)'],
  ]);
  const mkGlow = (escala, opacidad) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, transparent: true, opacity: opacidad,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    s.scale.setScalar(escala);
    return s;
  };
  const glowA = mkGlow(RADIO_SOL * 5.2, 0.95);
  const glowB = mkGlow(RADIO_SOL * 9.5, 0.40);
  sol.add(glowA, glowB);

  // Aros decorativos, en la línea de los SVG del sol original: se mantienen
  // finos y cada uno gira a su propio ritmo y plano
  const matLinea = (op) => new THREE.LineBasicMaterial({
    color: PALETA, transparent: true, opacity: op, depthWrite: false,
  });
  const circulo = (r, seg = 160) => {
    const pts = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  };
  const marcas = (r0, r1, n, cadaN, r2) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const rr = i % cadaN === 0 ? r2 : r1;
      pts.push(new THREE.Vector3(c * r0, 0, s * r0), new THREE.Vector3(c * rr, 0, s * rr));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  };

  const aroA = new THREE.Group();    // marcas tipo brújula
  aroA.add(new THREE.LineLoop(circulo(RADIO_SOL * 1.42), matLinea(0.45)));
  aroA.add(new THREE.LineSegments(marcas(RADIO_SOL * 1.42, RADIO_SOL * 1.48, 96, 8, RADIO_SOL * 1.62), matLinea(0.5)));
  aroA.rotation.x = 0.0;
  sol.add(aroA);

  const aroB = new THREE.Group();    // aro inclinado
  aroB.add(new THREE.LineLoop(circulo(RADIO_SOL * 1.78), matLinea(0.28)));
  aroB.add(new THREE.LineSegments(marcas(RADIO_SOL * 1.78, RADIO_SOL * 1.82, 48, 6, RADIO_SOL * 1.94), matLinea(0.3)));
  aroB.rotation.x = 0.42; aroB.rotation.z = 0.18;
  sol.add(aroB);

  const aroC = new THREE.Group();    // aro externo, contrario
  aroC.add(new THREE.LineLoop(circulo(RADIO_SOL * 2.15), matLinea(0.14)));
  aroC.add(new THREE.LineSegments(marcas(RADIO_SOL * 2.15, RADIO_SOL * 2.15, 8, 1, RADIO_SOL * 2.4), matLinea(0.35)));
  aroC.rotation.x = -0.3; aroC.rotation.z = -0.25;
  sol.add(aroC);

  // ── PLANETAS ──
  const cuerpos = PLANETAS.map(cfg => {
    const grupo = new THREE.Group();
    scene.add(grupo);

    const mat = new THREE.MeshStandardMaterial({
      map: texturaPlaneta(cfg), roughness: 0.92, metalness: 0,
    });
    const malla = new THREE.Mesh(new THREE.SphereGeometry(cfg.rad, 48, 36), mat);
    malla.rotation.z = 0.25;
    grupo.add(malla);

    // Halo atmosférico: esfera apenas más grande, opaca solo hacia el borde
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(cfg.rad * 1.16, 40, 30),
      new THREE.ShaderMaterial({
        uniforms: { c: { value: new THREE.Color(cfg.halo) }, k: { value: 0.75 } },
        vertexShader: `
          varying vec3 vN; varying vec3 vV;
          void main() {
            vN = normalize(normalMatrix * normal);
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform vec3 c; uniform float k;
          varying vec3 vN; varying vec3 vV;
          void main() {
            float f = pow(1.0 - abs(dot(vN, vV)), 2.6);
            gl_FragColor = vec4(c, f * k);
          }`,
        transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      })
    );
    grupo.add(halo);

    if (cfg.anillo) {
      const anillo = new THREE.Mesh(
        new THREE.RingGeometry(cfg.rad * 1.5, cfg.rad * 2.25, 96),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(cfg.halo), transparent: true, opacity: 0.42,
          side: THREE.DoubleSide, depthWrite: false,
        })
      );
      anillo.rotation.x = Math.PI / 2 - 0.3;
      anillo.rotation.y = 0.2;
      grupo.add(anillo);
    }

    // Órbita (guiones finos)
    const orb = new THREE.LineLoop(circulo(cfg.orbita, 256), new THREE.LineDashedMaterial({
      color: PALETA, transparent: true, opacity: 0.16, dashSize: 6, gapSize: 9, depthWrite: false,
    }));
    orb.computeLineDistances();
    scene.add(orb);

    return {
      cfg, grupo, malla, halo,
      el: planetaEls[cfg.id],
      ang: (cfg.ang0 * Math.PI) / 180,
      escala: 1, hover: false,
    };
  });

  // ── LÍNEAS DE CONSTELACIÓN ──
  const lineasSol = cuerpos.map(() => {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]),
      new THREE.LineBasicMaterial({ color: PALETA, transparent: true, opacity: 0.28, depthWrite: false }));
    scene.add(l);
    return l;
  });
  const porId = Object.fromEntries(cuerpos.map(c => [c.cfg.id, c]));
  const anilloGeom = new THREE.BufferGeometry().setFromPoints(CADENA.map(() => new THREE.Vector3()));
  const anilloLinea = new THREE.LineLoop(anilloGeom, new THREE.LineDashedMaterial({
    color: PALETA, transparent: true, opacity: 0.22, dashSize: 4, gapSize: 8, depthWrite: false,
  }));
  scene.add(anilloLinea);

  // ── CINTURÓN DE ASTEROIDES ──
  const puntoTex = texturaGlow([[0, 'rgba(255,255,255,1)'], [0.5, 'rgba(255,255,255,0.8)'], [1, 'rgba(255,255,255,0)']]);
  const cinturon = new THREE.Group();
  scene.add(cinturon);
  [[420, 2.4, 0.45], [150, 4.6, 0.6]].forEach(([n, size, op]) => {
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 625 + Math.random() * 130;
      pos[i * 3]     = Math.cos(a) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    cinturon.add(new THREE.Points(g, new THREE.PointsMaterial({
      map: puntoTex, color: PALETA, size, sizeAttenuation: true, transparent: true,
      opacity: op, depthWrite: false,
    })));
  });

  // ── CÁMARA ──
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  window.addEventListener('mousemove', e => {
    mouse.x = (e.clientX / window.innerWidth)  * 2 - 1;
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  });

  let W = 1, H = 1, distBase = 1000, elevBase = 0.5, tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  function ajustar() {
    W = host.clientWidth || window.innerWidth;
    H = host.clientHeight || window.innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    const aspect = W / H;
    const retrato = aspect < 0.9;
    elevBase = retrato ? 0.9 : 0.5;
    const hf = 2 * Math.atan(tanV * aspect);
    const mitadX = retrato ? 590 : 680;                          // lo que tiene que entrar en horizontal
    const mitadY = 520 * Math.sin(elevBase) + 150;
    distBase = Math.max(mitadX / Math.tan(hf / 2), mitadY / tanV) + 180;
  }
  ajustar();
  new ResizeObserver(ajustar).observe(host);

  // Entrada: la cámara arranca más lejos y se acerca cuando aparece el sistema
  let entrada = 0, entrando = false;
  const sistema = document.getElementById('sistema-solar');
  new MutationObserver(() => {
    if (sistema.classList.contains('visible')) entrando = true;
  }).observe(sistema, { attributes: true, attributeFilter: ['class'] });
  if (sistema.classList.contains('visible')) entrando = true;

  // ── HOVER ──
  cuerpos.forEach(c => {
    c.el.addEventListener('mouseenter', () => { c.hover = true; });
    c.el.addEventListener('mouseleave', () => { c.hover = false; });
  });
  let solHover = false;
  solEl.addEventListener('mouseenter', () => { solHover = true; });
  solEl.addEventListener('mouseleave', () => { solHover = false; });

  // ── FOCO DE CÁMARA ──
  // enfocar(id) acerca la cámara al cuerpo ('sol' o el id de un planeta);
  // liberar() vuelve a la vista general. Ver window.Universo3D más abajo.
  const DURACION_FOCO = 1.3;   // segundos
  const camX = new THREE.Vector3(), camTarget = new THREE.Vector3();
  const foco = { activo: false, t: 0, cuerpo: null, resolver: null };
  const cuerpoFoco = id => {
    if (id === 'sol') return { pos: () => sol.position, rad: RADIO_SOL * 1.3, ang: Math.PI / 2 - 0.75 };
    const c = porId[id];
    if (!c) return null;
    return { pos: () => c.grupo.position, rad: c.cfg.rad, get ang() { return c.ang; }, planeta: c };
  };
  let puntosCb = null, normales = [];

  // Normales sobre la esfera, repartidas en un casquete que mira hacia la
  // cámara final del foco (espiral de Fibonacci), para que todos los puntos
  // queden en la cara visible del planeta
  function calcularNormales(n) {
    const a = foco.cuerpo.ang + 0.75;
    const vista = new THREE.Vector3(Math.cos(a) * 0.95, 0.28, Math.sin(a) * 0.95).normalize();
    const der = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), vista).normalize();
    const arr = new THREE.Vector3().crossVectors(vista, der).normalize();
    const MAX = THREE.MathUtils.degToRad(56);
    return Array.from({ length: n }, (_, i) => {
      const phi = Math.sqrt((i + 0.6) / (n + 0.2)) * MAX;
      const th  = i * 2.39996 + 0.7;
      return vista.clone().multiplyScalar(Math.cos(phi))
        .addScaledVector(der, Math.cos(th) * Math.sin(phi))
        .addScaledVector(arr, Math.sin(th) * Math.sin(phi));
    });
  }

  window.Universo3D = {
    // Acerca la cámara al cuerpo ('sol' o id de planeta). Devuelve una promesa
    // que se resuelve cuando la cámara llegó.
    enfocar(id) {
      const cf = cuerpoFoco(id);
      if (!cf) return Promise.resolve();
      cuerpos.forEach(c => { c.hover = false; });
      foco.cuerpo = cf;
      foco.activo = true;
      return new Promise(res => { foco.resolver = res; });
    },
    liberar() { foco.activo = false; foco.resolver = null; puntosCb = null; },
    // Pide n puntos sobre el planeta enfocado. cb se llama cada frame con
    // { cx, cy, rPx, puntos: [{ x, y, visible }] } en píxeles de pantalla.
    // configurarFoco(0) o con cb nulo lo apaga.
    configurarFoco(n, cb) {
      puntosCb = n && cb && foco.cuerpo ? cb : null;
      normales = puntosCb ? calcularNormales(n) : [];
    },
  };

  // ── LOOP ──
  const v = new THREE.Vector3();
  const reloj = new THREE.Clock();
  let t = 0, glowK = 1;

  function proyectarPx(pos) {
    const q = pos.clone().project(camera);
    return { x: (q.x * 0.5 + 0.5) * W, y: (-q.y * 0.5 + 0.5) * H };
  }

  function proyectar(el, pos, radio, escala, minD) {
    v.copy(pos).project(camera);
    const x = (v.x * 0.5 + 0.5) * W;
    const y = (-v.y * 0.5 + 0.5) * H;
    const dist = camera.position.distanceTo(pos);
    const pxUnidad = (H / 2) / (tanV * dist);
    const d = Math.max(2 * radio * escala * pxUnidad, minD);
    el.style.setProperty('--x', x.toFixed(1) + 'px');
    el.style.setProperty('--y', y.toFixed(1) + 'px');
    el.style.setProperty('--d', d.toFixed(1) + 'px');
    el.style.zIndex = Math.round(10000 - dist);
  }

  function frame() {
    requestAnimationFrame(frame);
    const dtReal = reloj.getDelta();
    const dt = Math.min(dtReal, 0.1);
    t += dt;
    if (entrando) entrada = Math.min(1, entrada + dt / 2.2);
    const ease = 1 - Math.pow(1 - entrada, 3);

    // Cámara con un leve paralaje según el mouse
    mouse.sx += (mouse.x - mouse.sx) * 0.04;
    mouse.sy += (mouse.y - mouse.sy) * 0.04;
    const dist = distBase * (1.35 - 0.35 * ease);
    const elev = elevBase - mouse.sy * 0.06 + (1 - ease) * 0.25;
    const azim = mouse.sx * 0.16;
    camX.set(
      Math.sin(azim) * Math.cos(elev) * dist,
      Math.sin(elev) * dist,
      Math.cos(azim) * Math.cos(elev) * dist
    );
    camTarget.set(0, 0, 0);

    // Foco: la cámara viaja alrededor del sistema (como si éste rotara) hasta
    // quedar cerca del cuerpo elegido, y mira hacia él. Se interpola en
    // coordenadas cilíndricas alrededor del sol para no atravesarlo.
    const objetivo = foco.activo ? 1 : 0;
    foco.t += Math.sign(objetivo - foco.t) * Math.min(Math.abs(objetivo - foco.t), Math.min(dtReal, 0.5) / DURACION_FOCO);
    if (foco.t > 0 && foco.cuerpo) {
      const k = foco.t * foco.t * (3 - 2 * foco.t);
      const cp = foco.cuerpo.pos();
      const r  = foco.cuerpo.rad;
      const d  = r * 8.5;
      const ang = foco.cuerpo.ang + 0.75;             // se mira desde un costado: queda iluminado, con el sol de lado
      const cerca = v.set(
        cp.x + Math.cos(ang) * d * 0.95,
        d * 0.28,
        cp.z + Math.sin(ang) * d * 0.95
      );
      const a0 = Math.atan2(camX.x, camX.z), a1 = Math.atan2(cerca.x, cerca.z);
      let da = a1 - a0;
      da = Math.atan2(Math.sin(da), Math.cos(da));    // camino angular más corto
      const rh = Math.hypot(camX.x, camX.z) * (1 - k) + Math.hypot(cerca.x, cerca.z) * k;
      const a  = a0 + da * k;
      camX.set(Math.sin(a) * rh, camX.y * (1 - k) + cerca.y * k, Math.cos(a) * rh);
      camTarget.set(cp.x * k, cp.y * k, cp.z * k);
    }
    camera.position.copy(camX);
    luzFoco.position.copy(camX).add(new THREE.Vector3(-120, 160, 0));
    luzFoco.target.position.copy(camTarget);
    luzFoco.intensity = foco.t * foco.t * 2.4;
    camera.lookAt(camTarget);
    camera.updateMatrixWorld();

    if (foco.activo && foco.t >= 1) {
      if (foco.resolver) { foco.resolver(); foco.resolver = null; }
      if (puntosCb) {
        const cp = foco.cuerpo.pos(), rad = foco.cuerpo.rad;
        const haciaCam = camera.position.clone().sub(cp).normalize();
        const centro = proyectarPx(cp);
        const pxUnidad = (H / 2) / (tanV * camera.position.distanceTo(cp));
        puntosCb({
          cx: centro.x, cy: centro.y, rPx: rad * pxUnidad,
          puntos: normales.map(nv => {
            const q = proyectarPx(cp.clone().addScaledVector(nv, rad * 1.01));
            return { x: q.x, y: q.y, visible: nv.dot(haciaCam) > 0.12 };
          }),
        });
      }
    }

    // Sol
    esferaSol.rotation.y += dt * 0.05;
    aroA.rotation.y += dt * 0.05;
    aroB.rotation.y -= dt * 0.08;
    aroC.rotation.y += dt * 0.03;
    glowK += ((solHover ? 1.25 : 1) - glowK) * 0.1;
    const pulso = 1 + Math.sin(t * 1.4) * 0.025;
    glowA.scale.setScalar(RADIO_SOL * 5.2 * pulso * glowK);
    glowB.scale.setScalar(RADIO_SOL * 9.5 * glowK);

    cinturon.rotation.y += dt * 0.006;

    // Planetas
    cuerpos.forEach(c => {
      if (!c.hover && !(foco.activo && foco.cuerpo?.planeta === c)) c.ang += c.cfg.vel * dt;   // se frenan al apuntarlos o al enfocarlos
      c.grupo.position.set(Math.cos(c.ang) * c.cfg.orbita, 0, Math.sin(c.ang) * c.cfg.orbita);
      if (!(foco.activo && foco.cuerpo?.planeta === c)) c.malla.rotation.y += c.cfg.rot * dt;
      c.escala += ((c.hover ? 1.35 : 1) - c.escala) * 0.14;
      c.grupo.scale.setScalar(c.escala);
      c.halo.material.uniforms.k.value += ((c.hover ? 1.6 : 0.75) - c.halo.material.uniforms.k.value) * 0.14;
    });

    // Líneas sol → planeta
    cuerpos.forEach((c, i) => {
      const p = c.grupo.position;
      const dir = p.clone().normalize();
      const a = dir.clone().multiplyScalar(RADIO_SOL * 1.08);
      const attr = lineasSol[i].geometry.attributes.position;
      attr.setXYZ(0, a.x, a.y, a.z);
      attr.setXYZ(1, p.x - dir.x * c.cfg.rad * 1.3, 0, p.z - dir.z * c.cfg.rad * 1.3);
      attr.needsUpdate = true;
    });
    // Anillo de constelación entre planetas
    const aAttr = anilloGeom.attributes.position;
    CADENA.forEach((id, i) => {
      const p = porId[id].grupo.position;
      aAttr.setXYZ(i, p.x, p.y, p.z);
    });
    aAttr.needsUpdate = true;
    anilloLinea.computeLineDistances();

    // Zonas de click / etiquetas
    proyectar(solEl, sol.position, RADIO_SOL, 1, 60);
    cuerpos.forEach(c => proyectar(c.el, c.grupo.position, c.cfg.rad, c.escala * 1.25, 46));
    // La etiqueta cae debajo del planeta: si ahí está el sol, se oculta para no pisarlo
    const sx = parseFloat(solEl.style.getPropertyValue('--x')), sy = parseFloat(solEl.style.getPropertyValue('--y'));
    const sr = parseFloat(solEl.style.getPropertyValue('--d')) / 2;
    cuerpos.forEach(c => {
      const d = parseFloat(c.el.style.getPropertyValue('--d'));
      const lx = parseFloat(c.el.style.getPropertyValue('--x'));
      const ly = parseFloat(c.el.style.getPropertyValue('--y')) + d / 2 + 14;
      c.el.classList.toggle('tapada', Math.hypot(lx - sx, ly - sy) < sr + 26);
    });

    renderer.render(scene, camera);
  }
  frame();
}
