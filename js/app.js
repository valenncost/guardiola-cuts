/* =========================================================
   GUARDIOLA CUTS · app.js
   Llena la página con los datos de config.js y maneja
   nav, galería, lightbox, antes/después, videos y modo muestra.
   ========================================================= */
(function () {
  "use strict";

  const C = window.CONFIG;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const leer = (ruta) => ruta.split(".").reduce((o, k) => (o == null ? o : o[k]), C);
  const plata = (n) => "$" + Number(n).toLocaleString("es-AR");
  const pad = (n) => String(n).padStart(2, "0");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Modo muestra: ?muestra en la URL o config.modoMuestra = true
  const muestra = C.modoMuestra === true || new URLSearchParams(location.search).has("muestra");

  const waLink = (texto) => "https://wa.me/" + C.negocio.whatsapp + (texto ? "?text=" + encodeURIComponent(texto) : "");

  /* ---------------------------------------------- textos desde config */
  $$("[data-c]").forEach((el) => {
    const v = leer(el.dataset.c);
    if (v == null) return;
    if (Array.isArray(v)) {
      // títulos por renglón (el hero)
      el.innerHTML = v.map((l) => `<span class="hero__linea"><span>${esc(l)}</span></span>`).join("");
      el.setAttribute("aria-label", v.join(" "));
    } else {
      // que "10 a 17 h" no se corte en dos renglones
      el.textContent = String(v).replace(/(\d+) a (\d+) h\b/g, "$1\u00a0a\u00a0$2\u00a0h");
    }
  });
  $$("[data-href]").forEach((a) => { a.href = leer(a.dataset.href); });
  $$("[data-precio]").forEach((el) => { el.textContent = plata(C.corte.precio); });
  $$("[data-duracion]").forEach((el) => { el.textContent = C.corte.duracion + " minutos"; });
  $$("[data-ig-mayus]").forEach((el) => { el.textContent = C.negocio.instagram.usuario.replace("@", "").toUpperCase(); });
  $$("[data-wa-consulta]").forEach((a) => { a.href = waLink(C.mensajeWhatsApp.consulta); });

  const consultaMapa = `${C.negocio.direccion}, ${C.negocio.ciudad}`;
  $("#como-llegar").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(consultaMapa);
  $("#mapa").src = "https://maps.google.com/maps?q=" + encodeURIComponent(consultaMapa) + "&z=16&output=embed";

  const credito = $("#credito");
  credito.textContent = C.credito.texto;
  credito.href = C.credito.url;

  /* ---------------------------------------------- datos para Google (JSON-LD) */
  (function () {
    const diasEN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const ld = {
      "@context": "https://schema.org",
      "@type": "BarberShop",
      name: C.negocio.nombre,
      description: "Barbería de hombres en " + C.negocio.ciudad + ". " + C.corte.aclaracion + ".",
      image: new URL("img/marca/icono-512.png", location.href).href,
      logo: new URL("img/marca/logo.png", location.href).href,
      telephone: "+" + C.negocio.whatsapp,
      address: {
        "@type": "PostalAddress",
        streetAddress: C.negocio.direccion,
        addressLocality: C.negocio.ciudad,
        addressRegion: C.negocio.provincia,
        addressCountry: "AR"
      },
      openingHoursSpecification: [{
        "@type": "OpeningHoursSpecification",
        dayOfWeek: C.horarios.dias.map((d) => diasEN[d]),
        opens: C.horarios.apertura,
        closes: C.horarios.cierre
      }],
      priceRange: plata(C.corte.precio),
      makesOffer: {
        "@type": "Offer",
        price: String(C.corte.precio),
        priceCurrency: "ARS",
        itemOffered: { "@type": "Service", name: C.corte.nombre + " de pelo", description: C.corte.duracion + " minutos" }
      },
      sameAs: [C.negocio.instagram.url, C.negocio.tiktok.url]
    };
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  })();

  /* ---------------------------------------------- nav */
  const nav = $("#nav");
  const burger = $(".nav__burger");
  const cerrarMenu = () => {
    nav.classList.remove("nav--abierta");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Abrir menú");
  };
  burger.addEventListener("click", () => {
    const abierto = nav.classList.toggle("nav--abierta");
    burger.setAttribute("aria-expanded", String(abierto));
    burger.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    burger.querySelector("use").setAttribute("href", abierto ? "#i-x" : "#i-menu");
  });
  $$(".nav__links a").forEach((a) => a.addEventListener("click", () => { cerrarMenu(); burger.querySelector("use").setAttribute("href", "#i-menu"); }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("nav--abierta")) {
      cerrarMenu();
      burger.querySelector("use").setAttribute("href", "#i-menu");
      burger.focus();
    }
  });
  const solida = () => nav.classList.toggle("nav--solida", window.scrollY > 24);
  solida();
  window.addEventListener("scroll", solida, { passive: true });

  /* ---------------------------------------------- videos */
  // Se cargan desde config, se pausan fuera de pantalla y tienen botón de pausa.
  $$("video[data-video]").forEach((v) => {
    const datos = C.videos[v.dataset.video];
    if (!datos) return;
    v.poster = datos.poster;
    v.muted = true;
    // El video del hero carga ya; los demás, recién cuando se acercan a la pantalla
    if (v.dataset.video === "hero" || !("IntersectionObserver" in window)) v.src = datos.src;
    else {
      const io = new IntersectionObserver((es) => {
        if (es.some((e) => e.isIntersecting)) { v.src = datos.src; io.disconnect(); }
      }, { rootMargin: "400px 0px" });
      io.observe(v);
    }
    let pausadoAMano = reduce.matches; // con "menos movimiento" arrancan quietos
    if (pausadoAMano) { v.removeAttribute("autoplay"); v.pause(); }

    const btn = v.parentElement.querySelector(".video-toggle");
    const pintarBtn = () => {
      const quieto = v.paused;
      btn.setAttribute("aria-label", quieto ? "Reproducir video" : "Pausar video");
      btn.querySelector("use").setAttribute("href", quieto ? "#i-play" : "#i-pausa");
    };
    v.addEventListener("play", pintarBtn);
    v.addEventListener("pause", pintarBtn);
    btn.addEventListener("click", () => {
      if (v.paused) { pausadoAMano = false; v.play().catch(() => {}); }
      else { pausadoAMano = true; v.pause(); }
    });
    pintarBtn();

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entradas) => {
        entradas.forEach((en) => {
          if (en.isIntersecting) { if (!pausadoAMano) v.play().catch(() => {}); }
          else v.pause();
        });
      }, { threshold: 0.15 }).observe(v);
    }
  });

  /* ---------------------------------------------- galería de cortes */
  const galeria = $("#galeria");
  const fotos = C.fotosCortes || [];
  galeria.innerHTML = fotos.map((f, i) => `
    <li><button class="foto" type="button" data-i="${i}" aria-label="Ver foto ${i + 1} de ${fotos.length} en grande">
      <img src="${esc(f.src)}" alt="${esc(f.alt)}" width="960" height="1280" loading="lazy" decoding="async">
    </button></li>`).join("") + `
    <li><a class="mas-ig" href="${esc(C.negocio.instagram.url)}" target="_blank" rel="noopener">
      <img src="img/marca/isotipo.png" alt="" width="300" height="300" loading="lazy">
      <span>${esc(C.textos.cortes.masEnInstagram)}</span>
      <b>${esc(C.negocio.instagram.usuario)}</b>
    </a></li>`;

  // Arrastre con mouse en el carrusel (en touch ya scrollea solo)
  (function () {
    let x0 = 0, s0 = 0, activo = false, movio = false;
    galeria.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || galeria.scrollWidth <= galeria.clientWidth + 2) return;
      activo = true; movio = false; x0 = e.clientX; s0 = galeria.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!activo) return;
      const dx = e.clientX - x0;
      if (!movio && Math.abs(dx) > 6) { movio = true; galeria.classList.add("arrastrando"); }
      if (movio) galeria.scrollLeft = s0 - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!activo) return;
      activo = false;
      if (movio) {
        galeria.classList.remove("arrastrando");
        // acomodar a la foto más cercana
        const ancho = galeria.firstElementChild.getBoundingClientRect().width + 12;
        galeria.scrollTo({ left: Math.round(galeria.scrollLeft / ancho) * ancho, behavior: reduce.matches ? "auto" : "smooth" });
        // que el click que sigue al arrastre no abra el lightbox
        galeria.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
      }
    });
  })();

  /* ---------------------------------------------- lightbox */
  const visor = (function () {
    let i = 0, abierto = false, quienAbrio = null;
    const el = document.createElement("div");
    el.className = "visor";
    el.hidden = true;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Fotos de cortes");
    el.innerHTML = `
      <p class="visor__cuenta" aria-live="polite"></p>
      <img class="visor__img" alt="">
      <button class="visor__btn visor__ant" type="button" aria-label="Foto anterior"><svg aria-hidden="true"><use href="#i-izq"/></svg></button>
      <button class="visor__btn visor__sig" type="button" aria-label="Foto siguiente"><svg aria-hidden="true"><use href="#i-der"/></svg></button>
      <button class="visor__btn visor__cerrar" type="button" aria-label="Cerrar"><svg aria-hidden="true"><use href="#i-x"/></svg></button>`;
    document.body.appendChild(el);
    const img = $(".visor__img", el), cuenta = $(".visor__cuenta", el);

    function mostrar(n) {
      i = (n + fotos.length) % fotos.length;
      img.src = fotos[i].src;
      img.alt = fotos[i].alt;
      cuenta.textContent = `${i + 1} / ${fotos.length}`;
      if (window.gsap && !reduce.matches) gsap.fromTo(img, { autoAlpha: 0.3, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "power2.out" });
    }
    function abrir(n, desde) {
      quienAbrio = desde || document.activeElement;
      abierto = true;
      el.hidden = false;
      document.documentElement.style.overflow = "hidden";
      mostrar(n);
      $(".visor__cerrar", el).focus();
    }
    function cerrar() {
      if (!abierto) return;
      abierto = false;
      el.hidden = true;
      document.documentElement.style.overflow = "";
      if (quienAbrio) quienAbrio.focus();
    }
    $(".visor__ant", el).addEventListener("click", () => mostrar(i - 1));
    $(".visor__sig", el).addEventListener("click", () => mostrar(i + 1));
    $(".visor__cerrar", el).addEventListener("click", cerrar);
    // tocar afuera de la foto cierra
    el.addEventListener("click", (e) => { if (e.target === el) cerrar(); });
    document.addEventListener("keydown", (e) => {
      if (!abierto) return;
      if (e.key === "Escape") cerrar();
      else if (e.key === "ArrowLeft") mostrar(i - 1);
      else if (e.key === "ArrowRight") mostrar(i + 1);
      else if (e.key === "Tab") { // foco atrapado dentro del visor
        const b = $$("button", el), primero = b[0], ultimo = b[b.length - 1];
        if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
        else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
      }
    });
    // swipe
    let sx = null, sy = 0;
    el.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; });
    el.addEventListener("pointerup", (e) => {
      if (sx == null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) mostrar(dx < 0 ? i + 1 : i - 1);
    });
    img.addEventListener("dragstart", (e) => e.preventDefault());
    return { abrir };
  })();
  galeria.addEventListener("click", (e) => {
    const b = e.target.closest(".foto");
    if (b) visor.abrir(Number(b.dataset.i), b);
  });

  /* ---------------------------------------------- antes y después */
  // Componente reutilizable: lee config.antesDespues = [{ antes, despues, texto }]
  function Comparador(raiz, pares) {
    let actual = 0, pos = 50;
    raiz.innerHTML = `
      <div class="ad">
        <div class="ad__marco">
          <img class="ad__img-despues" alt="" draggable="false">
          <div class="ad__antes"><img class="ad__img-antes" alt="" draggable="false"></div>
          <span class="ad__etq ad__etq--antes" aria-hidden="true">Antes</span>
          <span class="ad__etq ad__etq--despues" aria-hidden="true">Después</span>
          <div class="ad__barra">
            <button class="ad__manija" type="button" role="slider" aria-label="Comparar antes y después"
              aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
              <svg aria-hidden="true"><use href="#i-izq"/></svg><svg aria-hidden="true"><use href="#i-der"/></svg>
            </button>
          </div>
        </div>
        <p class="ad__texto" aria-live="polite"></p>
        ${pares.length > 1 ? `<div class="ad__ctrl">
          <button class="ad__flecha" type="button" data-mover="-1" aria-label="Par anterior"><svg aria-hidden="true"><use href="#i-izq"/></svg></button>
          <div class="ad__puntos">${pares.map((_, n) => `<button class="ad__punto" type="button" data-par="${n}" aria-label="Ver par ${n + 1} de ${pares.length}"></button>`).join("")}</div>
          <button class="ad__flecha" type="button" data-mover="1" aria-label="Par siguiente"><svg aria-hidden="true"><use href="#i-der"/></svg></button>
        </div>` : ""}
      </div>`;
    const marco = $(".ad__marco", raiz), manija = $(".ad__manija", raiz);

    function poner(p) {
      pos = Math.max(0, Math.min(100, p));
      marco.style.setProperty("--pos", pos + "%");
      manija.setAttribute("aria-valuenow", String(Math.round(pos)));
      manija.setAttribute("aria-valuetext", `${Math.round(pos)}% antes, ${100 - Math.round(pos)}% después`);
    }
    function verPar(n) {
      actual = (n + pares.length) % pares.length;
      const p = pares[actual];
      const txt = p.texto || "";
      $(".ad__img-antes", raiz).src = p.antes;
      $(".ad__img-antes", raiz).alt = "Antes" + (txt ? ": " + txt : "");
      $(".ad__img-despues", raiz).src = p.despues;
      $(".ad__img-despues", raiz).alt = "Después" + (txt ? ": " + txt : "");
      $(".ad__texto", raiz).textContent = txt;
      $$(".ad__punto", raiz).forEach((b, k) => b.setAttribute("aria-current", String(k === actual)));
      poner(50);
    }
    // mouse y touch: la página no scrollea de costado mientras arrastrás (touch-action: pan-y)
    let arrastrando = false;
    const desdeX = (x) => { const r = marco.getBoundingClientRect(); poner(((x - r.left) / r.width) * 100); };
    marco.addEventListener("pointerdown", (e) => {
      arrastrando = true;
      marco.setPointerCapture(e.pointerId);
      desdeX(e.clientX);
      manija.focus({ preventScroll: true });
    });
    marco.addEventListener("pointermove", (e) => { if (arrastrando) desdeX(e.clientX); });
    const soltar = () => { arrastrando = false; };
    marco.addEventListener("pointerup", soltar);
    marco.addEventListener("pointercancel", soltar);
    // teclado
    manija.addEventListener("keydown", (e) => {
      const pasos = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 };
      if (e.key in pasos) { e.preventDefault(); poner(pos + pasos[e.key]); }
      else if (e.key === "Home") { e.preventDefault(); poner(0); }
      else if (e.key === "End") { e.preventDefault(); poner(100); }
    });
    raiz.addEventListener("click", (e) => {
      const m = e.target.closest("[data-mover]"), d = e.target.closest("[data-par]");
      if (m) verPar(actual + Number(m.dataset.mover));
      if (d) verPar(Number(d.dataset.par));
    });
    verPar(0);
  }
  const pares = (C.antesDespues || []).filter((p) => p && p.antes && p.despues);
  if (pares.length) {
    $("#antes-despues").hidden = false;
    Comparador($("#comparador"), pares);
  }

  /* ---------------------------------------------- tarjeta de fidelidad */
  (function () {
    const premios = [C.fidelidad.premio1, C.fidelidad.premio2];
    const iconos = ["#i-tijera", "#i-sillon"];
    const giros = [-14, 9, -6, 12, -10, 7, -15, 5];
    $$(".tarjeta__fila").forEach((fila, f) => {
      let html = "";
      for (let n = 1; n <= 4; n++) {
        html += `<span class="sello" data-sello="${f * 4 + n}">${n}<span class="sello__marca" style="--giro:${giros[f * 4 + n - 1]}deg"><svg aria-hidden="true"><use href="#i-tijera"/></svg></span></span>`;
        if (n < 4) html += `<span class="puntitos" aria-hidden="true"><i></i><i></i><i></i></span>`;
      }
      html += `<span class="premio" data-premio="${f + 1}"><svg aria-hidden="true"><use href="${iconos[f]}"/></svg><p>${esc(premios[f].linea1)}<b>${esc(premios[f].linea2)}</b></p></span>`;
      fila.innerHTML = html;
    });
  })();

  /* ---------------------------------------------- vista previa de WhatsApp (modo muestra) */
  const horaAhora = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  function vistaPreviaWhatsApp(texto, titulo) {
    const viejo = $(".wa-root");
    if (viejo) viejo.remove();
    const quienAbrio = document.activeElement;
    const root = document.createElement("div");
    root.className = "wa-root";
    root.innerHTML = `
      <div class="wa-fondo"></div>
      <div class="wa-caja" role="dialog" aria-modal="true" aria-labelledby="wa-titulo">
        <div class="wa-caja__cabeza">
          <h2 id="wa-titulo">${esc(titulo || "Así le llega tu mensaje a " + C.negocio.apodo)}</h2>
          <button class="wa-x" type="button" aria-label="Cerrar"><svg aria-hidden="true"><use href="#i-x"/></svg></button>
        </div>
        <div class="wa-tel">
          <div class="wa-tel__barra">
            <img src="img/marca/isotipo.png" alt="">
            <div><b>${esc(C.negocio.apodo)} · ${esc(C.negocio.nombre)}</b><small>${esc(C.negocio.telefonoVisible)}</small></div>
          </div>
          <div class="wa-tel__chat">
            <div class="wa-burbuja"><p>${esc(texto)}</p>
              <span class="wa-meta">${horaAhora()} <svg viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6.5l3 3 6-7M7 9.5l1 1 6-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            </div>
          </div>
        </div>
        <p class="wa-nota">Es una muestra: no se envía nada. En la web real se abre WhatsApp con este mensaje listo para mandar.</p>
        <button class="btn btn--oro btn--bloque wa-ok" type="button">Entendido</button>
      </div>`;
    document.body.appendChild(root);
    document.documentElement.style.overflow = "hidden";
    const cerrar = () => {
      root.remove();
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", teclas);
      if (quienAbrio && quienAbrio.focus) quienAbrio.focus();
    };
    const teclas = (e) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "Tab") {
        const b = $$("button", root), primero = b[0], ultimo = b[b.length - 1];
        if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
        else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
      }
    };
    document.addEventListener("keydown", teclas);
    $(".wa-fondo", root).addEventListener("click", cerrar);
    $(".wa-x", root).addEventListener("click", cerrar);
    $(".wa-ok", root).addEventListener("click", cerrar);
    if (window.gsap && !reduce.matches) gsap.from($(".wa-caja", root), { y: 24, autoAlpha: 0, duration: 0.4, ease: "power3.out" });
    $(".wa-ok", root).focus();
  }

  // En modo muestra, cualquier link a wa.me muestra la vista previa en vez de abrir WhatsApp
  if (muestra) {
    $("#muestra-aviso").hidden = false;
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
      if (!a) return;
      e.preventDefault();
      e.stopPropagation();
      let texto = "";
      try { texto = new URL(a.href).searchParams.get("text") || ""; } catch (err) { /* nada */ }
      const esTurno = a.hasAttribute("data-wa-turno");
      vistaPreviaWhatsApp(texto || C.mensajeWhatsApp.consulta, esTurno ? "Así le llega el turno a " + C.negocio.apodo : null);
    }, true);
  }

  /* ---------------------------------------------- botón flotante */
  // Se esconde mientras estás en Turnos (ya estás ahí) y arriba de todo.
  (function () {
    const flot = $(".flotante");
    const turnos = $("#turnos");
    let enTurnos = false;
    const pintar = () => flot.classList.toggle("oculto", enTurnos || window.scrollY < 200);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => { enTurnos = en.isIntersecting; pintar(); }, { threshold: 0.12 }).observe(turnos);
    }
    window.addEventListener("scroll", pintar, { passive: true });
    pintar();
  })();

  /* ---------------------------------------------- compartido con turnos.js y motion.js */
  window.GC = { C, muestra, plata, pad, esc, waLink, vistaPreviaWhatsApp, reduce };
})();
