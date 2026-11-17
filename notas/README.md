# Guardiola Cuts · web

Para verla, hacé doble clic en `index.html`. No hace falta instalar nada.

## Cambiar datos

Casi todo se cambia en **`config.js`**. Abrilo con cualquier editor de texto (el Bloc de notas sirve), cambiá lo que está entre comillas y guardá. No borres comas, llaves `{ }` ni corchetes `[ ]`.

- **Textos**: bloque `textos` (títulos y bajadas de cada sección).
- **Teléfono y redes**: bloque `negocio`. El WhatsApp va sin `+` ni espacios: `5492915095501`.
- **Mensaje de WhatsApp**: bloque `mensajeWhatsApp` (el primer renglón del turno).
- **Fotos de cortes**: bloque `fotosCortes`. Copiá la foto en `img/cortes/` (vertical, ideal 960 x 1280) y sumá un renglón con su nombre.
- **Videos**: bloque `videos`.
- **Modo muestra**: `modoMuestra: true` hace que el botón de WhatsApp muestre una vista previa en lugar de escribirle a Ale. También se activa abriendo la web con `?muestra` al final de la dirección (sirve para el portfolio).

El título y la descripción para Google están arriba de todo en `index.html` (`<title>` y `description`).

## Cambiar el precio o los horarios

- **Precio**: en `corte`, cambiá `precio: 15000` (solo el número, sin `$` ni puntos). Se actualiza en toda la web y en el mensaje de WhatsApp.
- **Duración**: `duracion: 45` (en minutos). Hay un turno cada esa cantidad de minutos.
- **Días**: en `horarios`, `dias: [2, 3, 4, 5, 6]` (0 = domingo, 1 = lunes … 6 = sábado).
- **Horario**: `apertura: "10:00"` y `cierre: "17:00"`. El último turno es el que termina antes del cierre.
- **Texto de horario**: `texto: "Martes a sábado, 10 a 17 h"`. Si cambiás días u horas, cambiá también este texto y la bajada del hero (`textos.hero.bajada`).
- **Feriados o vacaciones**: sumá fechas en `cerrados`, así: `"2026-12-25"`.

## Sumar fotos de antes y después

1. Sacá dos fotos con **el mismo encuadre** (misma distancia y ángulo): una antes y otra después del corte.
2. Guardalas en `img/antes-despues/`, por ejemplo `juan-antes.jpg` y `juan-despues.jpg`.
3. En `config.js`, dentro de `antesDespues: [ ]`, sumá un renglón:

```js
antesDespues: [
  { antes: "img/antes-despues/juan-antes.jpg", despues: "img/antes-despues/juan-despues.jpg", texto: "Taper con textura arriba" },
],
```

Mientras la lista esté vacía, la sección no aparece. Si cargás más de un par, aparecen flechas y puntitos para pasar de uno a otro.

## Archivos

- `index.html`: la estructura de la página.
- `config.js`: los datos (lo único que hace falta tocar).
- `css/estilos.css`: colores, tipografías y diseño.
- `js/app.js`: arma la página con los datos, galería, visor de fotos y antes/después.
- `js/turnos.js`: el paso a paso para sacar turno.
- `js/motion.js`: las animaciones.
