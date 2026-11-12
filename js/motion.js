/* =========================================================
   GUARDIOLA CUTS · motion.js
   Animaciones con GSAP + ScrollTrigger.
   - Entrada del hero (logo, título por renglones, video).
   - Grilla de cortes con desfase suave al scrollear (desktop).
   - Sellos de la tarjeta que se estampan uno por uno.
   - Transición entre pasos de turnos.
   Si GSAP no carga o el usuario pidió menos movimiento, todo se ve quieto.
   ========================================================= */
(function () {
  "use strict";

  const html = document.documentElement;
  if (!window.gsap) { html.classList.remove("anim"); return; }
  const hayST = !!window.ScrollTrigger;
  if (hayST) gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    /* ---------- hero ---------- */
    const logo = document.querySelector(".nav__logo");
    const lineas = gsap.utils.toArray(".hero__linea > span");
    const resto = gsap.utils.toArray('.hero [data-anim="hero"]');
    const arco = document.querySelector(".arco");
    const video = document.querySelector(".arco__video");

    gsap.set(logo, { autoAlpha: 0, y: -12 });
    gsap.set(lineas, { autoAlpha: 1, yPercent: 110 });
    gsap.set(resto, { autoAlpha: 0, y: 18 });
    gsap.set(arco, { autoAlpha: 0, y: 40 });
    gsap.set(video, { scale: 1.18 });
    html.classList.remove("anim");

    gsap.timeline({ defaults: { ease: "power3.out" } })
      .to(logo, { autoAlpha: 1, y: 0, duration: 0.7 })
      .to(lineas, { yPercent: 0, duration: 1.05, stagger: 0.14, ease: "power4.out" }, 0.15)
      .to(arco, { autoAlpha: 1, y: 0, duration: 1.1 }, 0.35)
      .to(video, { scale: 1, duration: 1.6, ease: "power2.out" }, 0.35)
      .to(resto, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.09 }, 0.7);

    if (!hayST) return;

    /* ---------- sellos de la tarjeta ---------- */
    const tarjeta = document.querySelector("#tarjeta-fidelidad");
    const marcas = gsap.utils.toArray(".sello__marca", tarjeta);
    const giro = (el) => parseFloat(el.style.getPropertyValue("--giro")) || 0;
    marcas.forEach((m) => gsap.set(m, { autoAlpha: 0, scale: 2.3, rotation: giro(m) - 30 }));

    const tl = gsap.timeline({
      scrollTrigger: { trigger: tarjeta, start: "top 72%", once: true }
    });
    marcas.forEach((m, i) => {
      const t = i * 0.3 + (i >= 4 ? 0.35 : 0); // pausa breve entre filas
      tl.to(m, { autoAlpha: 1, scale: 1, rotation: giro(m), duration: 0.5, ease: "back.out(2.4)" }, t)
        .fromTo(m.parentElement, { scale: 1 }, { scale: 0.9, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.inOut" }, t + 0.12);
      if (i === 3 || i === 7) {
        const premio = tarjeta.querySelector(`[data-premio="${i === 3 ? 1 : 2}"]`);
        tl.fromTo(premio, { scale: 1 }, { scale: 1.1, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: "left center" }, t + 0.25);
      }
    });
  });

  /* ---------- cortes: columnas con desfase (solo desktop) ---------- */
  if (hayST) {
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      gsap.utils.toArray(".galeria > li").forEach((li, i) => {
        gsap.fromTo(li, { y: i % 2 ? 50 : 15 }, {
          y: i % 2 ? -50 : -15, ease: "none",
          scrollTrigger: { trigger: "#galeria", start: "top bottom", end: "bottom top", scrub: 0.6 }
        });
      });
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* ---------- pasos de turnos ---------- */
  // Lo llama turnos.js al cambiar de paso. Responde a lo que hizo el usuario.
  window.GC_MOTION = {
    panel(el, dir) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(el, { autoAlpha: 0, x: 22 * dir }, { autoAlpha: 1, x: 0, duration: 0.38, ease: "power2.out", clearProps: "transform,opacity,visibility" });
    }
  };
})();
