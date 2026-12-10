# Enrique Cruz Automóviles: la web

> Este proyecto sirve también de plantilla para otros concesionarios: todo lo propio del cliente está en `cliente/config.js`. Los pasos para montar una web nueva están en [PLANTILLA.md](PLANTILLA.md).

Web del concesionario hecha con Next.js. Funciona tal cual está: enseña los 34 coches que había en la web antigua
(`data/coches.json` y `public/fotos`). Cuando se conecta Firebase, los coches pasan a gestionarse desde el panel.

## Qué hay

- **Web pública**: portada, listado con filtros (`/coches`, `/premium`, `/furgonetas`, `/oportunidades`), ficha de cada coche (`/coches/…`), favoritos y páginas legales.
- **Panel del equipo** (`/panel`): añadir coches paso a paso, subir fotos, cambiar precios, marcar como reservado o vendido, ver quién ha pedido que le llamen y cambiar el interés de la financiación.
- **Para Google**: título y descripción propios en cada página, datos estructurados de cada coche, mapa del sitio y redirección de las direcciones de la web antigua.

## Ponerla en marcha

### 1. Publicarla en Vercel
1. En vercel.com, **Add New > Project** y elegir este repositorio. No hay que tocar ningún ajuste.
2. Con eso la web ya está en línea con los coches iniciales, en una dirección de prueba `…vercel.app`. La web antigua no se ve afectada.
   Mientras esté en pruebas pide a Google que no la indexe, para no competir con la web antigua.

### 2. Crear el proyecto de Firebase (para el panel)
1. En console.firebase.google.com, **Crear proyecto**.
2. **Authentication** > Método de acceso > activar **Correo electrónico/contraseña**. En **Usuarios**, añadir uno por cada persona del equipo.
   En **Configuración > Acciones de usuario**, desmarcar **Habilitar creación (registro)**: así nadie más puede crearse una cuenta.
3. **Firestore Database** > Crear base de datos (modo producción). En **Reglas**, pegar el contenido de `firestore.rules` y publicar.
4. **Storage** > Comenzar (pide activar el plan Blaze, de pago por uso; con el volumen de un concesionario el coste es de céntimos o cero). En **Reglas**, pegar `storage.rules` y publicar.
5. **Configuración del proyecto > Tus apps > Web**: registrar una app y copiar los valores de `firebaseConfig`.

### 3. Conectar Firebase con Vercel
En Vercel, **Settings > Environment Variables**, crear las variables de `.env.example` con los valores del paso anterior y volver a desplegar (**Deployments > Redeploy**).

### 4. Cargar los coches
Entrar en `/panel` con uno de los usuarios creados y pulsar **Cargar los 34 coches**. Desde ese momento la web lee los coches del panel.

### 5. Apuntar el dominio
En Vercel, **Settings > Domains**, añadir `www.enriquecruzautomoviles.com` y seguir las instrucciones para cambiar los DNS donde esté registrado el dominio.
Después, en **Settings > Environment Variables**, crear `NEXT_PUBLIC_SITE_URL` con el valor `https://www.enriquecruzautomoviles.com` y volver a desplegar: es lo que permite que Google la indexe.
La web antigua deja de verse al cambiar los DNS; las direcciones antiguas de los coches llevan solas a las nuevas.

## Lo que falta por completar
- Datos legales marcados entre corchetes en `/aviso-legal`, `/privacidad` y `/cookies` (están en `lib/web.js`, en `LEGAL`).
- Tres respuestas de preguntas frecuentes (en `lib/web.js`, en `FAQ`).
- El interés real de la financiación: se cambia en el panel, en **Ajustes**.

## Para quien toque el código
- `lib/web.js` monta todas las páginas públicas (el mismo código en el servidor y en el navegador) y les da vida. Los estilos están en `app/globals.css` y `app/premium.css`.
- `lib/datos.ts` lee los coches de Firestore y, si no hay conexión o está vacío, usa `data/coches.json`.
- `app/panel/` es el panel. `firestore.rules` y `storage.rules` son las reglas de seguridad.
- En local: `npm install` y `npm run dev`. Para probar el panel sin tocar el proyecto real, arrancar los emuladores (`firebase emulators:start --project demo-eca`) y poner `NEXT_PUBLIC_FIREBASE_EMULADOR=1` junto a valores de prueba en `.env.local`.
- `prototipo/` y `scripts/prototipo.*` son el prototipo de diseño de una sola página con el que se aprobó el aspecto; la web real ya no depende de él.
