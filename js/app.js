/* =========================================================
   DAVID #21 RACING · Maqueta navegable
   SPA con rutas hash (#/ruta) para que funcione en GitHub Pages.
   El estado de la demo se guarda en localStorage del navegador.
   ========================================================= */
(() => {
const D = window.D21;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const eur = (n, d = 0) => n.toLocaleString("es-ES", { minimumFractionDigits: d, maximumFractionDigits: d }) + " €";
const num = n => n.toLocaleString("es-ES");
const ph = (txt, lbl = "Dato a sustituir") => `<span class="ph" data-ph="${esc(lbl)}">${txt}</span>`;
const nota = html => `<div class="nota"><div><b>Cómo funcionará:</b> ${html}</div></div>`;

/* ---------- Estado persistente de la demo ---------- */
const KEY = "d21-maqueta";
const st = Object.assign({ lang: "es", aport: [], fan: null, carrito: {}, admin: false, cookies: null, marcas: true, moder: {}, fansExtra: [] }, JSON.parse(localStorage.getItem(KEY) || "{}"));
const save = () => localStorage.setItem(KEY, JSON.stringify(st));

/* ---------- Datos sintéticos (pagos de la campaña) ---------- */
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const comision = (imp, pas) => pas === "PayPal" ? imp * 0.029 + 0.35 : pas === "Bizum" ? imp * 0.005 + 0.1 : imp * 0.015 + 0.25;
const PAGOS = (() => {
  const r = rng(21), nom = ["María", "Antonio", "Lucía", "José", "Carmen", "Manuel", "Rocío", "Francisco", "Ana", "David", "Laura", "Javier", "Elena", "Pablo", "Isabel", "Sergio", "Pilar", "Rafael", "Marta", "Juan"];
  const ap = "GRMLSPDTVCBFNO", inicio = new Date("2026-11-07").getTime(), out = [];
  for (let i = 0; i < D.campana.base_participantes; i++) {
    const x = r(), t = x < .7 ? D.recompensas[0] : x < .88 ? D.recompensas[1] : x < .96 ? D.recompensas[2] : D.recompensas[3];
    const y = r(), pas = y < .6 ? "Tarjeta" : "PayPal";
    const dia = Math.min(29, Math.floor(Math.pow(r(), .7) * 30));
    const nombre = i < D.nombres.length ? D.nombres[i] : `${nom[Math.floor(r() * nom.length)]} ${ap[Math.floor(r() * ap.length)]}.`;
    out.push({ id: "P" + String(1000 + i), nombre, enMoto: nombre, rec: t.id, imp: t.precio, pas, fecha: new Date(inicio + dia * 864e5 + r() * 864e5), estado: i > D.campana.base_participantes - 12 ? "pend" : "ok", pago: i === 40 ? "devuelto" : "cobrado", demo: true });
  }
  return out;
})();
const todosPagos = () => [...PAGOS, ...st.aport.map(a => ({ ...a, fecha: new Date(a.fecha) }))];
const estadoNombre = p => st.moder[p.id] || p.estado;
const totales = () => {
  const ps = todosPagos().filter(p => p.pago !== "devuelto");
  const bruto = ps.reduce((s, p) => s + p.imp, 0), com = ps.reduce((s, p) => s + comision(p.imp, p.pas), 0);
  return { n: ps.length, bruto, com, neto: bruto - com, dev: todosPagos().filter(p => p.pago === "devuelto").length };
};

/* ---------- Idiomas (muestra: menú y textos clave) ---------- */
const T = {
  es: { cta: "Corre con David #21", inicio: "Inicio", piloto: "David #21", comp: "Competición", act: "Actualidad", spons: "Patrocinadores", team: "Team 21", contacto: "Contacto",
    h1a: "Road to", h1b: "MotoGP", hlead: "Tengo un sueño y gasolina en las venas. En 2027 quiero llevar tu nombre conmigo en cada curva. ¿Corres conmigo?", participa: "Participa ahora", conoce: "Conoce a David" },
  en: { cta: "Ride with David #21", inicio: "Home", piloto: "David #21", comp: "Racing", act: "News", spons: "Sponsors", team: "Team 21", contacto: "Contact",
    h1a: "Road to", h1b: "MotoGP", hlead: "I have a dream and fuel in my veins. In 2027 I want to carry your name with me through every corner. Will you ride with me?", participa: "Join now", conoce: "Meet David" }
};
const t = k => (T[st.lang] || T.es)[k] || T.es[k];

const MENU = [
  ["inicio", "#/", []],
  ["piloto", "#/piloto", [["Biografía", "#/piloto"], ["Trayectoria", "#/piloto?s=trayectoria"], ["Palmarés", "#/piloto?s=palmares"], ["Valores", "#/piloto?s=valores"]]],
  ["comp", "#/competicion", [["Próxima carrera", "#/competicion"], ["Calendario", "#/competicion?tab=cal"], ["Resultados", "#/competicion?tab=res"], ["Clasificación", "#/competicion?tab=cla"]]],
  ["act", "#/actualidad", [["Noticias", "#/actualidad?cat=Noticias"], ["Fotografías", "#/actualidad?s=galeria"], ["Vídeos · David TV", "#/actualidad?s=tv"], ["Entrevistas", "#/actualidad?cat=Entrevistas"]]],
  ["spons", "#/patrocinadores", [["Sponsors oficiales", "#/patrocinadores"], ["Comercios", "#/patrocinadores?s=comercios"], ["Dossier comercial", "#/patrocinadores?s=dossier"], ["Contacto empresas", "#/patrocinadores?s=contacto-emp"], ["Proyecto social", "#/social"], ["Tienda", "#/tienda"]]],
  ["team", "#/team21", [["Hazte socio (gratis)", "#/team21"], ["Mi área / carnet", "#/area"], ["Eventos y sorteos", "#/team21?s=eventos"]]],
  ["contacto", "#/contacto", [["Formulario", "#/contacto"], ["Prensa", "#/contacto?s=prensa"], ["Redes sociales", "#/contacto?s=redes"]]]
];
function pintaMenu(ruta) {
  $("#nav").innerHTML = MENU.map(([k, h, sub]) => {
    const act = (h === "#/" && ruta === "") || (h !== "#/" && ("#/" + ruta).startsWith(h));
    return `<div><a href="${h}" class="${act ? "act" : ""}">${t(k)}</a>${sub.length ? `<div class="sub">${sub.map(([n, l]) => `<a href="${l}">${n}</a>`).join("")}</div>` : ""}</div>`;
  }).join("");
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  $$(".lang button").forEach(b => b.classList.toggle("act", b.dataset.lang === st.lang));
  const nc = Object.values(st.carrito).reduce((a, b) => a + b, 0), n = $("#btn-carrito .n");
  n.textContent = nc; n.classList.toggle("oculto", !nc);
  $("#btn-user").href = st.fan ? "#/area" : "#/team21";
}

/* ---------- Utilidades UI ---------- */
let toastT;
function toast(m) { const e = $("#toast"); e.textContent = m; e.classList.add("ver"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("ver"), 3200); }
function modal(html, cls = "") { $("#modal-c").innerHTML = html; $("#modal .caja-m").className = "caja-m " + cls; $("#modal").classList.add("abierto"); }
function cierraModal() { $("#modal").classList.remove("abierto"); }
$("#modal").addEventListener("click", e => { if (e.target.id === "modal" || e.target.closest(".cerrar")) cierraModal(); });
document.addEventListener("keydown", e => e.key === "Escape" && cierraModal());

function qr(seed) {
  const r = rng([...String(seed)].reduce((a, c) => a + c.charCodeAt(0), 7)); let h = "";
  for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) {
    const f = (a, b) => x >= a && x < a + 3 && y >= b && y < b + 3;
    const finder = f(0, 0) || f(8, 0) || f(0, 8);
    h += `<i class="${finder ? ((x % 8 === 1 && y % 8 === 1) ? "b" : "") : (r() > .5 ? "b" : "")}"></i>`;
  }
  return `<div class="qr" title="QR simulado">${h}</div>`;
}
const carnet = f => `<div class="carnet">
  <div class="c-top"><div class="disp">Team 21<small>OFFICIAL FAN CLUB</small></div><div class="disp" style="font-size:34px">#21</div></div>
  <div class="c-bot"><div><div class="c-nom">${esc(f.nombre)} ${esc(f.apellidos)}</div><div class="c-num">SOCIO ${esc(f.num)}</div><div style="font-size:11px;opacity:.8;margin-top:4px">Miembro desde ${esc(f.alta)}</div></div>${qr(f.num)}</div></div>`;

function cuentaAtras(fecha) { return `<div class="cuenta" data-cuenta="${fecha}"><div><b>--</b><span>días</span></div><div><b>--</b><span>horas</span></div><div><b>--</b><span>min</span></div><div><b>--</b><span>seg</span></div></div>`; }
let timers = [];
function arrancaCuentas() {
  const tick = () => $$("[data-cuenta]").forEach(c => {
    let s = Math.max(0, (new Date(c.dataset.cuenta) - Date.now()) / 1000);
    const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), Math.floor(s % 60)];
    $$("b", c).forEach((b, i) => b.textContent = String(v[i]).padStart(2, "0"));
  });
  tick(); timers.push(setInterval(tick, 1000));
}
function contadores() {
  $$("[data-cont]").forEach(e => {
    const fin = +e.dataset.cont, suf = e.dataset.suf || "", t0 = performance.now();
    const paso = now => { const p = Math.min(1, (now - t0) / 1600), v = Math.round(fin * (1 - Math.pow(1 - p, 3))); e.textContent = num(v) + suf; if (p < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso);
  });
  setTimeout(() => $$(".barra i[data-w]").forEach(b => b.style.width = b.dataset.w + "%"), 100);
}
function revela() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".rev").forEach(e => io.observe(e));
}
const pagHero = (kicker, titulo, img = "", migas = "") => `<section class="pag-hero">${img ? `<div class="bg" style="background-image:url(${img})"></div>` : ""}<div class="wrap"><div class="migas"><a href="#/">Inicio</a> / ${migas || kicker}</div><div class="kicker">${kicker}</div><h1>${titulo}</h1></div></section>`;

/* ---------- Bloques reutilizables ---------- */
function bloqueCampana() {
  const tt = totales(), pct = Math.min(100, tt.bruto / D.campana.objetivo * 100);
  const nombres = todosPagos().filter(p => estadoNombre(p) === "ok").slice(0, 90).map(p => esc(p.enMoto));
  return `<section class="sec campana" id="campana"><div class="wrap gr">
    <div class="rev">
      <div class="kicker">01 · Campaña de financiación</div>
      <h2 style="margin-top:14px">1.000 nombres.<span class="xl">Un sueño.</span></h2>
      <div class="precio-tag">Tu nombre en la moto por <b>21 €</b></div>
      <p class="lead" style="color:#d6d9f2">Cada nombre empuja a David un poco más cerca de la parrilla de 2027. Tu nombre viajará en el carenado de la #21 en todos los circuitos de la temporada.</p>
      <div class="progreso" style="margin:28px 0">
        <div style="display:flex;justify-content:space-between;font-weight:700"><span>Recaudado</span><span>${ph("Objetivo: " + eur(D.campana.objetivo), "Objetivo real")}</span></div>
        <div class="barra"><i data-w="${pct.toFixed(1)}"></i></div>
        <div class="cifras">
          <div><b data-cont="${Math.round(tt.bruto)}" data-suf=" €">0</b><span>recaudados</span></div>
          <div><b data-cont="${tt.n}">0</b><span>de ${num(D.campana.meta_nombres)} nombres</span></div>
          <div><b>${Math.round(pct)}%</b><span>del objetivo</span></div>
        </div>
      </div>
      <a href="#/corre" class="btn btn-rosa btn-xl">${t("participa")} →</a>
      ${nota("el contador lee en tiempo real los pagos confirmados por la pasarela (Stripe/PayPal vía webhook). Las cifras actuales son ficticias.")}
    </div>
    <div class="moto-nombres rev ph" data-ph="Render real de la moto con nombres"><img src="img/parrilla.jpg" alt="Moto #21 de David"><div class="capa">${nombres.map(n => `<span>${n}</span>`).join("")}</div></div>
  </div></section>`;
}
function bloqueProxima() {
  const p = D.proxima;
  return `<div class="proxima rev"><div class="img" style="background-image:url(${p.img})"></div><div class="info">
    <div class="kicker">Próxima carrera · ${p.ronda}</div>
    <h3 style="margin:12px 0 6px;font-size:44px">${ph(p.circuito, "Circuito real")}</h3>
    <div class="muted">${p.pais} · ${ph(new Date(p.fecha).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }), "Fecha real")}</div>
    ${cuentaAtras(p.fecha)}
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-azul btn-sm" data-directo>● Ver en directo</button><a href="#/competicion?tab=cal" class="btn btn-borde btn-sm">Calendario completo</a><button class="btn btn-borde btn-sm" data-ics>+ Añadir al calendario</button></div>
  </div></div>`;
}
const tarjNoticia = n => `<a href="#/noticia/${n.id}" class="card rev"><div class="im"><img src="${n.img}" alt="" loading="lazy"></div><div class="bd"><div style="display:flex;gap:10px;align-items:center"><span class="tag ${n.cat === "Noticias" ? "az" : ""}">${n.cat}</span><span class="fecha">${n.fecha}</span></div><h3>${esc(n.t)}</h3><p class="muted" style="font-size:15px">${esc(n.e)}</p></div></a>`;
const tarjVideo = v => `<div class="card hov rev" data-video="${esc(v.t)}" style="cursor:pointer"><div class="im"><img src="${v.img}" alt="" loading="lazy"><div class="play"><i></i></div><span class="dur">${v.d}</span></div><div class="bd"><span class="fecha">${v.tipo}</span><h3 style="font-size:21px">${esc(v.t)}</h3></div></div>`;
const logosSp = (arr, cls = "") => `<div class="logos ${cls}">${arr.map(s => `<a class="logo-sp ph" data-ph="Logo + enlace" href="#/patrocinadores">${esc(s)}</a>`).join("")}</div>`;

/* =========================================================
   PÁGINAS
   ========================================================= */
const P = {};

P.inicio = () => `
<section class="hero"><div class="lineas"></div><div class="gran21">21</div>
  <div class="foto"><img src="img/curva.jpg" alt="David #21 tumbando en el circuito de Jerez"></div>
  <div class="franja"></div>
  <span class="badge-video ph" data-ph="Vídeo real"><i></i> Aquí irá un vídeo de David en bucle</span>
  <div class="wrap cont">
    <div class="kicker">Jerez · ${ph("Categoría 2027", "Categoría real")}</div>
    <h1 style="margin-top:16px">${t("h1a")}<span class="l2">${t("h1b")}</span></h1>
    <p class="lead">${t("hlead")}</p>
    <div class="acc"><a href="#/corre" class="btn btn-rosa btn-xl">${t("cta")} →</a><a href="#/piloto" class="btn btn-borde btn-xl">${t("conoce")}</a></div>
    <div class="datos">
      <div><b data-cont="${totales().n}">0</b><span>Nombres ya en la moto</span></div>
      <div><b>#21</b><span>Dorsal</span></div>
      <div><b>${ph("3", "Dato real")}</b><span>Podios internacionales</span></div>
    </div>
  </div>
</section>
${bloqueCampana()}
<section class="sec"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">02 · En pista</div><h2>Próxima carrera</h2></div></div>
  ${bloqueProxima()}
</div></section>
<section class="sec sec-osc"><div class="wrap conoce">
  <div class="foto-marco rev"><img src="img/retrato.jpg" alt="Retrato de David" class="ph" data-ph="Foto oficial"><span class="num">#21</span></div>
  <div class="rev"><div class="kicker">03 · Conoce a David</div>
    <h2 style="margin:12px 0 20px">Hambre de <span class="txt-grad">podio</span></h2>
    <p class="lead">${ph("David es un joven piloto de Jerez de la Frontera que se ha abierto camino desde las minimotos hasta los campeonatos internacionales. Talento, trabajo y el casco del león como seña de identidad.", "Bio corta real")}</p>
    <div class="ficha"><div><span>Edad</span><b>${ph(D.piloto.edad, "Edad")}</b></div><div><span>Ciudad</span><b>Jerez</b></div><div><span>Moto</span><b>${ph(D.piloto.moto, "Moto")}</b></div><div><span>Equipo</span><b>${ph(D.piloto.equipo, "Equipo")}</b></div></div>
    <a href="#/piloto" class="btn btn-azul">Su historia →</a>
  </div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">04 · Actualidad</div><h2>Últimas noticias</h2></div><a href="#/actualidad" class="btn btn-borde btn-sm">Ver todas</a></div>
  <div class="grid g3">${D.noticias.slice(0, 3).map(tarjNoticia).join("")}</div>
</div></section>
<section class="sec sec-osc"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">05 · David TV</div><h2>Vídeos, reels y onboards</h2></div><a href="#/actualidad?s=tv" class="btn btn-borde btn-sm">Más vídeos</a></div>
  <div class="grid g4">${D.videos.map(tarjVideo).join("")}</div>
  ${nota("los vídeos se incrustan desde YouTube / Instagram; el gestor solo pega el enlace en el panel.")}
</div></section>
<section class="sec team"><div class="wrap gr">
  <div class="rev"><div class="kicker" style="color:#fff">06 · Official fan club</div><h2 style="margin:12px 0 18px">Únete al<br>Team 21</h2>
    <p class="lead" style="color:#e2e8ff">Registro gratuito. Carnet digital con número de socio, contenido exclusivo, sorteos y eventos con David.</p>
    <div style="display:flex;gap:12px;margin-top:28px;flex-wrap:wrap"><a href="#/team21" class="btn btn-blanco btn-xl">Hazme socio gratis</a></div></div>
  <div class="rev" style="display:flex;justify-content:center">${carnet(st.fan || { nombre: "Tu", apellidos: "nombre aquí", num: "T21-00001", alta: "2027" })}</div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">07 · Gracias</div><h2>Patrocinadores oficiales</h2></div><a href="#/patrocinadores" class="btn btn-borde btn-sm">Todos</a></div>
  ${logosSp([...D.patrocinadores.oficial, ...D.patrocinadores.oro])}
  <div class="sponsor-cta rev" style="margin-top:50px"><div><div class="kicker">08 · Empresas</div><h2 style="color:var(--asfalto);margin-top:8px">¿Quieres ser<br>patrocinador?</h2><p style="margin-top:12px;max-width:520px">Tu marca en la moto, el mono y las redes de un piloto con proyección internacional.</p></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><a href="#/patrocinadores?s=dossier" class="btn btn-azul">Ver dossier</a><a href="#/patrocinadores?s=contacto-emp" class="btn btn-rosa">Contactar</a></div></div>
</div></section>
<section class="sec sec-osc"><div class="wrap"><div class="social-bl rev">
  <div class="img" style="background-image:url(img/perfil.jpg)"></div>
  <div class="tx"><div class="kicker">09 · Proyecto social</div><h2 style="margin:12px 0 16px;font-size:52px">Educación vial<br>con Jerez</h2>
  <p class="muted">David visita colegios para enseñar seguridad vial a los más jóvenes: la velocidad, en el circuito.</p>
  <a href="#/social" class="btn btn-borde" style="margin-top:24px">Conoce el proyecto</a></div>
</div></div></section>`;

/* ---------- El piloto ---------- */
P.piloto = () => `${pagHero("El piloto", "David <span class='txt-grad'>#21</span>", "img/casco.jpg")}
<section class="sec"><div class="wrap conoce">
  <div class="foto-marco"><img src="img/perfil.jpg" alt="David de perfil" class="ph" data-ph="Foto oficial"><span class="num">#21</span></div>
  <div id="biografia"><div class="kicker">Biografía</div><h2 style="margin:12px 0 20px">Nacido en la tierra del motor</h2>
    <p class="lead ph" data-ph="Biografía real">Jerez de la Frontera respira motociclismo, y David creció escuchando el rugido del circuito. Con [X] años se subió a su primera minimoto y desde entonces no ha dejado de acelerar.</p>
    <p class="muted ph" data-ph="Biografía real" style="margin-top:16px">Texto de ejemplo: aquí irá la biografía completa, escrita por el equipo, con sus inicios, su familia, sus referentes y lo que significa para él el casco del león.</p>
    <div class="ficha">${[["Nombre", `${D.piloto.nombre} ${D.piloto.apellidos}`], ["Dorsal", "#21"], ["Edad", D.piloto.edad], ["Ciudad", D.piloto.ciudad], ["Moto", D.piloto.moto], ["Equipo", D.piloto.equipo], ["Categoría 2027", D.piloto.categoria], ["Casco", "HJC · diseño león"]].map(([a, b]) => `<div><span>${a}</span><b>${ph(esc(b), a)}</b></div>`).join("")}</div>
  </div>
</div></section>
<section class="sec sec-osc" id="trayectoria"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">Trayectoria</div><h2>De las minimotos al mundial</h2></div></div>
  <div class="timeline">${D.trayectoria.map(x => `<div class="it rev"><div class="an">${x.anio}</div><h3 style="font-size:26px;margin:4px 0">${x.t}</h3><p class="muted">${ph(x.d, "Texto real")}</p></div>`).join("")}</div>
</div></section>
<section class="sec" id="palmares"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">Palmarés</div><h2>Números que hablan</h2></div></div>
  <div class="grid g4">${D.palmares.map(p => `<div class="stat rev"><b data-cont="${p.n}">0</b><span class="muted">${p.t}</span></div>`).join("")}</div>
  ${nota("palmarés y estadísticas se editan desde Panel › Gestión deportiva › Palmarés. Cifras ficticias.")}
</div></section>
<section class="sec sec-osc" id="valores"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">Valores</div><h2>Lo que nos mueve</h2></div></div>
  <div class="grid g4 valores">${[["🦁", "Coraje", "El león del casco: no rendirse nunca."], ["🤝", "Equipo", "Nadie llega solo a MotoGP."], ["📚", "Esfuerzo", "Estudios y entrenamiento, cada día."], ["🏁", "Respeto", "En la pista y fuera de ella."]].map(([i, a, b]) => `<div class="card rev"><div class="bd"><div class="ico">${i}</div><h3>${a}</h3><p class="muted">${ph(b, "Texto real")}</p></div></div>`).join("")}</div>
  <div style="text-align:center;margin-top:60px"><a href="#/corre" class="btn btn-rosa btn-xl">Apoya a David →</a></div>
</div></section>`;

/* ---------- Competición ---------- */
P.competicion = q => {
  const tab = q.tab || "cal";
  return `${pagHero("Competición", "Temporada <span class='txt-grad'>2027</span>", "img/misano.jpg")}
<section class="sec"><div class="wrap">${bloqueProxima()}</div></section>
<section class="sec sec-osc" style="padding-top:60px"><div class="wrap">
  <div class="tabs" id="tabs-comp">${[["cal", "Calendario"], ["res", "Resultados"], ["cla", "Clasificación"]].map(([k, n]) => `<button data-tab="${k}" class="${tab === k ? "act" : ""}">${n}</button>`).join("")}</div>
  <div id="tab-cal" class="${tab === "cal" ? "" : "oculto"}"><div class="tabla-wrap"><table class="tabla"><thead><tr><th>Ronda</th><th>Fecha</th><th>Circuito</th><th>País</th><th>Estado</th></tr></thead><tbody>
    ${D.calendario.map(c => `<tr><td class="pos">R${c.r}</td><td>${c.fecha}</td><td><b>${c.circuito}</b></td><td>${c.pais}</td><td><span class="estado ${c.estado === "proxima" ? "e-prox" : "e-pend"}">${c.estado === "proxima" ? "Próxima" : "Por disputar"}</span></td></tr>`).join("")}
  </tbody></table></div></div>
  <div id="tab-res" class="${tab === "res" ? "" : "oculto"}"><div class="tabla-wrap"><table class="tabla"><thead><tr><th>Carrera</th><th>Fecha</th><th>Posición</th><th>Puntos</th><th>Vuelta rápida</th></tr></thead><tbody>
    ${D.resultados.map(r => `<tr><td><b>${r.carrera}</b></td><td>${r.fecha}</td><td class="pos ${r.pos <= 3 ? "rosa" : ""}">${r.pos <= 3 ? "🏆 " : ""}P${r.pos}</td><td>${r.pts}</td><td>${r.vr}</td></tr>`).join("")}
  </tbody></table></div></div>
  <div id="tab-cla" class="${tab === "cla" ? "" : "oculto"}"><div class="tabla-wrap"><table class="tabla"><thead><tr><th>Pos.</th><th>Piloto</th><th>País</th><th>Puntos</th></tr></thead><tbody>
    ${D.clasificacion.map(r => `<tr class="${r.yo ? "yo" : ""}"><td class="pos">${r.pos}</td><td>${r.piloto}</td><td>${r.pais}</td><td><b>${r.pts}</b></td></tr>`).join("")}
  </tbody></table></div></div>
  ${nota("calendario, resultados y clasificación se cargan desde el panel tras cada carrera (o se sincronizan con la web oficial del campeonato si ofrece datos). <b>Todos los datos de esta página son ficticios.</b>")}
</div></section>`;
};

/* ---------- Actualidad ---------- */
P.actualidad = q => {
  const cat = q.cat || "Todas", lista = D.noticias.filter(n => cat === "Todas" || n.cat === cat);
  return `${pagHero("Actualidad", "Noticias &amp; <span class='txt-grad'>David TV</span>", "img/rookies.jpg")}
<section class="sec"><div class="wrap">
  <div class="tabs">${["Todas", "Noticias", "Entrevistas", "Fotografías", "Vídeos"].map(c => `<a href="#/actualidad?cat=${c}"><button class="${c === cat ? "act" : ""}">${c}</button></a>`).join("")}</div>
  <div class="grid g3">${lista.length ? lista.map(tarjNoticia).join("") : `<p class="muted">No hay publicaciones en esta categoría.</p>`}</div>
  ${nota("las noticias se publican desde el panel (título, foto, texto, categoría, versión ES/EN). Contenido de ejemplo.")}
</div></section>
<section class="sec sec-osc" id="galeria"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">Fotografías</div><h2>Galería</h2></div><span class="muted">Pulsa una foto para ampliarla</span></div>
  <div class="galeria">${D.galeria.map(g => `<img src="${g}" alt="" data-zoom loading="lazy">`).join("")}</div>
</div></section>
<section class="sec" id="tv"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">David TV</div><h2>Vídeos</h2></div></div>
  <div class="grid g4">${D.videos.map(tarjVideo).join("")}</div>
</div></section>`;
};
P.noticia = q => {
  const n = D.noticias.find(x => x.id == q.id) || D.noticias[0];
  return `${pagHero(n.cat, esc(n.t), n.img, `<a href="#/actualidad">Actualidad</a> / ${n.cat}`)}
<section class="sec"><div class="wrap" style="max-width:860px">
  <div class="fecha" style="margin-bottom:20px">${n.fecha} · Por ${ph("Equipo David #21", "Autor")}</div>
  <img src="${n.img}" alt="" style="border-radius:var(--r);margin-bottom:30px">
  <p class="lead" style="color:#fff;max-width:none">${esc(n.e)}</p>
  <div class="ph" data-ph="Cuerpo de la noticia" style="margin-top:24px;display:grid;gap:16px;color:var(--gris)">
    <p>Aquí irá el cuerpo completo de la noticia, redactado desde el panel de contenidos con un editor de texto enriquecido (negritas, enlaces, fotos, vídeos incrustados y citas).</p>
    <blockquote style="border-left:4px solid var(--rosa);padding:6px 20px;font-family:var(--fd);font-style:italic;font-size:30px;color:#fff;text-transform:uppercase;line-height:1.1">“Cada curva la daré pensando en los que estáis detrás.”</blockquote>
    <p>Cada noticia tiene versión en español e inglés, URL propia para compartir en redes y aparece automáticamente en la home.</p>
  </div>
  <div style="display:flex;gap:10px;margin:34px 0;flex-wrap:wrap"><button class="btn btn-azul btn-sm" data-share>Compartir</button><a href="#/actualidad" class="btn btn-borde btn-sm">← Volver</a></div>
  <div class="caja" style="display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;border-color:var(--rosa)"><div><h3>¿Te gusta lo que lees?</h3><p class="muted">Pon tu nombre en la moto #21 por 21 €.</p></div><a href="#/corre" class="btn btn-rosa">Corre con David</a></div>
  <h3 style="margin:60px 0 20px">Más noticias</h3>
  <div class="grid g2">${D.noticias.filter(x => x.id !== n.id).slice(0, 2).map(tarjNoticia).join("")}</div>
</div></section>`;
};

/* ---------- CORRE CON DAVID #21 ---------- */
let wiz = { paso: 1, rec: "nombre", datos: {}, metodo: "Tarjeta" };
P.corre = q => {
  return `<section class="hero" style="min-height:auto;padding:80px 0 60px"><div class="lineas"></div><div class="gran21">21</div>
  <div class="foto"><img src="img/misano.jpg" alt=""></div><div class="franja"></div>
  <div class="wrap cont" style="padding:0 24px">
    <div class="kicker">Campaña oficial · Temporada 2027</div>
    <h1 style="margin-top:14px">Corre con<span class="l2">David #21</span></h1>
    <p class="lead">1.000 nombres. Un sueño. Pon tu nombre en la moto y acompaña a David en cada circuito de 2027.</p>
    <div class="acc"><a href="#/corre?s=participar" class="btn btn-rosa btn-xl">Quiero mi nombre en la moto</a><button class="btn btn-borde btn-xl" data-video="Vídeo de presentación de la campaña">▶ Ver vídeo</button></div>
    ${nota("los visitantes llegarán aquí directamente desde un <b>código QR</b> (carteles, circuito, comercios) y desde redes: la URL será corta, p. ej. <i>david21racing.com/corre</i>.")}
  </div></section>
${bloqueCampana()}
<section class="sec"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">El proyecto deportivo 2027</div><h2>¿Por qué te necesitamos?</h2></div></div>
  <div class="grid g3">${[["🏍", "La moto", "Material, motor, neumáticos y mantenimiento de toda la temporada."], ["✈", "Los viajes", "Desplazamientos a circuitos de toda Europa con el equipo."], ["🏋", "La preparación", "Entrenamiento físico, simulador y días de test."]].map(([i, a, b]) => `<div class="card rev"><div class="bd"><div style="font-size:38px">${i}</div><h3>${a}</h3><p class="muted">${b}</p><p style="font-family:var(--fd);font-size:28px;font-style:italic;font-weight:800" class="rosa">${ph("X.XXX €", "Presupuesto real")}</p></div></div>`).join("")}</div>
  ${nota("aquí irá el desglose real del presupuesto 2027. La transparencia aumenta mucho la participación.")}
</div></section>
<section class="sec sec-osc" id="participar"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">Participa en 3 pasos</div><h2>Elige tu aportación</h2></div></div>
  <div id="wizard">${pintaWizard()}</div>
</div></section>
<section class="sec" id="muro"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">Muro de nombres</div><h2>Ya corren con David</h2></div>
  <label class="campo" style="min-width:280px"><input id="busca-muro" placeholder="Busca tu nombre…"></label></div>
  <div class="muro" id="muro-lista">${pintaMuro("")}</div>
  ${nota("solo aparecen los nombres <b>aprobados</b> en el panel (moderación) y de personas que aceptaron publicarlo. Tu propia aportación aparece marcada en rosa mientras esté pendiente.")}
</div></section>
<section class="sec sec-osc"><div class="wrap" style="max-width:900px">
  <div class="cab-sec"><div><div class="kicker">Dudas</div><h2>Preguntas frecuentes</h2></div></div>
  ${[["¿Dónde irá mi nombre?", "En el carenado de la moto #21 durante toda la temporada 2027, junto al resto de participantes."], ["¿Puedo poner el nombre de otra persona?", "Sí, es un regalo perfecto. Recibirás el certificado para entregárselo."], ["¿Qué pasa si no se alcanza el objetivo?", "[Condición real pendiente de definir por el equipo y el asesor legal]"], ["¿Recibiré factura?", "[Pendiente de definir la fiscalidad de la campaña]"], ["¿Cómo pago?", "Tarjeta, Apple Pay / Google Pay, PayPal y, más adelante, Bizum."]].map(([p, r]) => `<details class="caja" style="margin-bottom:12px;padding:20px 24px"><summary style="cursor:pointer;font-weight:700;font-size:18px">${p}</summary><p class="muted" style="margin-top:10px">${r.startsWith("[") ? ph(r, "Respuesta legal") : r}</p></details>`).join("")}
</div></section>`;
};
function pintaMuro(f) {
  const ps = todosPagos().filter(p => estadoNombre(p) === "ok" || !p.demo).filter(p => p.enMoto.toLowerCase().includes(f.toLowerCase()));
  return ps.length ? ps.map(p => `<span class="${!p.demo ? "n" : p.imp >= 50 ? "box" : ""}" title="${!p.demo ? "Tu aportación (pendiente de moderación)" : ""}">${esc(p.enMoto)}${!p.demo ? " ★" : ""}</span>`).join("") : `<p class="muted">No encontramos ese nombre. ¿Aún no participas? <a href="#/corre?s=participar" class="rosa">Hazlo ahora</a></p>`;
}
function pintaWizard() {
  const r = D.recompensas.find(x => x.id === wiz.rec), pasos = ["Recompensa", "Tus datos", "Pago", "¡Confirmado!"];
  const cab = `<div class="pasos">${pasos.map((p, i) => `<div class="${i + 1 === wiz.paso ? "act" : i + 1 < wiz.paso ? "ok" : ""}">${i + 1}. ${p}</div>`).join("")}</div>`;
  if (wiz.paso === 1) return cab + `<div class="tiers">${D.recompensas.map(x => `<button class="tier ${x.id === wiz.rec ? "sel" : ""}" data-rec="${x.id}">${x.destacado ? `<span class="tag pop">El más elegido</span>` : ""}<div class="pr">${x.precio}<small>€</small></div><h3 style="font-size:24px">${x.titulo}</h3><p class="muted" style="font-size:14px">${x.desc}</p><ul>${x.incluye.map(i => `<li>${i}</li>`).join("")}</ul></button>`).join("")}</div>
    ${nota("las recompensas, sus precios y su stock se gestionan en Panel › Gestión de campaña. <b>Importes y packs de ejemplo, salvo el de 21 €.</b>")}
    <div style="text-align:right;margin-top:24px"><button class="btn btn-rosa btn-xl" data-paso="2">Continuar con ${r.precio} € →</button></div>`;
  if (wiz.paso === 2) { const d = wiz.datos; return cab + `<div class="grid g2" style="align-items:start"><form class="form caja" id="f-datos">
    <label class="campo">Nombre que irá en la moto * <input name="enMoto" maxlength="22" required value="${esc(d.enMoto || "")}" placeholder="Ej.: Familia García"><small class="muted">Máx. 22 caracteres. Se revisa antes de imprimir.</small></label>
    <div class="fila"><label class="campo">Tu nombre * <input name="nombre" required value="${esc(d.nombre || "")}"></label><label class="campo">Apellidos * <input name="apellidos" required value="${esc(d.apellidos || "")}"></label></div>
    <div class="fila"><label class="campo">Email * <input type="email" name="email" required value="${esc(d.email || "")}"></label><label class="campo">Teléfono <input name="tel" value="${esc(d.tel || "")}"></label></div>
    <div class="fila"><label class="campo">Localidad <input name="loc" value="${esc(d.loc || "")}"></label><label class="campo">País <select name="pais"><option>España</option><option>Portugal</option><option>Italia</option><option>Otro</option></select></label></div>
    <label class="check"><input type="checkbox" name="publico" checked> Quiero que mi nombre aparezca en el muro público de la web.</label>
    <label class="check"><input type="checkbox" name="regalo"> Es un regalo (el certificado irá a nombre de la persona de la moto).</label>
    <label class="check"><input type="checkbox" name="team" checked> Hacerme socio gratuito del Team 21 con este email.</label>
    <label class="check"><input type="checkbox" name="legal" required> He leído y acepto las <a href="#/legal/condiciones" target="_blank">condiciones de la campaña</a> y la <a href="#/legal/privacidad" target="_blank">política de privacidad</a>. *</label>
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><button type="button" class="btn btn-borde" data-paso="1">← Atrás</button><button class="btn btn-rosa">Ir al pago →</button></div>
  </form>
  <div class="moto-nombres" style="aspect-ratio:4/4.6"><img src="img/parrilla.jpg" alt=""><div class="capa">${todosPagos().slice(0, 70).map(p => `<span>${esc(p.enMoto)}</span>`).join("")}<span class="tu" id="prev-nombre">${esc(d.enMoto || "TU NOMBRE")}</span></div></div></div>
  ${nota("vista previa simulada. En producción se puede mostrar un render real del carenado con la posición aproximada del nombre.")}`; }
  if (wiz.paso === 3) { const c = comision(r.precio, wiz.metodo); return cab + `<div class="grid g2" style="align-items:start"><div class="caja">
    <h3 style="margin-bottom:18px">Método de pago</h3>
    <div class="metodos">${[["Tarjeta", "Visa · Mastercard · Apple/Google Pay"], ["PayPal", "Con tu cuenta PayPal"], ["Bizum", "Fase 2 · vía Redsys"]].map(([m, s]) => `<button class="metodo ${wiz.metodo === m ? "sel" : ""}" data-metodo="${m}">${m}<small>${s}</small></button>`).join("")}</div>
    <div class="ph" data-ph="Aquí se abrirá la pasarela real" style="margin-top:22px;padding:26px;border-radius:12px;background:var(--asfalto);text-align:center;color:var(--gris)">
      ${wiz.metodo === "Tarjeta" ? "🔒 Formulario seguro de Stripe Checkout<br><small>(número de tarjeta, caducidad, CVC · 3D Secure)</small>" : wiz.metodo === "PayPal" ? "🔒 Botón oficial de PayPal<br><small>(ventana emergente de PayPal)</small>" : "🔒 Redirección al TPV Redsys con Bizum<br><small>(confirmación en la app del banco)</small>"}
    </div>
    ${nota("<b>la maqueta no cobra nada.</b> En producción, al pulsar pagar se abre la pasarela; el pago se confirma por <b>webhook</b> en el servidor, que registra la aportación, suma el contador, genera el certificado PDF y envía el email.")}
    <div style="display:flex;justify-content:space-between;gap:10px;margin-top:20px;flex-wrap:wrap"><button class="btn btn-borde" data-paso="2">← Atrás</button><button class="btn btn-rosa btn-xl" id="pagar">Simular pago de ${r.precio} €</button></div>
  </div>
  <div class="caja"><h3 style="margin-bottom:14px">Resumen</h3>
    <div class="resumen"><span>${r.titulo}</span><b>${eur(r.precio)}</b></div>
    <div class="resumen"><span>Nombre en la moto</span><b class="rosa">${esc(wiz.datos.enMoto)}</b></div>
    <div class="resumen"><span>Participante</span><span>${esc(wiz.datos.nombre)} ${esc(wiz.datos.apellidos)}</span></div>
    <div class="resumen tot"><span>Total</span><span>${eur(r.precio)}</span></div>
    <p class="muted" style="font-size:12px;margin-top:10px">Visible solo en la maqueta → comisión estimada de ${wiz.metodo}: ${eur(c, 2)} · neto para el proyecto: ${eur(r.precio - c, 2)}</p>
  </div></div>`; }
  const a = st.aport[st.aport.length - 1] || {};
  return cab + `<div style="text-align:center;margin-bottom:40px"><div style="font-size:64px">🏁</div><h2>¡Ya corres con David, ${esc(a.nombreReal || "")}!</h2><p class="lead" style="margin:14px auto">Tu nombre <b class="rosa">${esc(a.enMoto)}</b> está registrado. Te hemos enviado un email con tu certificado.</p></div>
  <div class="grid g2" style="align-items:start">
    <div><div class="certificado" id="cert"><div class="kicker" style="justify-content:center;color:#ff2d8d">Certificado oficial · Temporada 2027</div><h2 style="margin-top:12px">Corre con David #21</h2><p style="margin-top:14px">Se certifica que</p><div class="nom">${esc(a.enMoto)}</div><p>forma parte de los 1.000 nombres que acompañan a David #21 en su camino a MotoGP.</p><p style="margin-top:10px;font-size:13px">Nº ${esc(a.id)} · ${new Date(a.fecha).toLocaleDateString("es-ES")}</p><div class="firma"><div>David #21</div><div>Team 21</div></div></div>
    <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap"><button class="btn btn-azul btn-sm" onclick="print()">Descargar / imprimir PDF</button><button class="btn btn-borde btn-sm" data-share>Compartir en redes</button></div></div>
    <div class="caja"><div class="fecha">VISTA PREVIA DEL EMAIL AUTOMÁTICO</div><hr style="border-color:var(--linea);margin:10px 0">
      <p style="font-size:14px"><b>De:</b> ${ph("hola@david21racing.com", "Email real")}<br><b>Para:</b> ${esc(a.email)}<br><b>Asunto:</b> ¡Gracias! Tu nombre ya corre con David #21 🏍</p>
      <div style="background:#fff;color:#111;border-radius:8px;padding:20px;margin-top:14px;font-size:14px"><div style="background:var(--grad);height:8px;margin:-20px -20px 16px;border-radius:8px 8px 0 0"></div>Hola ${esc(a.nombreReal)},<br><br>Gracias por unirte a <b>Corre con David #21</b>. Tu nombre <b>${esc(a.enMoto)}</b> irá en la moto durante toda la temporada 2027.<br><br>Adjuntamos tu certificado digital. ${a.team ? "Además ya eres socio del <b>Team 21</b>: entra en tu área personal para ver tu carnet." : ""}<br><br>¡Nos vemos en la pista!<br><b>David #21</b></div>
      ${nota("el email lo envía un servicio transaccional (Resend/Brevo) con el PDF adjunto, generado en el servidor.")}
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px"><a href="#/corre?s=muro" class="btn btn-rosa btn-sm">Ver el muro</a>${a.team ? `<a href="#/area" class="btn btn-borde btn-sm">Mi área Team 21</a>` : ""}<button class="btn btn-borde btn-sm" data-paso="1">Otra aportación</button></div>
    </div>
  </div>`;
}

/* ---------- TEAM 21 ---------- */
P.team21 = () => `${pagHero("Official fan club", "Team <span class='txt-grad'>21</span>", "img/parrilla.jpg")}
<section class="sec"><div class="wrap team-pg">
  <div class="grid g2" style="align-items:start;gap:50px">
    <div>
      <div class="kicker">Gratis · para siempre</div><h2 style="margin:12px 0 18px">Hazte socio</h2>
      <p class="lead">Únete a la comunidad oficial de David. Recibe tu carnet digital con número de socio y accede a ventajas exclusivas.</p>
      <div class="grid g2" style="margin:30px 0">${[["🪪", "Carnet digital", "Con tu nº de socio y QR"], ["🔒", "Contenido exclusivo", "Vídeos y fotos solo para socios"], ["🎁", "Sorteos", "Material firmado y visitas al box"], ["📅", "Eventos", "Quedadas y grada Team 21"], ["📰", "Newsletter", "Noticias antes que nadie"], ["🏷", "Promociones", "Descuentos en la tienda"]].map(([i, a, b]) => `<div class="caja" style="padding:18px"><div style="font-size:26px">${i}</div><b>${a}</b><div class="muted" style="font-size:14px">${b}</div></div>`).join("")}</div>
      <div style="display:flex;justify-content:center">${carnet(st.fan || { nombre: "Tu", apellidos: "nombre", num: "T21-0XXXX", alta: "2027" })}</div>
    </div>
    <div>${st.fan ? `<div class="caja" style="text-align:center"><h3>Ya eres socio, ${esc(st.fan.nombre)}</h3><p class="muted" style="margin:10px 0 20px">Nº ${esc(st.fan.num)}</p><a href="#/area" class="btn btn-rosa">Ir a mi área</a></div>` : `
      <div class="tabs"><button class="act" data-ft="reg">Registro</button><button data-ft="login">Ya soy socio</button></div>
      <form class="form caja" id="f-reg">
        <div class="fila"><label class="campo">Nombre * <input name="nombre" required></label><label class="campo">Apellidos * <input name="apellidos" required></label></div>
        <label class="campo">Correo electrónico * <input type="email" name="email" required></label>
        <div class="fila"><label class="campo">Localidad * <input name="loc" required></label><label class="campo">País * <select name="pais"><option>España</option><option>Portugal</option><option>Italia</option><option>Francia</option><option>Otro</option></select></label></div>
        <label class="campo">Fecha de nacimiento (opcional) <input type="date" name="nac" id="nac"></label>
        <div id="tutor" class="oculto caja" style="padding:16px;border-color:var(--ph)"><p style="font-size:14px;margin-bottom:10px">Eres menor de 14 años: necesitamos el consentimiento de tu padre, madre o tutor.</p><label class="campo">Email del tutor * <input type="email" name="tutor"></label></div>
        <label class="check"><input type="checkbox" name="news" checked> Quiero recibir la newsletter, eventos, sorteos y promociones del Team 21.</label>
        <label class="check"><input type="checkbox" required> Acepto la <a href="#/legal/privacidad" target="_blank">política de privacidad</a>. *</label>
        <button class="btn btn-rosa btn-xl">Unirme al Team 21</button>
        ${nota("en producción se envía un email de confirmación (doble opt-in) antes de activar la cuenta y el acceso es con enlace mágico por email o contraseña.")}
      </form>
      <form class="form caja oculto" id="f-login"><label class="campo">Correo electrónico <input type="email" name="email" required></label><button class="btn btn-azul">Enviarme enlace de acceso</button><p class="muted" style="font-size:13px">Demo: entra con cualquier email y se creará un socio de ejemplo.</p></form>`}
    </div>
  </div>
</div></section>
<section class="sec sec-osc" id="eventos"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">Comunidad</div><h2>Eventos y sorteos</h2></div></div>
  <div class="grid g3">${D.eventos.map(e => `<div class="card rev"><div class="bd"><div class="disp rosa" style="font-size:40px">${ph(e.f, "Fecha real")}</div><h3>${e.t}</h3><p class="muted">${e.d}</p><button class="btn btn-borde btn-sm" style="align-self:flex-start;margin-top:8px" data-apuntar="${esc(e.t)}">Apuntarme</button></div></div>`).join("")}</div>
</div></section>`;

function creaFan(d) {
  const n = 1000 + st.fansExtra.length + 1 + Math.floor(Math.random() * 400);
  st.fan = { nombre: d.nombre || "Fan", apellidos: d.apellidos || "", email: d.email, loc: d.loc || "", pais: d.pais || "España", num: "T21-" + String(n).padStart(5, "0"), alta: new Date().toLocaleDateString("es-ES", { month: "long", year: "numeric" }), news: !!d.news };
  st.fansExtra.push({ ...st.fan, fecha: new Date().toISOString() }); save();
}

/* ---------- Área privada ---------- */
P.area = q => {
  if (!st.fan) return `${pagHero("Área privada", "Mi Team 21")}<section class="sec"><div class="wrap" style="text-align:center"><p class="lead" style="margin:0 auto 24px">Necesitas ser socio para entrar.</p><a href="#/team21" class="btn btn-rosa">Hazte socio gratis</a></div></section>`;
  const tab = q.tab || "carnet", f = st.fan, mias = st.aport.filter(a => a.email === f.email || a.team);
  const tabs = [["carnet", "🪪 Mi carnet"], ["aport", "🏍 Mis aportaciones"], ["cert", "📜 Mis certificados"], ["excl", "🔒 Contenido exclusivo"], ["ev", "🎁 Eventos y sorteos"], ["datos", "⚙ Mis datos"]];
  let c = "";
  if (tab === "carnet") c = `<h2 style="margin-bottom:24px">Mi carnet</h2><div style="display:flex;gap:40px;flex-wrap:wrap;align-items:center">${carnet(f)}<div><p class="muted">Nº de socio</p><div class="disp" style="font-size:48px">${esc(f.num)}</div><div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap"><button class="btn btn-blanco btn-sm" data-wallet="Apple Wallet"> Añadir a Apple Wallet</button><button class="btn btn-borde btn-sm" data-wallet="Google Wallet">Añadir a Google Wallet</button></div></div></div>${nota("el QR identifica al socio en eventos y comercios colaboradores (descuentos). Wallet es opcional (fase 2).")}`;
  if (tab === "aport") c = `<h2 style="margin-bottom:24px">Mis aportaciones</h2>${mias.length ? `<div class="tabla-wrap"><table class="tabla"><thead><tr><th>Fecha</th><th>Recompensa</th><th>Nombre en la moto</th><th>Importe</th><th>Estado</th></tr></thead><tbody>${mias.map(a => `<tr><td>${new Date(a.fecha).toLocaleDateString("es-ES")}</td><td>${D.recompensas.find(r => r.id === a.rec).titulo}</td><td class="rosa"><b>${esc(a.enMoto)}</b></td><td>${eur(a.imp)}</td><td><span class="estado ${estadoNombre(a) === "ok" ? "e-ok" : estadoNombre(a) === "no" ? "e-no" : "e-pend"}">${estadoNombre(a) === "ok" ? "Aprobado" : estadoNombre(a) === "no" ? "Rechazado" : "En revisión"}</span></td></tr>`).join("")}</tbody></table></div>` : `<div class="caja"><p class="muted">Aún no has participado en la campaña.</p><a href="#/corre?s=participar" class="btn btn-rosa" style="margin-top:14px">Poner mi nombre en la moto</a></div>`}`;
  if (tab === "cert") c = `<h2 style="margin-bottom:24px">Mis certificados</h2>${mias.length ? `<div class="grid g2">${mias.map(a => `<div class="certificado" style="padding:26px"><h2 style="font-size:28px">Corre con David #21</h2><div class="nom" style="font-size:36px">${esc(a.enMoto)}</div><p style="font-size:12px">Nº ${esc(a.id)}</p></div>`).join("")}</div>` : `<p class="muted">Los certificados aparecerán aquí cuando participes en la campaña.</p>`}`;
  if (tab === "excl") c = `<h2 style="margin-bottom:24px">Contenido exclusivo</h2><div class="grid g3">${[["Vlog del box · Ronda 1", "img/parrilla.jpg"], ["Entreno físico con David", "img/perfil.jpg"], ["Fondos de pantalla del casco", "img/casco.jpg"]].map(([a, i]) => `<div class="card hov" data-video="${a}" style="cursor:pointer"><div class="im"><img src="${i}" alt=""><div class="play"><i></i></div></div><div class="bd"><span class="tag">Solo socios</span><h3 style="font-size:20px">${a}</h3></div></div>`).join("")}</div>${nota("el contenido marcado como «exclusivo» en el panel solo se muestra a socios con sesión iniciada.")}`;
  if (tab === "ev") c = `<h2 style="margin-bottom:24px">Eventos y sorteos</h2><div class="grid g2">${D.eventos.map(e => `<div class="caja"><div class="disp rosa" style="font-size:32px">${e.f}</div><h3 style="font-size:24px">${e.t}</h3><p class="muted">${e.d}</p><button class="btn btn-rosa btn-sm" style="margin-top:12px" data-apuntar="${esc(e.t)}">Participar</button></div>`).join("")}</div>${nota("cada sorteo necesita sus bases legales publicadas.")}`;
  if (tab === "datos") c = `<h2 style="margin-bottom:24px">Mis datos</h2><form class="form caja" id="f-misdatos" style="max-width:620px"><div class="fila"><label class="campo">Nombre <input name="nombre" value="${esc(f.nombre)}"></label><label class="campo">Apellidos <input name="apellidos" value="${esc(f.apellidos)}"></label></div><label class="campo">Email <input name="email" value="${esc(f.email)}"></label><label class="check"><input type="checkbox" name="news" ${f.news ? "checked" : ""}> Recibir newsletter</label><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-azul btn-sm">Guardar</button><button type="button" class="btn btn-borde btn-sm" data-exportar>Descargar mis datos</button><button type="button" class="btn btn-borde btn-sm" data-baja style="color:#ff7a7a">Darme de baja</button></div></form>${nota("derechos RGPD: acceso, rectificación, portabilidad (descarga) y supresión (baja).")}`;
  return `<section class="pag-hero" style="padding:50px 0 40px"><div class="wrap" style="display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap"><div><div class="kicker">Área privada · Team 21</div><h1 style="font-size:64px;margin-top:10px">Hola, ${esc(f.nombre)}</h1></div><button class="btn btn-borde btn-sm" data-logout>Cerrar sesión</button></div></section>
  <section class="sec" style="padding-top:50px"><div class="wrap panel-lay"><nav class="panel-nav">${tabs.map(([k, n]) => `<button data-go="#/area?tab=${k}" class="${tab === k ? "act" : ""}">${n}</button>`).join("")}</nav><div>${c}</div></div></section>`;
};

/* ---------- Patrocinadores ---------- */
P.patrocinadores = () => `${pagHero("Patrocinadores", "Los que <span class='txt-grad'>empujan</span>", "img/rookies.jpg")}
<section class="sec"><div class="wrap">
  <div class="kicker">Patrocinador principal</div><div style="margin:20px 0 50px">${logosSp(D.patrocinadores.oficial, "lg")}</div>
  <div class="kicker">Patrocinadores oro</div><div style="margin:20px 0 50px">${logosSp(D.patrocinadores.oro)}</div>
  <div class="kicker">Colaboradores técnicos</div><div style="margin-top:20px">${logosSp(D.patrocinadores.tecnico)}</div>
  ${nota("cada logo enlaza a la web del patrocinador. Se añaden y ordenan desde Panel › Gestión comercial. <b>Los patrocinadores reales deben sustituir estos huecos.</b>")}
</div></section>
<section class="sec sec-osc" id="comercios"><div class="wrap">
  <div class="cab-sec"><div><div class="kicker">Directorio</div><h2>Comercios colaboradores</h2></div>
  <div class="tabs" style="margin:0">${["Todos", ...new Set(D.patrocinadores.comercios.map(c => c.c))].map((c, i) => `<button data-filtro-com="${c}" class="${i ? "" : "act"}">${c}</button>`).join("")}</div></div>
  <div class="grid g3" id="lista-com">${D.patrocinadores.comercios.map(c => `<div class="card" data-cat="${c.c}"><div class="bd"><span class="tag az" style="align-self:flex-start">${c.c}</span><h3 class="ph" data-ph="Comercio real" style="font-size:24px">${c.n}</h3><p class="muted">📍 ${c.l} · Descuento para socios Team 21</p></div></div>`).join("")}</div>
  ${nota("los comercios que se adhieran muestran el cartel QR de la campaña en su local y ofrecen ventajas a los socios (fase 3).")}
</div></section>
<section class="sec" id="dossier"><div class="wrap"><div class="sponsor-cta"><div><div class="kicker">Dossier comercial 2027</div><h2 style="color:var(--asfalto);margin-top:8px">Tu marca<br>a 300 km/h</h2><ul style="margin-top:16px;padding-left:20px;line-height:1.9"><li>Visibilidad en moto, mono, casco y box</li><li>${ph("XX.XXX seguidores en redes", "Audiencia real")}</li><li>Retransmisión en ${ph("TV / streaming", "Medios reales")}</li><li>Acciones con el proyecto social en Jerez</li></ul></div>
  <div style="display:grid;gap:10px"><button class="btn btn-azul" data-dossier>Descargar dossier (PDF)</button><a href="#/patrocinadores?s=contacto-emp" class="btn btn-rosa">Solicitar reunión</a></div></div></div></section>
<section class="sec sec-osc" id="contacto-emp"><div class="wrap grid g2" style="align-items:start;gap:50px">
  <div><div class="kicker">Colaboraciones</div><h2 style="margin:12px 0 18px">Hablemos</h2><p class="lead">Patrocinio principal, técnico, de carrera o acciones puntuales. Te respondemos en 48 h.</p>
    <div class="grid g2" style="margin-top:30px">${[["Principal", "Desde " + ph("X.XXX €", "Tarifa")], ["Oro", "Desde " + ph("X.XXX €", "Tarifa")], ["Técnico", "Producto / servicio"], ["Por carrera", "Desde " + ph("XXX €", "Tarifa")]].map(([a, b]) => `<div class="caja" style="padding:18px"><b class="disp" style="font-size:24px">${a}</b><div class="muted">${b}</div></div>`).join("")}</div></div>
  <form class="form caja" data-form="empresas"><label class="campo">Empresa * <input required></label><div class="fila"><label class="campo">Persona de contacto * <input required></label><label class="campo">Cargo <input></label></div><div class="fila"><label class="campo">Email * <input type="email" required></label><label class="campo">Teléfono <input></label></div><label class="campo">Interés <select><option>Patrocinio principal</option><option>Patrocinio oro</option><option>Colaboración técnica</option><option>Comercio colaborador</option><option>Otro</option></select></label><label class="campo">Mensaje <textarea rows="4"></textarea></label><label class="check"><input type="checkbox" required> Acepto la <a href="#/legal/privacidad">política de privacidad</a>.</label><button class="btn btn-rosa">Enviar solicitud</button></form>
</div></section>`;

/* ---------- Proyecto social ---------- */
P.social = () => `${pagHero("Proyecto social", "Educación vial <span class='txt-grad'>con Jerez</span>", "img/perfil.jpg")}
<section class="sec"><div class="wrap grid g2" style="gap:50px;align-items:center">
  <div><div class="kicker">El compromiso</div><h2 style="margin:12px 0 18px">La velocidad, en el circuito</h2><p class="lead ph" data-ph="Texto real del proyecto">David quiere devolver a su ciudad parte del apoyo que recibe. Por eso visita colegios para hablar de seguridad vial, uso del casco y respeto en la carretera.</p></div>
  <img src="img/casco.jpg" alt="" style="border-radius:var(--r)">
</div></section>
<section class="sec sec-osc"><div class="wrap"><div class="grid g3">${[["🏫", "Colegios", ph("XX", "Dato real") + " centros visitados"], ["👦", "Alumnos", ph("X.XXX", "Dato real") + " niños y niñas"], ["🪖", "Actividades", "Charlas, circuito de educación vial y talleres de casco"]].map(([i, a, b]) => `<div class="stat rev"><div style="font-size:36px">${i}</div><h3>${a}</h3><p class="muted">${b}</p></div>`).join("")}</div></div></section>
<section class="sec"><div class="wrap grid g2" style="align-items:start;gap:50px">
  <div><div class="kicker">Colegios</div><h2 style="margin:12px 0 18px">¿Quieres que David visite tu centro?</h2><p class="muted">Rellena el formulario y el equipo te contactará para organizar la actividad.</p>${nota("las solicitudes llegan al panel (Gestión comercial › Contactos) y al email del equipo.")}</div>
  <form class="form caja" data-form="colegio"><label class="campo">Centro educativo * <input required></label><div class="fila"><label class="campo">Localidad * <input required></label><label class="campo">Nº de alumnos <input type="number"></label></div><label class="campo">Email de contacto * <input type="email" required></label><label class="campo">Fechas preferidas <input></label><label class="check"><input type="checkbox" required> Acepto la <a href="#/legal/privacidad">política de privacidad</a>.</label><button class="btn btn-rosa">Solicitar visita</button></form>
</div></section>`;

/* ---------- Tienda ---------- */
P.tienda = q => {
  const cat = q.cat || "Todo";
  return `${pagHero("Tienda oficial", "Viste el <span class='txt-grad'>#21</span>", "img/retrato.jpg")}
<section class="sec"><div class="wrap">
  <div class="cab-sec" style="margin-bottom:24px"><div class="tabs" style="margin:0">${["Todo", "Ropa", "Regalos", "Productos oficiales"].map(c => `<a href="#/tienda?cat=${c}"><button class="${c === cat ? "act" : ""}">${c}</button></a>`).join("")}</div><button class="btn btn-azul btn-sm" data-vercarrito>🛒 Ver carrito</button></div>
  <div class="grid g3">${D.productos.filter(p => cat === "Todo" || p.cat === cat).map(p => `<div class="card prod rev"><div class="im ph" data-ph="Foto de producto real"><img src="${p.img}" alt=""></div><div class="bd"><span class="fecha">${p.cat}</span><h3 style="font-size:24px">${p.t}</h3><div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto"><span class="pp">${ph(p.p + " €", "Precio")}</span><button class="btn btn-rosa btn-sm" data-add="${p.id}">Añadir</button></div></div></div>`).join("")}</div>
  ${nota("fase 3. Recomendado: impresión bajo demanda (sin stock) integrada con Stripe, o Shopify. Productos y precios de ejemplo.")}
</div></section>`;
};
function verCarrito() {
  const items = Object.entries(st.carrito).filter(([, n]) => n > 0).map(([id, n]) => ({ ...D.productos.find(p => p.id === id), n }));
  const tot = items.reduce((s, i) => s + i.p * i.n, 0);
  modal(`<h2 style="font-size:44px;margin-bottom:18px">Tu carrito</h2>${items.length ? items.map(i => `<div class="cart-line"><img src="${i.img}" alt=""><div style="flex:1"><b>${i.t}</b><div class="muted">${eur(i.p)}</div></div><div style="display:flex;gap:6px;align-items:center"><button class="mini-btn" data-menos="${i.id}">−</button><b>${i.n}</b><button class="mini-btn" data-add="${i.id}">+</button></div></div>`).join("") + `<div class="resumen tot" style="margin-top:14px"><span>Total</span><span>${eur(tot)}</span></div><p class="muted" style="font-size:13px">Envío calculado en el pago. Socios Team 21: ${ph("-10 %", "Descuento real")}.</p><button class="btn btn-rosa btn-xl" style="width:100%;margin-top:16px" data-checkout>Finalizar compra</button>` : `<p class="muted">El carrito está vacío.</p>`}`);
}

/* ---------- Contacto ---------- */
P.contacto = () => `${pagHero("Contacto", "Habla con el <span class='txt-grad'>equipo</span>", "img/parrilla.jpg")}
<section class="sec"><div class="wrap grid g2" style="gap:50px;align-items:start">
  <form class="form caja" data-form="contacto"><h3>Escríbenos</h3><div class="fila"><label class="campo">Nombre * <input required></label><label class="campo">Email * <input type="email" required></label></div><label class="campo">Motivo <select><option>Consulta general</option><option>Campaña Corre con David</option><option>Team 21</option><option>Patrocinio</option><option>Prensa</option><option>Tienda / pedido</option></select></label><label class="campo">Mensaje * <textarea rows="5" required></textarea></label><label class="check"><input type="checkbox" required> Acepto la <a href="#/legal/privacidad">política de privacidad</a>.</label><button class="btn btn-rosa">Enviar mensaje</button>${nota("protegido con antispam (Cloudflare Turnstile); el mensaje llega al email del equipo y queda registrado en el panel.")}</form>
  <div>
    <div class="caja" style="margin-bottom:20px"><div class="kicker">Contacto</div><p style="margin-top:12px">✉ ${ph("hola@david21racing.com", "Email real")}<br>📞 ${ph("+34 600 000 000", "Teléfono real")}<br>📍 Jerez de la Frontera, Cádiz</p></div>
    <div class="caja" id="prensa" style="margin-bottom:20px"><div class="kicker">Prensa</div><h3 style="margin:10px 0">Kit de prensa</h3><p class="muted">Fotos en alta resolución, logos, bio oficial y datos de la temporada.</p><p style="margin-top:10px">✉ ${ph("prensa@david21racing.com", "Email real")}</p><button class="btn btn-azul btn-sm" style="margin-top:14px" data-dossier="prensa">Descargar kit de prensa</button></div>
    <div class="caja" id="redes"><div class="kicker">Redes sociales</div><div class="grid g2" style="margin-top:14px">${[["Instagram", "@david21racing"], ["TikTok", "@david21racing"], ["YouTube", "David #21 TV"], ["X", "@david21racing"]].map(([r, u]) => `<a href="#/contacto?s=redes" class="caja" style="padding:14px" data-red="${r}"><b>${r}</b><div class="muted">${ph(u, "Usuario real")}</div></a>`).join("")}</div></div>
  </div>
</div></section>`;

/* ---------- Legal ---------- */
const LEGAL = {
  aviso: ["Aviso legal", ["Titular del sitio web", "Objeto", "Propiedad intelectual e industrial", "Responsabilidad", "Legislación aplicable"]],
  privacidad: ["Política de privacidad", ["Responsable del tratamiento", "Datos que tratamos (campaña, Team 21, contacto, tienda)", "Finalidades y base legal", "Menores de 14 años", "Conservación", "Destinatarios (pasarelas de pago, email, hosting)", "Derechos RGPD y cómo ejercerlos"]],
  cookies: ["Política de cookies", ["¿Qué son las cookies?", "Cookies técnicas (necesarias)", "Cookies de analítica (con consentimiento)", "Cómo cambiar tu configuración"]],
  condiciones: ["Condiciones de contratación", ["Organizador de la campaña", "Descripción de las recompensas", "Precio, impuestos y facturación", "Formas de pago", "Plazos de entrega de recompensas", "Derecho de desistimiento y devoluciones", "Moderación de nombres", "Qué ocurre si no se alcanza el objetivo"]]
};
P.legal = q => {
  const [tit, secs] = LEGAL[q.id] || LEGAL.aviso;
  return `${pagHero("Información legal", tit)}<section class="sec"><div class="wrap" style="max-width:860px">
    ${nota("textos legales <b>pendientes de redactar por un profesional</b> una vez definidos titularidad, fiscalidad y condiciones de la campaña. Aquí solo se muestra la estructura.")}
    ${q.id === "cookies" ? `<div class="caja" style="margin-bottom:30px"><h3 style="margin-bottom:12px">Tu configuración</h3><label class="check"><input type="checkbox" checked disabled> Técnicas (siempre activas)</label><label class="check" style="margin-top:8px"><input type="checkbox" id="ck-an" ${st.cookies === "todas" ? "checked" : ""}> Analítica</label><button class="btn btn-azul btn-sm" style="margin-top:14px" id="ck-guardar">Guardar preferencias</button></div>` : ""}
    ${secs.map((s, i) => `<h3 style="margin:34px 0 12px">${i + 1}. ${s}</h3><p class="muted ph" data-ph="Texto legal">[Texto legal pendiente.] Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>`).join("")}
    <div style="margin-top:40px;display:flex;gap:10px;flex-wrap:wrap">${Object.entries(LEGAL).map(([k, [n]]) => `<a href="#/legal/${k}" class="btn btn-borde btn-sm">${n}</a>`).join("")}</div>
  </div></section>`;
};

/* ---------- PANEL DE ADMINISTRACIÓN ---------- */
P.admin = q => {
  if (!st.admin) return `${pagHero("Zona privada", "Panel de <span class='txt-grad'>gestión</span>")}<section class="sec"><div class="wrap" style="max-width:480px"><form class="form caja" id="f-admin"><h3>Acceso responsables</h3><label class="campo">Usuario <input value="admin@david21racing.com"></label><label class="campo">Contraseña <input type="password" value="demo"></label><button class="btn btn-rosa">Entrar (demo)</button>${nota("en producción: acceso solo para responsables, con doble factor (2FA) y roles (administrador, editor de contenidos, gestor comercial).")}</form></div></section>`;
  const sec = q.tab || "resumen", tt = totales(), ps = todosPagos().sort((a, b) => b.fecha - a.fecha);
  const nav = [["Gestión económica", [["resumen", "📊 Resumen"], ["pagos", "💳 Pagos"]]], ["Gestión de campaña", [["part", "🏍 Participantes"], ["recomp", "🎁 Recompensas"], ["certs", "📜 Certificados"]]], ["Gestión de fans", [["fans", "👥 Fans"], ["comms", "✉ Comunicaciones"]]], ["Gestión deportiva", [["dep", "🏁 Calendario y resultados"]]], ["Contenidos", [["cont", "📰 Noticias y media"]]], ["Gestión comercial", [["com", "🤝 Patrocinadores y contactos"], ["merch", "👕 Merchandising"]]]];
  let c = "";
  if (sec === "resumen") {
    const dias = Array.from({ length: 30 }, (_, i) => { const d0 = new Date("2026-11-07").getTime() + i * 864e5; return ps.filter(p => p.fecha >= d0 && p.fecha < d0 + 864e5).reduce((s, p) => s + p.imp, 0); });
    const mx = Math.max(...dias, 1);
    c = `<div class="kpis"><div class="kpi"><span>Recaudación bruta</span><b>${eur(tt.bruto)}</b><small>${Math.round(tt.bruto / D.campana.objetivo * 100)} % del objetivo</small></div><div class="kpi"><span>Recaudación neta</span><b>${eur(tt.neto)}</b><small>tras comisiones</small></div><div class="kpi"><span>Comisiones</span><b>${eur(tt.com)}</b><small>Stripe + PayPal</small></div><div class="kpi"><span>Participantes</span><b>${num(tt.n)}</b><small>${tt.dev} devolución(es)</small></div></div>
    <div class="chart"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>Aportaciones diarias (€) · últimos 30 días</b><span class="muted" style="font-size:13px">Datos ficticios</span></div><svg viewBox="0 0 600 220" preserveAspectRatio="none">${dias.map((v, i) => `<rect x="${i * 20 + 3}" y="${210 - v / mx * 190}" width="14" height="${v / mx * 190}" rx="2" fill="${i === 29 ? "#ff2d8d" : "#1f4fe0"}"><title>Día ${i + 1}: ${v} €</title></rect>`).join("")}<line x1="0" y1="210" x2="600" y2="210" stroke="#263161"/></svg></div>
    <div class="grid g2"><div class="chart"><b>Por pasarela</b>${["Tarjeta", "PayPal", "Bizum"].map(m => { const s = ps.filter(p => p.pas === m); return `<div class="resumen"><span>${m}</span><span>${s.length} pagos · ${eur(s.reduce((a, p) => a + p.imp, 0))}</span></div>`; }).join("")}</div>
    <div class="chart"><b>Por recompensa</b>${D.recompensas.map(r => { const s = ps.filter(p => p.rec === r.id); return `<div class="resumen"><span>${r.titulo} (${r.precio} €)</span><span>${s.length}</span></div>`; }).join("")}</div></div>`;
  }
  if (sec === "pagos") c = `<div class="cab-sec" style="margin-bottom:16px"><h3>Pagos recibidos</h3><button class="btn btn-azul btn-sm" data-csv="pagos">Exportar CSV</button></div><div class="tabla-wrap"><table class="tabla"><thead><tr><th>ID</th><th>Fecha</th><th>Participante</th><th>Pasarela</th><th>Bruto</th><th>Comisión</th><th>Neto</th><th>Estado</th><th></th></tr></thead><tbody>${ps.slice(0, 40).map(p => { const cm = comision(p.imp, p.pas); return `<tr><td>${p.id}</td><td>${p.fecha.toLocaleDateString("es-ES")}</td><td>${esc(p.nombre)}</td><td>${p.pas}</td><td>${eur(p.imp, 2)}</td><td class="rojo">-${eur(cm, 2)}</td><td><b>${eur(p.imp - cm, 2)}</b></td><td><span class="estado ${p.pago === "devuelto" ? "e-no" : "e-ok"}">${p.pago}</span></td><td>${p.pago !== "devuelto" ? `<button class="mini-btn" data-devolver="${p.id}">Devolver</button>` : ""}</td></tr>`; }).join("")}</tbody></table></div><p class="muted" style="font-size:13px;margin-top:10px">Mostrando 40 de ${ps.length}.</p>`;
  if (sec === "part") { const pend = ps.filter(p => estadoNombre(p) === "pend"); c = `<div class="cab-sec" style="margin-bottom:16px"><h3>Participantes · moderación de nombres</h3><div style="display:flex;gap:8px"><button class="btn btn-azul btn-sm" data-csv="nombres">Exportar nombres para la moto (CSV)</button></div></div>
    <div class="nota" style="display:flex"><div><b>${pend.length} nombres pendientes de revisar.</b> Solo los aprobados aparecen en el muro y en la exportación para imprimir el carenado.</div></div>
    <div class="tabla-wrap"><table class="tabla"><thead><tr><th>ID</th><th>Nombre en la moto</th><th>Participante</th><th>Recompensa</th><th>Estado</th><th>Acción</th></tr></thead><tbody>${[...pend, ...ps.filter(p => estadoNombre(p) !== "pend").slice(0, 25)].map(p => { const e = estadoNombre(p); return `<tr><td>${p.id}</td><td><b class="rosa">${esc(p.enMoto)}</b></td><td>${esc(p.nombre)}</td><td>${p.imp} €</td><td><span class="estado ${e === "ok" ? "e-ok" : e === "no" ? "e-no" : "e-pend"}">${e === "ok" ? "Aprobado" : e === "no" ? "Rechazado" : "Pendiente"}</span></td><td><button class="mini-btn ok" data-mod="${p.id}|ok">✓</button><button class="mini-btn no" data-mod="${p.id}|no">✕</button></td></tr>`; }).join("")}</tbody></table></div>`; }
  if (sec === "recomp") c = `<h3 style="margin-bottom:16px">Recompensas</h3><div class="tabla-wrap"><table class="tabla"><thead><tr><th>Recompensa</th><th>Precio</th><th>Vendidas</th><th>Límite</th><th>Activa</th></tr></thead><tbody>${D.recompensas.map(r => `<tr><td><b>${r.titulo}</b></td><td>${r.precio} €</td><td>${ps.filter(p => p.rec === r.id).length}</td><td>${r.id === "pole" ? "21" : "—"}</td><td><input type="checkbox" checked style="accent-color:var(--rosa)"></td></tr>`).join("")}</tbody></table></div><button class="btn btn-rosa btn-sm" style="margin-top:16px" data-toast="En producción abre el formulario de nueva recompensa">+ Nueva recompensa</button>`;
  if (sec === "certs") c = `<h3 style="margin-bottom:16px">Certificados</h3><div class="kpis"><div class="kpi"><span>Emitidos</span><b>${num(tt.n)}</b></div><div class="kpi"><span>Enviados por email</span><b>${num(tt.n)}</b></div><div class="kpi"><span>Rebotados</span><b>3</b></div><div class="kpi"><span>Plantilla</span><b style="font-size:22px">v1 · 2027</b></div></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-azul btn-sm" data-toast="Regenera el PDF y lo reenvía al participante">Reenviar certificado</button><button class="btn btn-borde btn-sm" data-toast="Abre el editor de la plantilla del certificado">Editar plantilla</button></div>`;
  if (sec === "fans") { const fans = [...st.fansExtra.map(f => ({ ...f, demo: false })), ...PAGOS.slice(0, 25).map((p, i) => ({ nombre: p.nombre, num: "T21-" + String(1000 - i).padStart(5, "0"), loc: "Jerez", pais: "España", news: i % 3 !== 0 }))]; c = `<div class="cab-sec" style="margin-bottom:16px"><h3>Base de datos de fans · ${num(1240 + st.fansExtra.length)} socios</h3><button class="btn btn-azul btn-sm" data-csv="fans">Exportar CSV</button></div><div class="tabla-wrap"><table class="tabla"><thead><tr><th>Nº socio</th><th>Nombre</th><th>Localidad</th><th>País</th><th>Newsletter</th><th>Carnet</th></tr></thead><tbody>${fans.map(f => `<tr><td>${esc(f.num)}</td><td>${esc(f.nombre)} ${esc(f.apellidos || "")}</td><td>${esc(f.loc)}</td><td>${esc(f.pais)}</td><td>${f.news ? "✓" : "—"}</td><td><button class="mini-btn" data-vercarnet="${esc(f.num)}|${esc(f.nombre)}">Ver</button></td></tr>`).join("")}</tbody></table></div><p class="muted" style="font-size:13px;margin-top:10px">El consentimiento (fecha, texto aceptado, IP) se guarda con cada registro.</p>`; }
  if (sec === "comms") c = `<h3 style="margin-bottom:16px">Nueva comunicación</h3><form class="form caja" data-form="newsletter"><label class="campo">Destinatarios <select><option>Todos los socios con newsletter (${num(890)})</option><option>Participantes de la campaña</option><option>Socios de Jerez</option></select></label><label class="campo">Asunto <input value="¡Arranca la temporada 2027!"></label><label class="campo">Contenido <textarea rows="6">Hola {nombre}, ...</textarea></label><div style="display:flex;gap:10px"><button class="btn btn-borde btn-sm" type="button" data-toast="Email de prueba enviado (simulado)">Enviar prueba</button><button class="btn btn-rosa btn-sm">Programar envío</button></div></form>${nota("se integra con Brevo/MailerLite: solo se envía a quien dio su consentimiento, con enlace de baja.")}`;
  if (sec === "dep") c = `<div class="cab-sec" style="margin-bottom:16px"><h3>Calendario y resultados</h3><button class="btn btn-rosa btn-sm" data-toast="Abre el formulario para añadir resultado">+ Añadir resultado</button></div><div class="tabla-wrap"><table class="tabla"><thead><tr><th>Ronda</th><th>Fecha</th><th>Circuito</th><th>Estado</th><th></th></tr></thead><tbody>${D.calendario.map(c => `<tr><td>R${c.r}</td><td contenteditable>${c.fecha}</td><td contenteditable><b>${c.circuito}</b></td><td>${c.estado}</td><td><button class="mini-btn" data-toast="Guardado (simulado)">Guardar</button></td></tr>`).join("")}</tbody></table></div><p class="muted" style="font-size:13px;margin-top:10px">Demo: las celdas de fecha y circuito son editables.</p>`;
  if (sec === "cont") c = `<div class="cab-sec" style="margin-bottom:16px"><h3>Noticias, fotos y vídeos</h3><button class="btn btn-rosa btn-sm" data-toast="Abre el editor de noticias (ES / EN)">+ Nueva noticia</button></div><div class="tabla-wrap"><table class="tabla"><thead><tr><th></th><th>Título</th><th>Categoría</th><th>Fecha</th><th>Idiomas</th><th>Estado</th></tr></thead><tbody>${D.noticias.map(n => `<tr><td><img src="${n.img}" style="width:60px;height:40px;object-fit:cover;border-radius:4px" alt=""></td><td><a href="#/noticia/${n.id}"><b>${esc(n.t)}</b></a></td><td>${n.cat}</td><td>${n.fecha}</td><td>ES ${n.id % 2 ? "· EN" : `· <span class="rojo">EN pendiente</span>`}</td><td><span class="estado e-ok">Publicada</span></td></tr>`).join("")}</tbody></table></div>`;
  if (sec === "com") c = `<h3 style="margin-bottom:16px">Patrocinadores y contactos comerciales</h3><div class="tabla-wrap"><table class="tabla"><thead><tr><th>Empresa</th><th>Tipo</th><th>Estado</th><th>Último contacto</th></tr></thead><tbody>${[...D.patrocinadores.oficial, ...D.patrocinadores.oro, "Empresa interesada A", "Empresa interesada B"].map((s, i) => `<tr><td><b>${s}</b></td><td>${i === 0 ? "Principal" : i < 4 ? "Oro" : "Lead"}</td><td><span class="estado ${i < 4 ? "e-ok" : "e-pend"}">${i < 4 ? "Activo" : "Negociando"}</span></td><td>${12 - i} nov 2026</td></tr>`).join("")}</tbody></table></div>`;
  if (sec === "merch") c = `<h3 style="margin-bottom:16px">Pedidos de la tienda</h3><div class="tabla-wrap"><table class="tabla"><thead><tr><th>Pedido</th><th>Cliente</th><th>Productos</th><th>Total</th><th>Estado</th></tr></thead><tbody>${["Camiseta x2", "Gorra + Póster", "Sudadera", "Minicasco"].map((p, i) => `<tr><td>#T${2040 + i}</td><td>${esc(PAGOS[i + 5].nombre)}</td><td>${p}</td><td>${eur([50, 30, 45, 59][i])}</td><td><span class="estado ${i ? "e-ok" : "e-pend"}">${i ? "Enviado" : "Preparando"}</span></td></tr>`).join("")}</tbody></table></div>${nota("fase 3: si se usa impresión bajo demanda, los pedidos se producen y envían automáticamente.")}`;
  return `<div class="admin-top"><div class="wrap"><span>🔐 <b>Panel de administración</b> · DAVID #21 RACING</span><span><a href="#/" class="muted">Ver web</a> · <button data-adminout class="rosa">Salir</button></span></div></div>
  <section class="sec" style="padding-top:40px"><div class="wrap panel-lay"><nav class="panel-nav">${nav.map(([g, its]) => `<div class="gr-t">${g}</div>${its.map(([k, n]) => `<button data-go="#/admin?tab=${k}" class="${sec === k ? "act" : ""}">${n}</button>`).join("")}`).join("")}</nav><div>${c}</div></div></section>`;
};

/* ---------- Mapa de la maqueta ---------- */
P.guia = () => {
  const items = [
    ["#/", "Inicio (home)", 1, ["Hero con vídeo", "Bloque campaña con contador", "Próxima carrera con cuenta atrás", "Noticias, David TV, Team 21, patrocinadores, proyecto social"]],
    ["#/corre", "Corre con David #21", 1, ["Recompensas", "Formulario con vista previa del nombre en la moto", "Pago simulado (Tarjeta / PayPal / Bizum)", "Confirmación, certificado y email", "Muro de nombres y preguntas frecuentes"]],
    ["#/team21", "Team 21 · registro", 1, ["Registro gratuito con consentimientos", "Control de menores de 14", "Login de socios", "Eventos y sorteos"]],
    ["#/area", "Área personal del fan", 3, ["Carnet digital con QR", "Mis aportaciones y certificados", "Contenido exclusivo", "Mis datos (RGPD)"]],
    ["#/legal/privacidad", "Textos legales", 1, ["Aviso legal", "Privacidad", "Cookies (configurable)", "Condiciones de contratación"]],
    ["#/piloto", "El piloto", 2, ["Biografía y ficha", "Trayectoria", "Palmarés", "Valores"]],
    ["#/competicion", "Competición", 2, ["Próxima carrera", "Calendario", "Resultados", "Clasificación"]],
    ["#/actualidad", "Actualidad", 2, ["Noticias con filtros", "Detalle de noticia", "Galería con zoom", "David TV"]],
    ["#/patrocinadores", "Patrocinadores", 2, ["Niveles de patrocinio", "Comercios (filtro)", "Dossier", "Formulario empresas"]],
    ["#/tienda", "Tienda", 3, ["Catálogo con filtros", "Carrito funcional", "Checkout simulado"]],
    ["#/social", "Proyecto social", 3, ["Educación vial", "Colegios", "Solicitud de visita"]],
    ["#/contacto", "Contacto", 1, ["Formulario", "Prensa", "Redes sociales"]],
    ["#/admin", "Panel de administración", 1, ["Recaudación bruta/neta/comisiones", "Pagos y devoluciones", "Moderación y exportación de nombres", "Fans, comunicaciones, deportiva, contenidos, comercial"]]
  ];
  return `${pagHero("Guía para el cliente", "Mapa de la <span class='txt-grad'>maqueta</span>")}
<section class="sec"><div class="wrap">
  <p class="lead" style="margin-bottom:20px">Todas las pantallas de la web son navegables. Las marcas <span style="background:var(--ph);color:#111;padding:1px 6px;border-radius:3px;font-weight:700;font-size:13px">AMARILLAS</span> señalan datos o imágenes que hay que sustituir por los reales, y los recuadros <b style="color:var(--ph)">🛠 Cómo funcionará</b> explican qué hará cada parte en la web definitiva. Puedes ocultarlos con el botón de la barra inferior.</p>
  <div style="display:flex;gap:10px;margin-bottom:40px;flex-wrap:wrap"><span class="mapa"><span class="fase">FASE 1 · lanzamiento</span></span><span class="mapa"><span class="fase f2">FASE 2 · web completa</span></span><span class="mapa"><span class="fase f3">FASE 3 · ampliación</span></span></div>
  <div class="mapa">${items.map(([h, n, f, l]) => `<a href="${h}" class="card"><div class="bd"><span class="fase f${f}">FASE ${f}</span><h3 style="font-size:26px">${n}</h3><ul>${l.map(x => `<li>${x}</li>`).join("")}</ul><span class="rosa" style="font-weight:700;margin-top:6px">Abrir →</span></div></a>`).join("")}</div>
  <div class="caja" style="margin-top:40px"><h3 style="margin-bottom:10px">Recorrido de prueba sugerido</h3><ol class="muted" style="padding-left:20px;line-height:2">
    <li>En <a class="rosa" href="#/corre?s=participar">Corre con David</a>, elige una recompensa, escribe tu nombre y simula el pago.</li>
    <li>Mira tu nombre en el <a class="rosa" href="#/corre?s=muro">muro</a>, el certificado y el email de confirmación.</li>
    <li>Entra en <a class="rosa" href="#/area">Mi área Team 21</a> para ver tu carnet, aportaciones y certificados.</li>
    <li>Abre el <a class="rosa" href="#/admin">panel de gestión</a>: verás tu pago, la comisión, el neto y podrás aprobar tu nombre.</li>
    <li>Prueba la <a class="rosa" href="#/tienda">tienda</a> (carrito) y cambia el idioma a EN en la cabecera.</li>
  </ol></div>
</div></section>`;
};

/* =========================================================
   ROUTER
   ========================================================= */
function parse() {
  const h = location.hash.replace(/^#\/?/, ""), [path, qs] = h.split("?"), q = Object.fromEntries(new URLSearchParams(qs || ""));
  const parts = path.split("/").filter(Boolean);
  let ruta = parts[0] || "inicio";
  if (parts[1]) q.id = decodeURIComponent(parts[1]);
  return { ruta, q, path };
}
function render() {
  timers.forEach(clearInterval); timers = [];
  const { ruta, q, path } = parse(), fn = P[ruta] || P.inicio;
  $("#app").innerHTML = fn(q);
  document.body.classList.toggle("maqueta", st.marcas);
  $("#toggle-marcas").textContent = st.marcas ? "Ocultar marcas" : "Mostrar marcas";
  pintaMenu(path); $("#nav").classList.remove("abierto");
  $(".cta-flotante").style.display = ruta === "corre" || ruta === "admin" ? "none" : "";
  document.title = ({ inicio: "Inicio", corre: "Corre con David #21", team21: "Team 21", area: "Mi área", admin: "Panel", guia: "Mapa de la maqueta" }[ruta] || ruta.charAt(0).toUpperCase() + ruta.slice(1)) + " · DAVID #21 RACING (maqueta)";
  arrancaCuentas(); contadores(); revela();
  if (q.s) setTimeout(() => { const e = document.getElementById(q.s); e && e.scrollIntoView({ behavior: "smooth" }); }, 80); else scrollTo({ top: 0, behavior: "instant" });
  if (ruta === "tienda" && q.carrito) verCarrito();
}
addEventListener("hashchange", () => { if (wiz.paso === 4) wiz = { paso: 1, rec: "nombre", datos: {}, metodo: "Tarjeta" }; render(); });

/* ---------- Delegación de eventos ---------- */
const go = h => { if (location.hash === h) render(); else location.hash = h; };
function descarga(nombre, filas) {
  const csv = filas.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(";")).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv" })); a.download = nombre; a.click();
  toast("Descargado " + nombre);
}
document.addEventListener("click", e => {
  const el = e.target.closest("button,a,[data-video],[data-zoom]"); if (!el) return;
  const d = el.dataset;
  if (d.lang) { st.lang = d.lang; save(); render(); toast(d.lang === "en" ? "English: menu and key texts translated in this mock-up. Full content will be bilingual." : "Español"); }
  else if (d.go) go(d.go);
  else if (d.video !== undefined) modal(`<div style="aspect-ratio:16/9;background:#000 url(img/misano.jpg) center/cover;border-radius:12px;display:grid;place-items:center;position:relative"><div class="play" style="position:static"><i></i></div></div><h3 style="margin-top:16px">${esc(d.video)}</h3>${nota("aquí se reproducirá el vídeo incrustado de YouTube o Instagram.")}`, "ancha");
  else if (d.zoom !== undefined) modal(`<img src="${el.src}" alt="" style="width:100%;border-radius:12px">`, "img");
  else if (d.directo !== undefined) modal(`<h3>Directo</h3><p class="muted" style="margin:10px 0">Durante el fin de semana de carrera este botón enlazará con la retransmisión oficial y con el live timing. Fuera de carrera muestra la cuenta atrás.</p>${cuentaAtras(D.proxima.fecha)}`), arrancaCuentas();
  else if (d.ics !== undefined) { const p = D.proxima, f = new Date(p.fecha).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"; const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:${f}\nSUMMARY:David #21 - ${p.circuito}\nEND:VEVENT\nEND:VCALENDAR`; const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "david21-proxima-carrera.ics"; a.click(); toast("Evento añadido (.ics)"); }
  else if (d.share !== undefined) { navigator.share ? navigator.share({ title: "Corre con David #21", url: location.href }).catch(() => {}) : (navigator.clipboard?.writeText(location.href), toast("Enlace copiado para compartir")); }
  else if (d.tab) { $$("#tabs-comp button").forEach(b => b.classList.toggle("act", b === el)); ["cal", "res", "cla"].forEach(k => $("#tab-" + k).classList.toggle("oculto", k !== d.tab)); }
  else if (d.rec) { wiz.rec = d.rec; $("#wizard").innerHTML = pintaWizard(); }
  else if (d.paso) { wiz.paso = +d.paso; $("#wizard").innerHTML = pintaWizard(); $("#participar").scrollIntoView({ behavior: "smooth" }); }
  else if (d.metodo) { wiz.metodo = d.metodo; $("#wizard").innerHTML = pintaWizard(); }
  else if (el.id === "pagar") {
    el.disabled = true; el.textContent = "Procesando…";
    setTimeout(() => {
      const r = D.recompensas.find(x => x.id === wiz.rec), w = wiz.datos;
      const a = { id: "P" + (2000 + st.aport.length), nombre: `${w.nombre} ${w.apellidos}`, nombreReal: w.nombre, enMoto: w.enMoto, email: w.email, rec: r.id, imp: r.precio, pas: wiz.metodo, fecha: new Date().toISOString(), estado: "pend", pago: "cobrado", team: !!w.team };
      st.aport.push(a);
      if (w.team && !st.fan) creaFan({ nombre: w.nombre, apellidos: w.apellidos, email: w.email, loc: w.loc, pais: w.pais, news: true });
      save(); wiz.paso = 4; render(); setTimeout(() => $("#participar").scrollIntoView(), 50); toast("Pago simulado correctamente 🎉");
    }, 1300);
  }
  else if (d.ft) { $$("[data-ft]").forEach(b => b.classList.toggle("act", b === el)); $("#f-reg").classList.toggle("oculto", d.ft !== "reg"); $("#f-login").classList.toggle("oculto", d.ft !== "login"); }
  else if (d.apuntar) toast(st.fan ? `Apuntado a «${d.apuntar}» (simulado)` : "Hazte socio del Team 21 para apuntarte");
  else if (d.wallet) toast(`${d.wallet}: disponible en fase 2 (simulado)`);
  else if (d.logout !== undefined) { st.fan = null; save(); go("#/team21"); toast("Sesión cerrada"); }
  else if (d.baja !== undefined) { if (confirm("¿Darte de baja del Team 21? (demo)")) { st.fan = null; save(); go("#/"); toast("Baja tramitada (simulado)"); } }
  else if (d.exportar !== undefined) descarga("mis-datos-team21.csv", [["Campo", "Valor"], ...Object.entries(st.fan)]);
  else if (d.dossier !== undefined) modal(`<h3>${d.dossier === "prensa" ? "Kit de prensa" : "Dossier comercial 2027"}</h3><div class="ph" data-ph="PDF real pendiente" style="margin:18px 0;aspect-ratio:1.4;background:linear-gradient(135deg,#0e2a86,#ff2d8d);border-radius:10px;display:grid;place-items:center;text-align:center"><div><div class="disp" style="font-size:48px">David #21</div><div class="disp">${d.dossier === "prensa" ? "Press kit" : "Dossier 2027"}</div></div></div><p class="muted">Aquí se descargará el PDF real que prepare el equipo. ${d.dossier === "prensa" ? "" : "Se puede pedir el email antes de descargarlo para captar contactos comerciales."}</p>`);
  else if (d.filtroCom) { $$("[data-filtro-com]").forEach(b => b.classList.toggle("act", b === el)); $$("#lista-com .card").forEach(c => c.classList.toggle("oculto", d.filtroCom !== "Todos" && c.dataset.cat !== d.filtroCom)); }
  else if (d.add) { e.preventDefault(); st.carrito[d.add] = (st.carrito[d.add] || 0) + 1; save(); pintaMenu(parse().path); if ($("#modal").classList.contains("abierto")) verCarrito(); else toast("Añadido al carrito"); }
  else if (d.menos) { st.carrito[d.menos] = Math.max(0, (st.carrito[d.menos] || 0) - 1); save(); pintaMenu(parse().path); verCarrito(); }
  else if (d.vercarrito !== undefined) verCarrito();
  else if (el.id === "btn-carrito") { e.preventDefault(); verCarrito(); }
  else if (d.checkout !== undefined) { st.carrito = {}; save(); pintaMenu(parse().path); modal(`<div style="text-align:center"><div style="font-size:60px">📦</div><h2 style="font-size:44px">¡Pedido realizado!</h2><p class="muted" style="margin:12px 0">Pedido simulado. En producción: pago con Stripe, email de confirmación y envío.</p><a href="#/tienda" class="btn btn-rosa" onclick="document.getElementById('modal').classList.remove('abierto')">Seguir comprando</a></div>`); }
  else if (d.toast) toast(d.toast);
  else if (d.mod) { const [id, v] = d.mod.split("|"); st.moder[id] = v; save(); render(); toast(v === "ok" ? "Nombre aprobado" : "Nombre rechazado"); }
  else if (d.devolver) { if (confirm("¿Devolver este pago? (simulado)")) { const a = st.aport.find(x => x.id === d.devolver); if (a) a.pago = "devuelto"; else { const p = PAGOS.find(x => x.id === d.devolver); p && (p.pago = "devuelto"); } save(); render(); toast("Devolución tramitada (simulado)"); } }
  else if (d.csv) {
    const ps = todosPagos();
    if (d.csv === "pagos") descarga("pagos.csv", [["ID", "Fecha", "Participante", "Pasarela", "Bruto", "Comisión", "Neto", "Estado"], ...ps.map(p => [p.id, p.fecha.toLocaleDateString("es-ES"), p.nombre, p.pas, p.imp, comision(p.imp, p.pas).toFixed(2), (p.imp - comision(p.imp, p.pas)).toFixed(2), p.pago])]);
    if (d.csv === "nombres") descarga("nombres-moto.csv", [["ID", "Nombre en la moto", "Recompensa"], ...ps.filter(p => estadoNombre(p) === "ok" && p.pago !== "devuelto").map(p => [p.id, p.enMoto, p.rec])]);
    if (d.csv === "fans") descarga("fans.csv", [["Nº socio", "Nombre", "Email", "Localidad", "País"], ...st.fansExtra.map(f => [f.num, f.nombre + " " + f.apellidos, f.email, f.loc, f.pais])]);
  }
  else if (d.vercarnet) { const [n, nom] = d.vercarnet.split("|"); modal(`<div style="display:flex;justify-content:center;padding:20px">${carnet({ nombre: nom, apellidos: "", num: n, alta: "2027" })}</div>`); }
  else if (d.adminout !== undefined) { st.admin = false; save(); go("#/"); }
  else if (d.ck) { st.cookies = d.ck; save(); $("#cookies").classList.add("oculto"); toast(d.ck === "todas" ? "Cookies aceptadas" : "Solo cookies necesarias"); }
  else if (el.id === "ck-guardar") { st.cookies = $("#ck-an").checked ? "todas" : "tecnicas"; save(); $("#cookies").classList.add("oculto"); toast("Preferencias guardadas"); }
  else if (el.id === "toggle-marcas") { st.marcas = !st.marcas; save(); document.body.classList.toggle("maqueta", st.marcas); el.textContent = st.marcas ? "Ocultar marcas" : "Mostrar marcas"; }
  else if (el.id === "reset") { if (confirm("¿Borrar los datos de prueba de la demo?")) { localStorage.removeItem(KEY); location.hash = "#/"; location.reload(); } }
  else if (el.id === "hamb") $("#nav").classList.toggle("abierto");
});
document.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target, fd = Object.fromEntries(new FormData(f));
  if (f.id === "f-datos") { $$("input[type=checkbox]", f).forEach(c => fd[c.name] = c.checked); wiz.datos = fd; wiz.paso = 3; $("#wizard").innerHTML = pintaWizard(); $("#participar").scrollIntoView({ behavior: "smooth" }); }
  else if (f.id === "f-reg") { fd.news = !!f.news.checked; creaFan(fd); toast("¡Bienvenido al Team 21! (en producción: email de confirmación)"); modal(`<div style="text-align:center"><h2 style="font-size:46px;margin-bottom:6px">¡Ya eres del Team 21!</h2><p class="muted" style="margin-bottom:24px">Tu número de socio es <b class="rosa">${esc(st.fan.num)}</b></p><div style="display:flex;justify-content:center;padding:10px">${carnet(st.fan)}</div><a href="#/area" class="btn btn-rosa" style="margin-top:28px" onclick="document.getElementById('modal').classList.remove('abierto')">Ir a mi área</a></div>`); }
  else if (f.id === "f-login") { creaFan({ nombre: fd.email.split("@")[0], apellidos: "", email: fd.email, news: true }); go("#/area"); toast("Sesión iniciada (demo)"); }
  else if (f.id === "f-misdatos") { Object.assign(st.fan, { nombre: fd.nombre, apellidos: fd.apellidos, email: fd.email, news: !!f.news.checked }); save(); render(); toast("Datos guardados"); }
  else if (f.id === "f-admin") { st.admin = true; save(); render(); toast("Acceso de demo al panel"); }
  else { toast("Formulario enviado (simulado). En producción llegará al email del equipo y al panel."); f.reset(); }
});
document.addEventListener("input", e => {
  if (e.target.name === "enMoto" && $("#prev-nombre")) $("#prev-nombre").textContent = e.target.value || "TU NOMBRE";
  if (e.target.id === "busca-muro") $("#muro-lista").innerHTML = pintaMuro(e.target.value);
  if (e.target.id === "nac") { const edad = (Date.now() - new Date(e.target.value)) / 31557600000; $("#tutor").classList.toggle("oculto", !(edad < 14)); $("#tutor input").required = edad < 14; }
});

if (!st.cookies) $("#cookies").classList.remove("oculto");
render();
})();
