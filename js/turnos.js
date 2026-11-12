/* =========================================================
   GUARDIOLA CUTS · turnos.js
   Flujo de reserva en 4 pasos: día → horario → datos → confirmar.
   No guarda nada: arma el mensaje y abre WhatsApp
   (o muestra la vista previa en modo muestra).
   ========================================================= */
(function () {
  "use strict";

  const G = window.GC;
  if (!G) return;
  const C = G.C;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const DIAS_CORTO = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const MESES_CORTO = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

  const aMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const aHHMM = (min) => G.pad(Math.floor(min / 60)) + ":" + G.pad(min % 60);
  const iso = (d) => d.getFullYear() + "-" + G.pad(d.getMonth() + 1) + "-" + G.pad(d.getDate());
  const mismoDia = (a, b) => iso(a) === iso(b);
  const fechaCorta = (d) => `${DIAS[d.getDay()]} ${G.pad(d.getDate())}/${G.pad(d.getMonth() + 1)}`;

  /* ---------------------------------------------- horarios */
  // Turnos cada "duracion" minutos desde la apertura; el último termina justo al cierre.
  function horariosDelDia() {
    const out = [];
    const ini = aMin(C.horarios.apertura), fin = aMin(C.horarios.cierre), dur = C.corte.duracion;
    for (let t = ini; t + dur <= fin; t += dur) out.push(aHHMM(t));
    return out;
  }
  function yaPaso(dia, hhmm) {
    const ahora = new Date();
    if (!mismoDia(dia, ahora)) return false;
    return aMin(hhmm) <= ahora.getHours() * 60 + ahora.getMinutes();
  }
  const atiende = (d) => C.horarios.dias.includes(d.getDay()) && !(C.horarios.cerrados || []).includes(iso(d));
  const libres = (d) => horariosDelDia().filter((h) => !yaPaso(d, h));

  function proximosDias() {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const out = [];
    for (let i = 0; i < (C.horarios.diasAMostrar || 14); i++) {
      const d = new Date(hoy);
      d.setDate(hoy.getDate() + i);
      out.push(d);
    }
    return out;
  }

  /* ---------------------------------------------- estado */
  const estado = { paso: 1, dia: null, hora: null, nombre: "", comentario: "" };
  const reserva = $("#reserva");
  const aviso = $("#turnos-aviso");
  const panelDe = (n) => $(`.panel[data-paso="${n}"]`, reserva);

  // Hasta qué paso se puede llegar con lo que ya eligió
  function maxPaso() {
    if (!estado.dia) return 1;
    if (!estado.hora) return 2;
    if (!estado.nombre.trim()) return 3;
    return 4;
  }

  function irA(n, opciones) {
    const o = opciones || {};
    n = Math.max(1, Math.min(n, maxPaso()));
    const anterior = estado.paso;
    estado.paso = n;
    if (n === 2) pintarHoras();
    if (n === 4) pintarResumen();
    $$(".panel", reserva).forEach((p) => { p.hidden = Number(p.dataset.paso) !== n; });
    pintarPasos();
    const panel = panelDe(n);
    if (window.GC_MOTION && n !== anterior) window.GC_MOTION.panel(panel, n > anterior ? 1 : -1);
    if (!o.silencioso) {
      aviso.textContent = `Paso ${n} de 4: ${$(".panel__t", panel).textContent}`;
      $(".panel__t", panel).focus({ preventScroll: true });
      // que el paso quede a la vista en el celu
      const r = reserva.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.5) {
        window.scrollTo({ top: window.scrollY + r.top - 80, behavior: G.reduce.matches ? "auto" : "smooth" });
      }
    }
  }

  function pintarPasos() {
    const max = maxPaso();
    $$(".pasos li", reserva).forEach((li, k) => {
      const n = k + 1, btn = $(".paso", li);
      const hecho = n < estado.paso || (n < max && n !== estado.paso);
      li.classList.toggle("hecho", hecho);
      btn.disabled = n > max;
      if (n === estado.paso) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
      const t = $(".paso__t", btn).textContent;
      btn.setAttribute("aria-label", `Paso ${n}: ${t}${hecho ? " (listo)" : ""}`);
    });
  }

  /* ---------------------------------------------- paso 1: días */
  function pintarDias() {
    const hoy = new Date();
    $("#dias").innerHTML = proximosDias().map((d) => {
      const abierto = atiende(d);
      const conLugar = abierto && libres(d).length > 0;
      const esHoy = mismoDia(d, hoy);
      const motivo = !abierto ? "cerrado" : !conLugar ? "sin horarios" : "";
      const elegido = estado.dia && mismoDia(d, estado.dia);
      return `<button type="button" class="dia" data-dia="${iso(d)}" ${conLugar ? "" : "disabled"}
          aria-pressed="${elegido ? "true" : "false"}"
          aria-label="${esHoy ? "Hoy, " : ""}${DIAS[d.getDay()]} ${d.getDate()} de ${MESES_CORTO[d.getMonth()]}${motivo ? ", " + motivo : ""}">
          <span class="dia__sem">${esHoy ? "Hoy" : DIAS_CORTO[d.getDay()]}</span>
          <span class="dia__num">${d.getDate()}</span>
          <span class="dia__mes">${MESES_CORTO[d.getMonth()]}</span>
        </button>`;
    }).join("");
  }
  $("#dias").addEventListener("click", (e) => {
    const b = e.target.closest(".dia");
    if (!b || b.disabled) return;
    const [y, m, d] = b.dataset.dia.split("-").map(Number);
    const nuevo = new Date(y, m - 1, d);
    if (!estado.dia || !mismoDia(nuevo, estado.dia)) estado.hora = null;
    estado.dia = nuevo;
    $$(".dia", reserva).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    irA(2);
  });

  /* ---------------------------------------------- paso 2: horarios */
  function pintarHoras() {
    const d = estado.dia;
    $("#p2-sub").textContent = `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES_CORTO[d.getMonth()]}`;
    const todos = horariosDelDia();
    const hayLibres = todos.some((h) => !yaPaso(d, h));
    $("#horas").innerHTML = hayLibres
      ? todos.map((h) => {
          const pasado = yaPaso(d, h);
          return `<button type="button" class="hora" data-hora="${h}" ${pasado ? "disabled" : ""}
            aria-pressed="${estado.hora === h ? "true" : "false"}"
            aria-label="${h} horas${pasado ? ", ya pasó" : ""}">${h}</button>`;
        }).join("")
      : `<p class="horas__vacio">Para este día ya no quedan horarios. Elegí otro día.</p>`;
  }
  $("#horas").addEventListener("click", (e) => {
    const b = e.target.closest(".hora");
    if (!b || b.disabled) return;
    estado.hora = b.dataset.hora;
    $$(".hora", reserva).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    irA(3);
    if (!G.reduce.matches) setTimeout(() => $("#f-nombre").focus({ preventScroll: true }), 50);
  });

  /* ---------------------------------------------- paso 3: datos */
  const form = $("#form-datos");
  const inNombre = $("#f-nombre"), inComent = $("#f-comentario"), error = $("#f-nombre-error");
  inNombre.addEventListener("input", () => {
    estado.nombre = inNombre.value;
    if (inNombre.value.trim()) { inNombre.removeAttribute("aria-invalid"); error.textContent = ""; }
    pintarPasos();
  });
  inComent.addEventListener("input", () => { estado.comentario = inComent.value; });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    estado.nombre = inNombre.value;
    estado.comentario = inComent.value;
    if (!estado.nombre.trim()) {
      inNombre.setAttribute("aria-invalid", "true");
      error.textContent = "Escribí tu nombre así sé quién viene.";
      inNombre.focus();
      return;
    }
    irA(4);
  });

  /* ---------------------------------------------- paso 4: confirmar */
  function mensaje() {
    const l = [
      C.mensajeWhatsApp.saludo,
      `📅 ${fechaCorta(estado.dia)}`,
      `🕐 ${estado.hora} hs`,
      `✂️ ${C.corte.nombre} (${G.plata(C.corte.precio)})`,
      `👤 Nombre: ${estado.nombre.trim()}`
    ];
    const com = estado.comentario.trim();
    if (com) l.push(`📝 Comentario: ${com}`);
    return l.join("\n");
  }
  function pintarResumen() {
    const filas = [
      ["Día", fechaCorta(estado.dia)],
      ["Hora", estado.hora + " hs"],
      ["Servicio", `${C.corte.nombre} · ${G.plata(C.corte.precio)} · ${C.corte.duracion} min`],
      ["Nombre", estado.nombre.trim()]
    ];
    if (estado.comentario.trim()) filas.push(["Comentario", estado.comentario.trim()]);
    $("#resumen").innerHTML = filas.map(([k, v], i) =>
      `<div class="${i === 4 ? "resumen__coment" : ""}"><dt>${k}</dt><span class="relleno" aria-hidden="true"></span><dd>${G.esc(v)}</dd></div>`
    ).join("");
    $("#btn-wa").href = G.waLink(mensaje());
  }
  // Si el horario ya pasó mientras completaba (ej: dejó la página abierta), vuelve al paso 2.
  $("#btn-wa").addEventListener("click", (e) => {
    if (estado.dia && estado.hora && yaPaso(estado.dia, estado.hora)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      estado.hora = null;
      irA(2);
      aviso.textContent = "Ese horario ya pasó. Elegí otro.";
      $("#p2-sub").textContent += " · Ese horario ya pasó, elegí otro.";
      return;
    }
    pintarResumen(); // el link siempre con los datos al día
  }, true);

  /* ---------------------------------------------- navegación entre pasos */
  $$(".paso", reserva).forEach((b) => b.addEventListener("click", () => irA(Number(b.dataset.ir))));
  $$("[data-volver]", reserva).forEach((b) => b.addEventListener("click", () => irA(estado.paso - 1)));

  // "Sacar turno" de la card de precio: lleva al paso 1 con foco
  $$("[data-a-reserva]").forEach((a) => a.addEventListener("click", () => {
    setTimeout(() => { const p = $(".panel:not([hidden]) .panel__t", reserva); if (p) p.focus({ preventScroll: true }); }, 400);
  }));

  pintarDias();
  irA(1, { silencioso: true });

  // Si la página queda abierta y cambia el día, se refrescan los días
  document.addEventListener("visibilitychange", () => { if (!document.hidden) pintarDias(); });
})();
