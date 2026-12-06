// demolab: animaciones y textos de la página (app/static/index.html). Sin dependencias externas.
const ES = {
  live:'En producción', by:'Hecho por <b>Antonio</b> · DevOps', k8s:'Clúster de Kubernetes · k3s', pause:'Pausa', play:'Reanudar',
  h1:'Despliegue de un sistema web con <span>Kubernetes híbrido</span>',
  lead:'Una app, dos máquinas: una Raspberry Pi en casa y un servidor en la nube. Todo automatizado, desde un git push hasta esta página.',
  served:'Esta página te la sirvió <b>{node}</b> · {place}', stackT:'Hecho con',
  rk8s:'Clúster k3s', rargo:'GitOps', rhelm:'Empaquetado', rdocker:'Contenedores', rgha:'CI/CD', rtrivy:'Escaneo de seguridad', rprom:'Métricas y alertas', rgraf:'Dashboards', ransible:'Automatización', rwg:'VPN privada', rcf:'Borde y HTTPS', rpi:'Nodo de casa',
  tab1:'Una visita', tab2:'Cómo llega un cambio', tab3:'Si una máquina falla', tab4:'Público y privado',
  s1:'Cada visita viaja por Cloudflare hasta el clúster, y responde una de las dos copias de la app: unas veces la de la nube, otras la de casa.',
  you:'Visitante', youS:'Un navegador en cualquier sitio', cfS:'HTTPS · oculta el servidor', trS:'La puerta del clúster', cloudS:'Nube · Ashburn (EE. UU.) · amd64', homeS:'Casa · Raspberry Pi · arm64',
  s2:'Nadie despliega a mano. Un cambio va de un git push a producción solo, y cada paso puede pararlo.',
  pushS:'Un cambio en el código', tests:'Tests', scan:'Escaneo', scanS:'Vulnerabilidades conocidas', sign:'Firma', signS:'Firma con cosign', reg:'Registro', argoS:'Git → clúster', rollS:'Pods, uno a uno',
  s3:'Hay una copia de la app en cada máquina. Mira qué pasa cuando una se cae (es una simulación).',
  inS:'Visitas entrantes', promS:'Lo vigila todo', toast:'🔴 CRÍTICA · TargetDown: una máquina dejó de responder. Con su runbook.',
  s4:'Solo esta demo es pública. Todo lo que sirve para operar y vigilar el clúster solo se alcanza por una VPN privada.',
  pub:'PÚBLICO · INTERNET', priv:'PRIVADO · SOLO VPN', anyone:'Cualquiera', anyoneS:'En internet', cfOnly:'La única entrada', demoS:'Esta página',
  grafS:'Dashboards', promS2:'Métricas y alertas', argoS2:'Despliegues', vpnS:'Portátil y móvil', fPlat:'La plataforma', fApp:'La app y su pipeline'
};
const INFO = {
 en: { you:['Visitor','A browser anywhere in the world. It only ever talks to Cloudflare, never directly to the servers.'],
  cf:['Cloudflare','Receives every visit, encrypts it with HTTPS and hides the real address of the servers. The servers only accept traffic that comes from Cloudflare.'],
  traefik:['Traefik','The front door of the cluster. It reads which site was requested and passes the visit to a healthy copy of the app.'],
  cloud:['vps-lab · cloud','A server in Ashburn (US), x86. It runs one copy of the app plus the monitoring.'],
  home:['devops-lab · home','A Raspberry Pi at home, ARM. It runs the "brain" of the cluster and another copy of the app, and talks to the cloud through an encrypted WireGuard tunnel.'],
  push:['git push','Everything starts with a change in Git. Git is the single source of truth: what is in the repository is what runs.'],
  tests:['Tests','GitHub Actions runs the tests on every change. If one fails, the change stops here.'],
  scan:['Vulnerability scan','Trivy checks the image for known security problems. A serious one stops the release.'],
  sign:['Signature','The image is signed with cosign, so anyone can verify it was built by this pipeline and not modified.'],
  registry:['Registry','The image is published for both x86 and ARM, so the same version runs in the cloud and on the Raspberry Pi.'],
  argo:['Argo CD','Watches the Git repository and applies it to the cluster. Nobody changes the cluster by hand; if someone does, Argo CD puts it back.'],
  rollout:['Rolling update','Kubernetes replaces the pods one by one and only removes an old one when the new one is ready. Visitors never notice.'],
  prom:['Prometheus','Collects metrics from every part of the cluster and fires alerts when something is wrong, for example when a machine stops answering.'],
  demo:['demolab','This page. The only thing published on the internet.'],
  grafana:['Grafana','Dashboards with the health of the app and the cluster. Private: from the internet it answers 403 Forbidden.'],
  vpn:['WireGuard VPN','An encrypted private network that joins the machines, the laptop and the phone. Management only happens through it.'] },
 es: { you:['Visitante','Un navegador en cualquier parte del mundo. Solo habla con Cloudflare, nunca directamente con los servidores.'],
  cf:['Cloudflare','Recibe cada visita, la cifra con HTTPS y oculta la dirección real de los servidores. Los servidores solo aceptan tráfico que venga de Cloudflare.'],
  traefik:['Traefik','La puerta del clúster. Mira qué web se pidió y pasa la visita a una copia sana de la app.'],
  cloud:['vps-lab · nube','Un servidor en Ashburn (EE. UU.), x86. Ejecuta una copia de la app y el monitoring.'],
  home:['devops-lab · casa','Una Raspberry Pi en casa, ARM. Ejecuta el "cerebro" del clúster y otra copia de la app, y habla con la nube por un túnel cifrado WireGuard.'],
  push:['git push','Todo empieza con un cambio en Git. Git es la única fuente de verdad: lo que está en el repositorio es lo que se ejecuta.'],
  tests:['Tests','GitHub Actions ejecuta los tests en cada cambio. Si uno falla, el cambio se queda aquí.'],
  scan:['Escaneo de vulnerabilidades','Trivy revisa la imagen en busca de problemas de seguridad conocidos. Uno grave para la publicación.'],
  sign:['Firma','La imagen se firma con cosign: cualquiera puede comprobar que la construyó este pipeline y que nadie la modificó.'],
  registry:['Registro','La imagen se publica para x86 y ARM, así la misma versión corre en la nube y en la Raspberry Pi.'],
  argo:['Argo CD','Vigila el repositorio de Git y lo aplica en el clúster. Nadie cambia el clúster a mano; si alguien lo hace, Argo CD lo devuelve a su sitio.'],
  rollout:['Actualización gradual','Kubernetes reemplaza los pods uno a uno y solo quita uno viejo cuando el nuevo está listo. Quien visita la web no lo nota.'],
  prom:['Prometheus','Recoge métricas de todo el clúster y lanza alertas cuando algo va mal, por ejemplo si una máquina deja de responder.'],
  demo:['demolab','Esta página. Lo único publicado en internet.'],
  grafana:['Grafana','Dashboards con la salud de la app y del clúster. Privado: desde internet responde 403 Forbidden.'],
  vpn:['VPN WireGuard','Una red privada cifrada que une las máquinas, el portátil y el móvil. La gestión solo se hace por ella.'] }
};
const DEF = { en:['Tap any block','Each block is a real piece of the project. Tap one to see what it does.'], es:['Pulsa cualquier bloque','Cada bloque es una pieza real del proyecto. Pulsa uno para ver qué hace.'] };
const CAP = {
 en: { s1:(n,w,ms)=>`Answered by <b>${n}</b> (${w}) in <b>${ms} ms</b>`, home:'home', cloud:'cloud',
   s2:['A developer pushes a change…','Tests pass ✓','No known vulnerabilities ✓','Image signed ✓','Published for amd64 + arm64 ✓','Argo CD sees the new version in Git…','Pods replaced one by one, no downtime ✓'],
   s3:['Both machines are serving.','The Raspberry Pi goes down…','Prometheus notices and alerts Telegram.','Every visit now goes to the cloud. Nobody notices.','The Pi is back and serves again.'],
   s4:['A visit to this page goes through Cloudflare ✓','Someone tries to open Grafana from the internet…','Blocked: 403 Forbidden. Only the VPN gets in.'] },
 es: { s1:(n,w,ms)=>`Respondió <b>${n}</b> (${w}) en <b>${ms} ms</b>`, home:'casa', cloud:'nube',
   s2:['Alguien sube un cambio…','Los tests pasan ✓','Sin vulnerabilidades conocidas ✓','Imagen firmada ✓','Publicada para amd64 + arm64 ✓','Argo CD ve la versión nueva en Git…','Pods reemplazados uno a uno, sin cortes ✓'],
   s3:['Las dos máquinas atienden.','La Raspberry Pi se cae…','Prometheus lo detecta y avisa por Telegram.','Todas las visitas van ahora a la nube. Nadie lo nota.','La Pi vuelve y atiende otra vez.'],
   s4:['Una visita a esta página pasa por Cloudflare ✓','Alguien intenta abrir Grafana desde internet…','Bloqueado: 403 Forbidden. Solo entra la VPN.'] }
};
let lang = 'en', paused = false, active = 0;
const EN = {}; document.querySelectorAll('[data-t]').forEach(el => EN[el.dataset.t] = el.innerHTML);
const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// SLOW: ritmo general de las animaciones (1 = el original). Más alto = más calma para seguir el paso a paso
const SLOW = 1.15;
const sleep = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 400) : ms * SLOW));
async function waitPlay() { while (paused) await new Promise(r => setTimeout(r, 200)); }

// Nodo que sirvió la página: lo pone el servidor en <body data-node data-place>
const NODE = document.body.dataset.node || '', PLACE = document.body.dataset.place || '';
const PLACES = { en: { cloud: 'cloud', home: 'home' }, es: { cloud: 'nube', home: 'casa' } };
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function fill(v) { return v.replace('{node}', esc(NODE)).replace('{place}', esc((PLACES[lang] || PLACES.en)[PLACE] || PLACE)); }
function setLang(l) {
  lang = l; document.documentElement.lang = l;
  document.querySelectorAll('[data-t]').forEach(el => { const v = (l === 'es' ? ES : EN)[el.dataset.t]; if (v) el.innerHTML = fill(v); });
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  $('pause').textContent = paused ? (l === 'es' ? ES.play : 'Play') : (l === 'es' ? ES.pause : 'Pause');
  document.querySelectorAll('.info').forEach(b => b.innerHTML = `<h4>${DEF[l][0]}</h4><p>${DEF[l][1]}</p>`);
  try { localStorage.setItem('lang', l); } catch (e) {}
}
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));
$('pause').onclick = () => { paused = !paused; $('pause').setAttribute('aria-pressed', paused); $('app').classList.toggle('paused', paused); setLang(lang); };

document.querySelectorAll('.scene').forEach(sc => {
  const box = sc.querySelector('.info');
  sc.querySelectorAll('.node[data-info]').forEach(n => n.onclick = () => {
    sc.querySelectorAll('.node.sel').forEach(x => x.classList.remove('sel')); n.classList.add('sel');
    const [h, p] = INFO[lang][n.dataset.info]; box.innerHTML = `<h4>${h}</h4><p>${p}</p>`;
  });
});

// Conectores animados (curvas entre bloques, se recalculan al cambiar el tamaño)
const LINKS = {
  0: [['n-you','n-cf','#4dd8ff'],['n-cf','n-tr','#ff9a2e'],['n-tr','n-cloud','#2fffd6'],['n-tr','n-home','#c77dff']],
  1: [['p0','p1','#4dd8ff'],['p1','p2','#4dd8ff'],['p2','p3','#4dd8ff'],['p3','p4','#4dd8ff'],['p4','p5','#4dd8ff'],['p5','p6','#4dd8ff']],
  2: [['f-in','f-cloud','#2fffd6'],['f-in','f-home','#c77dff'],['f-cloud','f-prom','#ff5e3a'],['f-home','f-prom','#ff5e3a']],
  3: [['z-net','z-cf','#4dd8ff','nohead'],['z-cf','z-demo','#2fffd6','nohead']]
};
function anchor(stage, el, other) {
  const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), o = other.getBoundingClientRect();
  const cx = r.left - s.left + r.width / 2, cy = r.top - s.top + r.height / 2;
  const dx = (o.left + o.width / 2) - (r.left + r.width / 2), dy = (o.top + o.height / 2) - (r.top + r.height / 2);
  // Si un bloque está encima del otro (se solapan en horizontal), la línea sale por arriba/abajo;
  // si están lado a lado, por los costados. Si no, decide la dirección dominante.
  const xo = r.left < o.right && o.left < r.right, yo = r.top < o.bottom && o.top < r.bottom;
  const side = yo && !xo ? true : xo && !yo ? false : Math.abs(dx) > Math.abs(dy) * 0.6 && Math.abs(dx) > r.width / 2;
  if (side) return { x: cx + Math.sign(dx) * r.width / 2, y: cy, h: true };
  return { x: cx, y: cy + Math.sign(dy) * r.height / 2, h: false };
}
// Recorrido ortogonal con esquinas redondeadas (como los diagramas del repo)
function ortho(a, b, r = 14) {
  let pts;
  if (a.h) { const m = (a.x + b.x) / 2; pts = Math.abs(a.y - b.y) < 2 ? [[a.x, a.y], [b.x, b.y]] : [[a.x, a.y], [m, a.y], [m, b.y], [b.x, b.y]]; }
  else { const m = (a.y + b.y) / 2; pts = Math.abs(a.x - b.x) < 2 ? [[a.x, a.y], [b.x, b.y]] : [[a.x, a.y], [a.x, m], [b.x, m], [b.x, b.y]]; }
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const l1 = Math.hypot(x1 - x0, y1 - y0), l2 = Math.hypot(x2 - x1, y2 - y1), rr = Math.min(r, l1 / 2, l2 / 2);
    d += ` L${x1 - (x1 - x0) / l1 * rr},${y1 - (y1 - y0) / l1 * rr} Q${x1},${y1} ${x1 + (x2 - x1) / l2 * rr},${y1 + (y2 - y1) / l2 * rr}`;
  }
  const [lx, ly] = pts[pts.length - 1], [px, py] = pts[pts.length - 2];
  return { d: d + ` L${lx},${ly}`, end: [lx, ly], dir: Math.atan2(ly - py, lx - px) };
}
// Punta de flecha propia: siempre alineada con el último tramo, que es recto
function head(end, dir, color, size = 22) {
  const [x, y] = end, a = dir, w = size * .62;
  const p1 = [x, y], p2 = [x - size * Math.cos(a) + w * Math.sin(a), y - size * Math.sin(a) - w * Math.cos(a)], p3 = [x - size * Math.cos(a) - w * Math.sin(a), y - size * Math.sin(a) + w * Math.cos(a)];
  return `<polygon points="${p1} ${p2} ${p3}" fill="${color}"/>`;
}
const curve = (a, b) => ortho(a, b).d;
function drawWires(i) {
  const stage = $('st' + i), svg = stage.querySelector('.wires');
  svg.innerHTML = '<defs><filter id="glow" filterUnits="userSpaceOnUse" x="-50" y="-50" width="4000" height="4000"><feGaussianBlur stdDeviation="4.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
  LINKS[i].forEach(([f, t, c, opt]) => {
    const A = $(f), B = $(t); if (!A.offsetParent) return;
    const a = anchor(stage, A, B), b = anchor(stage, B, A);
    const gap = opt === 'nohead' ? 0 : 5, back = { x: b.x - gap * (a.h ? Math.sign(b.x - a.x) : 0), y: b.y - gap * (a.h ? 0 : Math.sign(b.y - a.y)), h: b.h };
    const o = ortho(a, back);
    svg.insertAdjacentHTML('beforeend', `<path class="base" id="w${f}-${t}" d="${o.d}" stroke="${c}"/><path class="flow" d="${o.d}" stroke="${c}"/>${opt === 'nohead' ? '' : head(o.end, o.dir, c)}`);
  });
}
const redraw = () => drawWires(active);
addEventListener('resize', redraw);

// Pulso de luz que recorre los conectores. Viaja DIBUJADO SOBRE la propia línea (un trazo corto
// que avanza con stroke-dashoffset), así que nunca salta: entra en el bloque, el bloque brilla y
// sale por el siguiente conector. Velocidad suave, con aceleración y frenado en cada tramo.
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function pulse(svg, path, rev, color, dur) {
  return new Promise(res => {
    const L = path.getTotalLength(), C = Math.max(26, Math.min(80, L * .55));
    const mk = (w, col, op) => { const q = document.createElementNS('http://www.w3.org/2000/svg', 'path'); q.setAttribute('d', path.getAttribute('d'));
      q.setAttribute('fill', 'none'); q.setAttribute('stroke', col); q.setAttribute('stroke-width', w); q.setAttribute('stroke-linecap', 'round');
      q.setAttribute('stroke-dasharray', `${C} ${L + C}`); q.setAttribute('stroke-dashoffset', rev ? -L : C); q.setAttribute('opacity', op); svg.appendChild(q); return q; };
    const from = rev ? -L : C, to = rev ? C : -L;
    const glow = mk(14, color, .95); glow.setAttribute('filter', 'url(#glow)');
    const core = mk(4, '#fff', .95);
    // Empieza oculto justo antes del inicio del tramo: sin esto, el primer frame lo mostraba al principio de la línea
    glow.setAttribute('stroke-dashoffset', from); core.setAttribute('stroke-dashoffset', from);
    let t0 = null, el = 0;
    function frame(ts) {
      if (paused) { t0 = null; return requestAnimationFrame(frame); }
      if (t0 === null) t0 = ts - el;
      el = ts - t0; const f = Math.min(el / dur, 1), o = from + (to - from) * ease(f);
      glow.setAttribute('stroke-dashoffset', o); core.setAttribute('stroke-dashoffset', o);
      if (f < 1) requestAnimationFrame(frame); else { glow.remove(); core.remove(); res(); }
    }
    requestAnimationFrame(frame);
  });
}
async function along(stage, ids, color, msPer = 650, flash = 'last') {
  const svg = stage.querySelector('.wires');
  for (let k = 0; k < ids.length - 1; k++) {
    const fwd = stage.querySelector(`[id="w${ids[k]}-${ids[k + 1]}"]`), back = stage.querySelector(`[id="w${ids[k + 1]}-${ids[k]}"]`);
    const path = fwd || back; if (!path) continue;
    if (!reduce) await pulse(svg, path, !fwd, color, Math.max(700, path.getTotalLength() * 4.6, msPer * .9) * SLOW);
    await waitPlay();
    const last = k === ids.length - 2, reached = document.getElementById(ids[k + 1]);
    if (reached && !reached.classList.contains('off') && (flash === 'all' || (flash === 'last' && last))) hit(reached);
    if (!last && !reduce) await sleep(msPer * .5);   // el bloque "procesa" antes de pasar al siguiente
  }
}
function hit(el) { clearTimeout(el._hitT); el.classList.add('hit'); el._hitT = setTimeout(() => el.classList.remove('hit'), 750); }
const cap = (i, html) => { $('cap' + i).innerHTML = html; };

// Bucles de cada escena (solo corre la activa)
const loops = {
  async 0(run) {
    const hist = document.createElement('span'); hist.className = 'hist';
    while (run()) {
      await waitPlay(); const home = Math.random() < .5, tgt = home ? 'n-home' : 'n-cloud';
      await along($('st0'), ['n-you', 'n-cf', 'n-tr', tgt], '#4dd8ff', 1200, 'all'); if (!run()) return;
      const you = $('n-you');
      await along($('st0'), [tgt, 'n-tr', 'n-cf', 'n-you'], home ? '#c77dff' : '#2fffd6', 800, 'none'); if (!run()) return;
      // Al llegar, el visitante se ilumina del color de la máquina que respondió y vuelve suave a su azul
      you.style.setProperty('--c', home ? 'var(--infra)' : 'var(--app)'); hit(you);
      setTimeout(() => you.style.setProperty('--c', 'var(--ext)'), 1500); if (!run()) return;
      const ms = home ? 40 + Math.round(Math.random() * 25) : 18 + Math.round(Math.random() * 15);
      const i = document.createElement('i'); i.style.background = home ? 'var(--infra)' : 'var(--app)'; hist.appendChild(i); while (hist.children.length > 12) hist.firstChild.remove();
      cap(0, CAP[lang].s1(home ? 'devops-lab' : 'vps-lab', home ? CAP[lang].home : CAP[lang].cloud, ms)); $('cap0').appendChild(hist);
      await sleep(1800);
    }
  },
  async 1(run) {
    let v = 1;
    while (run()) {
      const steps = [...document.querySelectorAll('#st1 .step')]; steps.forEach(s => s.classList.remove('done', 'run'));
      for (let k = 0; k < steps.length; k++) {
        await waitPlay(); if (!run()) return;
        if (k > 0) await along($('st1'), ['p' + (k - 1), 'p' + k], '#2fffd6', 750, 'none'); if (!run()) return;
        steps[k].classList.add('run'); cap(1, CAP[lang].s2[k]);
        await sleep(1150); steps[k].classList.remove('run'); steps[k].classList.add('done');
      }
      v++;
      for (const p of document.querySelectorAll('#pods .pod')) { await waitPlay(); p.style.opacity = .25; await sleep(800); p.textContent = p.textContent.replace(/v\d+/, 'v' + v); p.style.opacity = 1; }
      await sleep(2200);
    }
  },
  async 2(run) {
    while (run()) {
      $('f-home').classList.remove('off'); $('toast').classList.remove('show'); cap(2, CAP[lang].s3[0]);
      for (let k = 0; k < 2; k++) { await waitPlay(); if (!run()) return; const t = k ? 'f-home' : 'f-cloud'; await along($('st2'), ['f-in', t], k ? '#c77dff' : '#2fffd6'); }
      await sleep(600); cap(2, CAP[lang].s3[1]); $('f-home').classList.add('off'); await sleep(900);
      await along($('st2'), ['f-home', 'f-prom'], '#ff4d6d', 800); cap(2, CAP[lang].s3[2]); $('toast').classList.add('show'); await sleep(1600);
      cap(2, CAP[lang].s3[3]);
      for (let k = 0; k < 2; k++) { await waitPlay(); if (!run()) return; await along($('st2'), ['f-in', 'f-cloud'], '#2fffd6'); }
      await sleep(900); $('toast').classList.remove('show'); $('f-home').classList.remove('off'); cap(2, CAP[lang].s3[4]);
      await along($('st2'), ['f-in', 'f-home'], '#c77dff'); await sleep(2000);
    }
  },
  async 3(run) {
    while (run()) {
      await waitPlay(); if (!run()) return; cap(3, CAP[lang].s4[0]);
      await along($('st3'), ['z-net', 'z-cf', 'z-demo'], '#4dd8ff', 650, 'all'); await sleep(1100);
      cap(3, CAP[lang].s4[1]);
      const st = $('st3'), s = st.getBoundingClientRect(), a = $('z-net').getBoundingClientRect(), g = $('z-graf').getBoundingClientRect();
      const x1 = a.right - s.left, y1 = a.top - s.top + a.height / 2, x2 = g.left - s.left, y2 = g.top - s.top + g.height / 2;
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('id', 'wz-net-z-graf'); p.setAttribute('class', 'base'); p.setAttribute('stroke', '#ff4d6d'); p.setAttribute('stroke-dasharray', '8 10'); p.style.strokeWidth = '5';
      p.setAttribute('d', curve({ x: x1, y: y1, h: true }, { x: x2, y: y2, h: true })); st.querySelector('.wires').appendChild(p);
      p.id = 'wz-net-z-graf'; await along(st, ['z-net', 'z-graf'], '#ff4d6d', 1100);
      const m = document.createElement('div'); m.className = 'x403'; m.textContent = '403'; m.style.left = x2 + 'px'; m.style.top = y2 + 'px'; st.appendChild(m);
      cap(3, CAP[lang].s4[2]); await sleep(2200); m.remove(); p.remove(); await sleep(800);
    }
  }
};
let token = 0;
function start(i) {
  active = i; const my = ++token; drawWires(i);
  document.querySelectorAll('.x403').forEach(e => e.remove());
  loops[i](() => token === my && active === i);
}
const tabs = [...document.querySelectorAll('[role=tab]')];
tabs.forEach((x, i) => x.tabIndex = i ? -1 : 0);
tabs.forEach((t, i) => t.addEventListener('keydown', e => {
  const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (k === undefined) return; e.preventDefault(); const n = tabs[(k + tabs.length) % tabs.length]; n.focus(); n.click();
}));
tabs.forEach(t => t.onclick = () => {
  tabs.forEach(x => { x.setAttribute('aria-selected', x === t); x.tabIndex = x === t ? 0 : -1; });
  document.querySelectorAll('.scene').forEach(s => s.classList.toggle('on', s.dataset.i === t.dataset.scene));
  requestAnimationFrame(() => start(+t.dataset.scene));
});

// Cinta: se duplica para que gire sin cortes. Avanza sola; con el ratón encima se para,
// y la rueda (o arrastrar, en el móvil) la mueve a mano
const belt = $('belt'), beltBox = belt.parentElement;
belt.innerHTML += belt.innerHTML.replace(/data-t="/g, 'aria-hidden="true" data-t="');
let off = 0, vel = 0, hover = false, drag = null, last = performance.now();
const VMAX = 1.2, TAU = 500;   // velocidad máxima (px/ms) y tiempo de frenado (ms)
const half = () => belt.scrollWidth / 2;
function beltFrame(now) {
  const dt = Math.min(now - last, 50); last = now;
  if (!hover && !paused && !drag && !reduce) off -= dt * 0.045;
  if (vel && !drag) {
    off += vel * dt;
    vel *= Math.exp(-dt / TAU);   // frenado progresivo: pierde ~2/3 de la velocidad cada TAU ms
    if (Math.abs(vel) < 0.01) vel = 0;
  }
  const h = half(); if (h) { off %= h; if (off > 0) off -= h; }
  belt.style.transform = `translateX(${off}px)`; requestAnimationFrame(beltFrame);
}
requestAnimationFrame(beltFrame);
beltBox.addEventListener('mouseenter', () => hover = true);
beltBox.addEventListener('mouseleave', () => hover = false);
beltBox.addEventListener('wheel', e => { e.preventDefault(); const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; vel = Math.max(-VMAX, Math.min(VMAX, vel - Math.sign(d) * Math.min(Math.abs(d), 100) * 0.004)); }, { passive: false });
beltBox.addEventListener('pointerdown', e => { vel = 0; drag = { x: e.clientX, o: off }; beltBox.classList.add('drag'); beltBox.setPointerCapture(e.pointerId); });
beltBox.addEventListener('pointermove', e => { if (drag) off = drag.o + (e.clientX - drag.x); });
const endDrag = () => { drag = null; beltBox.classList.remove('drag'); };
beltBox.addEventListener('pointerup', endDrag); beltBox.addEventListener('pointercancel', endDrag);
setLang('en');
try { const l = localStorage.getItem('lang') || (navigator.language || '').slice(0, 2); if (l === 'es') setLang('es'); } catch (e) {}
requestAnimationFrame(() => start(0));
