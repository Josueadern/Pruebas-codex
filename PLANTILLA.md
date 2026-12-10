# Cómo montar la web de otro concesionario con esta base

Este proyecto es a la vez la web de un cliente y la plantilla para los siguientes. Todo lo propio de cada concesionario está en tres sitios; el resto (buscador, fichas, favoritos, calculadora, panel de empleados, posicionamiento) no se toca.

## Lo que se cambia

| Qué | Dónde |
|---|---|
| Nombre, teléfono, WhatsApp, correo, dirección, horario, redes, color de marca, textos de portada, preguntas frecuentes y textos para Google | `cliente/config.js` |
| Logo, foto del concesionario e icono de la pestaña | `public/logo.jpg`, `public/concesionario.jpg`, `public/icono.png` (los nombres se pueden cambiar en `cliente/config.js`) |
| Coches de partida y sus fotos | `data/coches.json` y `public/fotos/` |

## Pasos

1. **Copiar el proyecto.** Crear un repositorio nuevo y privado en GitHub con el contenido de este (sin el historial). Cambiar `name` en `package.json`.
2. **Rellenar `cliente/config.js`** con los datos del cliente nuevo. Cada campo lleva al lado una nota de para qué sirve. Poner una `clave` distinta.
3. **Cambiar las imágenes** de `public/`. Si el logo tiene otro tamaño, apuntar su ancho y alto en la configuración.
4. **Coches.**
   - Si el cliente tiene una web con sus coches, se copian de ahí a `data/coches.json` y sus fotos a `public/fotos/`. `scripts/preparar.py` es el que se usó la primera vez y sirve de ejemplo; hay que adaptarlo a cada web de origen.
   - Si empieza de cero, dejar `data/coches.json` como una lista vacía (`[]`), borrar `public/fotos/` y cargar los coches desde el panel.
   - `data/coches-web-antigua.json` y `scripts/` son del primer cliente: se pueden borrar.
5. **Direcciones antiguas.** `next.config.mjs` redirige las direcciones de un WordPress (`/index.php/...`) usando el campo `slugAntiguo` de cada coche. Si la web antigua tiene otra forma de dirección, se adapta ahí; si no hay web antigua, se quitan.
6. **Comprobar.** `npm install`, `npm run build` y buscar que no quede nada del cliente anterior:
   `grep -rniE "nombre-o-teléfono-del-cliente-anterior" app components lib cliente data`
7. **Publicar.** Importar el repositorio en Vercel como proyecto nuevo (preset Next.js). Mientras no exista la variable `NEXT_PUBLIC_SITE_URL`, Google no la indexa.
8. **Activar el panel.** Un proyecto de Firebase nuevo para este cliente, siguiendo el `README.md`. Nunca se comparte Firebase entre clientes.

## Qué revisar siempre con el cliente

- Las promesas comerciales de `cliente/config.js` (garantía, entrega, financiación, taller): las de la plantilla son del primer cliente y no valen para otro sin confirmarlas.
- Las respuestas vacías de las preguntas frecuentes y los datos entre corchetes de las páginas legales.
- El plazo y el interés de la financiación.

## Lo que no está en la configuración

- Las secciones son fijas: Todos, Premium, Furgonetas y Oportunidades. Una sección sin coches no aparece en la portada.
- El diseño (tipografía, tamaños, efectos) está en `app/globals.css` y `app/premium.css`. Solo el color de marca sale de la configuración.
- Los textos generales de la web (botones, filtros, avisos) están en `lib/web.js` y sirven para cualquier concesionario.
