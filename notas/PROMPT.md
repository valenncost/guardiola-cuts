# Guardiola Cuts — web de la barbería (proyecto de Cono)

Armá desde cero la web de **Guardiola Cuts**, una barbería de hombres de Bahía Blanca.
Es un trabajo real de la agencia Cono: tiene que quedar a nivel portfolio, impecable en el celu.

Antes de diseñar, usá la skill **frontend-design** y las skills de **GSAP** que están instaladas.

---

## Reglas

- Trabajá **solo dentro de esta carpeta** (`CONO/demos/barberia`).
- Podés **leer** `../consultorio/` como referencia, pero no la modifiques. Es la demo de Lumen y tiene un flujo de turnos parecido (`js/booking.js`) y una vista previa de WhatsApp (`vistaPreviaWhatsApp` en `js/store.js`).
- No hagas `git push`, no publiques ni conectes nada externo.
- El sitio es estático: HTML, CSS y JS puro, sin frameworks y sin paso de build. Se tiene que poder abrir con doble clic en `index.html`.
- GSAP 3.13 y ScrollTrigger desde cdnjs. Las fuentes, de Google Fonts.
- Todos los datos editables van en **`config.js`**: textos, precio, horarios, teléfono, redes, fotos, antes/después. Comentá cada bloque en castellano simple.
- Escribí todos los textos en castellano rioplatense, con voseo ("sacá tu turno", "elegí el día"). Nada de "tú".

## Estructura

```
index.html
config.js
css/estilos.css
js/app.js        (render desde config + interacciones)
js/turnos.js     (el flujo de reserva)
js/motion.js     (animaciones GSAP)
img/marca/logo.png, isotipo.png, icono-180.png, icono-512.png   (ya están)
img/cortes/corte-1.jpg … corte-7.jpg   (ya están, 960x1280, verticales)
img/videos/giro-1.mp4, giro-2.mp4 (+ .jpg de póster)   (ya están, verticales, sin audio, 4 s)
img/antes-despues/   (vacía por ahora)
referencias/         (tarjeta personal, tarjeta de fidelidad y captura del IG; solo para mirar)
README.md            (cómo cambiar datos y cómo sumar fotos de antes/después)
```

## Datos del negocio

- Nombre: **Guardiola Cuts**. Barbero: Alejandro Guardiola.
- Rubro: barbería de hombres. **Solo cortes**, no hace barba.
- Precio: **Corte $15.000**. Duración: **45 minutos**.
- Días: **martes a sábado, de 10 a 17 h**. Domingo y lunes, cerrado.
- Dirección: **Av. Alem y 1ro de Mayo, Bahía Blanca**.
- WhatsApp: **+54 291 509-5501**. En config va como `5492915095501`.
- Instagram: **@guardiolacuts** (https://instagram.com/guardiolacuts). Personal: @_aleguardiola.
- TikTok: **@guardiolacuts** (https://www.tiktok.com/@guardiolacuts). Sube videos graciosos de la barbería.

## Marca

- Fondo **azul marino `#102032`**. Usá variaciones más oscuras y más claras para las cards.
- **Dorado `#CFA550`** para acentos, líneas, números y botones principales.
- Blanco hueso para el texto.
- El logo es una G grande con una tijera adentro, "UARDIOLA" en romana clásica y "CUTS" en itálica. Está en `img/marca/logo.png`, con transparencia, para fondo oscuro.
- Tipografía: una romana elegante de mayúsculas para títulos y etiquetas cortas, que combine con el logo (por ejemplo Cinzel o Cormorant), y una sans moderna y legible para el resto (por ejemplo Manrope o Inter Tight).
- El clima tiene que ser de barbería premium pero de barrio: oscuro, dorado, fino, con textura sutil (grano o ruido). Nada de clichés de barber pole ni bigotes.

## Secciones (en este orden)

1. **Nav**: logo a la izquierda. Links: Cortes, Turnos, Tarjeta, Dónde. Botón dorado "Sacar turno". En mobile, menú hamburguesa más el botón visible.
2. **Hero**:
   - `giro-1.mp4` en loop, muted y playsinline, dentro de un marco vertical elegante (por ejemplo un arco o un rectángulo con borde dorado fino).
   - Título corto y con onda, por ejemplo: "Tu corte, a otro nivel."
   - Bajada: "Barbería en Bahía Blanca · Martes a sábado, 10 a 17 h".
   - Chip "Corte $15.000".
   - Botones "Sacar turno" y "Ver cortes".
   - Entrada animada con GSAP: logo, título por líneas, video.
3. **Cortes**: galería con las 7 fotos.
   - En mobile, carrusel horizontal con scroll-snap y arrastre.
   - En desktop, grilla tipo masonry o escalonada.
   - Tocar una foto la abre en un lightbox simple: flechas, swipe, cerrar con Esc o tocando afuera.
   - No les pongas nombres a los cortes.
4. **Antes y después**: comparador con barra deslizante.
   - Las dos fotos van superpuestas y una barra vertical con manija dorada se arrastra a izquierda y derecha. A la izquierda "Antes", a la derecha "Después".
   - Tiene que andar con mouse, con touch (sin que la página haga scroll horizontal mientras arrastrás) y con teclado (flechas).
   - Va en un componente reutilizable que lee `config.antesDespues = [{ antes, despues, texto }]`.
   - Si hay varios pares, se cambia entre ellos con puntitos o flechas.
   - **Ahora el array está vacío: si está vacío, la sección no se muestra.** Explicá en el README cómo sumar pares: dos fotos con el mismo encuadre en `img/antes-despues/`.
5. **Turnos**: lo más importante. Es un flujo de pasos claro y grande para el dedo.
   1. **Día**: los próximos 14 días en una tira horizontal. Solo de martes a sábado; domingo y lunes no aparecen o aparecen tachados.
   2. **Horario**: turnos cada 45 min desde las 10:00, y el último que termine a las 17:00 (10:00, 10:45, 11:30 … 16:15). Si el día es hoy, los horarios que ya pasaron salen deshabilitados.
   3. **Tus datos**: nombre (obligatorio) y un comentario opcional, por ejemplo "quiero un taper".
   4. **Confirmar**: resumen con día, hora, "Corte · $15.000 · 45 min" y nombre. Botón "Pedir turno por WhatsApp".
   - Al confirmar, **no se guarda nada**. Se abre `https://wa.me/5492915095501?text=...` con este mensaje armado:
     > ¡Hola Ale! Quiero sacar un turno 💈
     > 📅 Sábado 24/10
     > 🕐 11:30 hs
     > ✂️ Corte ($15.000)
     > 👤 Nombre: Juan
     > 📝 Comentario: …  (solo si escribió algo)
   - Al lado o debajo, una aclaración: "El turno queda confirmado cuando Ale te responde."
   - **Modo muestra**: si la URL tiene `?muestra`, o `config.modoMuestra` es true, NO se abre WhatsApp. En su lugar se muestra una vista previa linda del chat de WhatsApp con ese mensaje (burbuja verde, estilo WhatsApp) y el texto "Así le llega el turno a Ale". Copiá la idea de `vistaPreviaWhatsApp` de `../consultorio/js/store.js`. En modo muestra también se interceptan los otros links de wa.me del sitio. Esto sirve para que la gente que entra desde el portfolio de Cono no le escriba de verdad a Ale.
6. **Precio**: una card simple.
   - "Corte — $15.000", "45 minutos", "Solo cortes, sin barba", "Martes a sábado, 10 a 17 h".
   - Botón "Sacar turno".
   - Puede ir integrada al bloque de turnos si queda mejor.
7. **Tarjeta de fidelidad**: recreá la tarjeta de `referencias/tarjeta-fidelidad.pdf` en HTML y CSS.
   - Fondo marino, 2 filas de 4 círculos dorados numerados 1 al 4. Al final de la fila 1 va "Corte 50% OFF" y al final de la fila 2 "Corte GRATIS".
   - Al entrar en pantalla, los sellos se van "estampando" uno por uno con GSAP: escala con rebote y un tilde o la tijera.
   - Texto: "Cada corte suma un sello. Al 4° tenés 50% off, y al 8° te lo regalamos." y "Pedí tu tarjeta en la barbería."
8. **Detrás del sillón**:
   - `giro-2.mp4` en loop dentro de un marco tipo celular.
   - Texto: "En TikTok subimos lo que pasa en la barbería. Spoiler: nos reímos bastante."
   - Botones a TikTok e Instagram.
   - No embebas TikTok ni Instagram (pesan mucho): solo links.
9. **Dónde estamos**:
   - Dirección y horarios.
   - Botón "Cómo llegar", que abre Google Maps con la búsqueda "Av. Alem y 1ro de Mayo, Bahía Blanca".
   - Un mapa embebido con iframe de Google Maps (`https://maps.google.com/maps?q=...&output=embed`), con `loading="lazy"` y filtro oscuro para que combine.
10. **Footer**:
    - Logo, redes, horarios y "© 2026 Guardiola Cuts".
    - Un crédito chiquito y discreto: "Web hecha por Cono", con link a https://instagram.com/cono.agency.

Además, un **botón flotante de WhatsApp** dorado, abajo a la derecha, que lleva a la sección Turnos. No abre WhatsApp directo.

## Calidad

- Mobile first, probado a 360, 390 y 430 px de ancho, sin scroll horizontal. En desktop, contenido centrado hasta unos 1200 px.
- Los videos: `autoplay muted loop playsinline preload="metadata"` con póster. Que se pausen cuando no están en pantalla (IntersectionObserver).
- Las imágenes van con `loading="lazy"`, salvo las del hero.
- `prefers-reduced-motion`: sin animaciones, todo visible.
- Si GSAP no carga, todo se tiene que ver igual.
- Accesibilidad: foco visible dorado, labels, `aria` en el comparador, el lightbox y los pasos de turnos, y contraste correcto.
- SEO básico:
  - title "Guardiola Cuts · Barbería en Bahía Blanca" y meta description;
  - Open Graph con `img/marca/icono-512.png`;
  - favicon con `img/marca/icono-180.png`;
  - JSON-LD de tipo `BarberShop` con dirección, horario, teléfono y precio.
- Sin errores en la consola.

## Al terminar

1. Revisá el flujo de turnos completo, en modo normal y con `?muestra`.
2. Escribí `README.md`, corto y en castellano simple:
   - qué cambiar en `config.js`;
   - cómo sumar fotos de antes/después;
   - cómo cambiar el precio o los horarios.
3. Decime en 5 líneas qué hiciste y cómo abrirlo.
