# Andrea García · Maquillaje y Peinados

Sitio web completo con **agenda de reservas online** y **panel de administración**, construido a partir del mockup de diseño.

- **Frontend:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · GSAP + Lenis (animaciones, transiciones de página con el logo y scroll suave)
- **Backend:** Route Handlers de Next.js · libSQL/SQLite (archivo local o [Turso](https://turso.tech) en producción) · Zod · JWT (jose)
- **Tipografías:** Newsreader (títulos, siempre en estilo regular) y DM Sans (textos), auto-alojadas

![Mockup vs implementación](docs/screenshots/mockup-vs-implementacion.jpg)

---

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # completá los valores
npm run dev                  # http://localhost:3000
```

La base de datos se crea sola en `data/andrea-garcia.db` la primera vez.

**Panel de administración:** <http://localhost:3000/admin>
En desarrollo, si no configuraste credenciales, podés entrar con `admin@andreagarcia.com` / `andrea-dev-2026` (solo funciona con `npm run dev`).

### Credenciales de producción

```bash
npm run admin:hash -- "una-contraseña-larga-y-segura"   # → ADMIN_PASSWORD_HASH='scrypt$...'
npm run secret                                          # → SESSION_SECRET
```

Cargá en las variables de entorno: `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` (entre comillas simples), `SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL`.

### Scripts

| Script                       | Qué hace                                  |
| ---------------------------- | ----------------------------------------- |
| `npm run dev`                | Servidor de desarrollo                    |
| `npm run build` / `start`    | Build y servidor de producción            |
| `npm run lint` / `typecheck` | ESLint y TypeScript                       |
| `npm run format`             | Formatea con Prettier                     |
| `npm run admin:hash`         | Genera el hash de la contraseña del panel |
| `npm run secret`             | Genera un secreto aleatorio para sesiones |

---

## Cómo personalizar

Todo el contenido editable está en **`src/content/`**:

| Archivo           | Qué contiene                                                                   |
| ----------------- | ------------------------------------------------------------------------------ |
| `site.ts`         | Nombre, logo, WhatsApp, email, dirección, horarios visibles, redes, moneda, menú |
| `media.ts`        | **Todas las imágenes y el video** del sitio (ver abajo)                        |
| `services.ts`     | Servicios: nombre, precio, duración (define los turnos), textos, qué incluye   |
| `gallery.ts`      | Fotos de la galería de Resultados (con categoría)                              |
| `testimonials.ts` | Opiniones destacadas fijas (las nuevas se moderan desde el panel)              |
| `faqs.ts`         | Preguntas frecuentes                                                           |

### Imágenes

- **Servicios y galería de resultados:** usan las fotos en alta definición de `/public` (`maqpro.jpeg`, `maqpro2.jpeg`, `maqnov.jpeg`, `pein.jpeg`, `pein2.jpeg`). Se asignan en `src/content/services.ts` (objeto `photos`) y `src/content/gallery.ts`. Para sumar fotos a "Belleza real, resultados reales", copiá la imagen a `/public` y agregá una línea en `gallery.ts`.
- **Resto del sitio:** las fotos en `public/media/` (hero, sobre mí, opiniones…) son provisorias, recortadas del mockup. Reemplazalas con el mismo nombre de archivo o cambiá el `src` en `src/content/media.ts`.
- `position` (por ejemplo `'center 30%'`) elige el encuadre. Si un espacio tiene `src: null`, se muestra un placeholder elegante.

### Videos

- **Portada y "Ver video":** el reel de marca: primero el video y después las fotos de servicios `maqpro`, `maqnov` y `pein` (`reelScenes` en `src/content/services.ts`). En la portada se reproduce solo, en loop y sin sonido, y llena todo el espacio desde el borde derecho hasta el texto, donde se funde de forma natural con el fondo. "Ver video" lo abre en un cuadro con la forma del video, a todo el alto de la pantalla, con controles y sonido. El componente es `src/components/video/ReelStage.tsx`.
- **Versión HD del video:** `videoelegible.mp4` mide 480×848 px, así que para que se vea nítido ocupando toda la portada se generaron versiones HD agrandando cada cuadro con súper-resolución (Real-ESRGAN), con el mismo audio: `videoelegible-hd.mp4` (1200×2120, PC), `videoelegible-hd-mobile.mp4` (900×1590, celular) y `videoelegible-uhd.mp4` (1920×3392, pantallas Retina o muy grandes), en `public/media/hd/`. Cada dispositivo carga solo la suya. Lo mismo con las fotos del reel `maqpro`, `maqnov` y `pein` (`public/media/hd/*-hd.jpg`, objeto `photosHD`). Los originales siguen en `/public` sin tocar. Si subís un video propio en alta resolución, cambiá `src`, `srcMobile`, `srcUHD`, `poster`, `width` y `height` en `media.reelVideo`.
- El video y las fotos se muestran tal cual: sin desenfoques, sin filtros y sin capas encima del video (los cambios de escena son solo fundidos de opacidad).
- Si preferís un video propio completo para "Ver video", cargalo en `media.heroVideo` (`src` local o `embedUrl` de YouTube/Vimeo).
- **Preguntas frecuentes:** el encabezado usa `/public/preguntasfrecuentes.mp4` de fondo (`media.faqVideo`).
- **Celular:** la foto o el video de cada encabezado se muestra arriba del título, a todo el ancho y con su proporción real, sin máscaras, filtros ni movimientos encima (se ve nítido, tal cual). En la PC conserva su diseño lateral.

### Calidad de imagen

Ninguna foto ni video se muestra más grande que su resolución original. Cada imagen declara su `width`/`height` reales en `src/content/` y, si el espacio es más grande, se muestra a su tamaño real con bordes difuminados sobre una copia desenfocada. Al cambiar una foto, actualizá esos dos números.

### Zoom y pantallas grandes

El diseño es fluido: hasta 1440 px se ve tal cual el mockup y, entre 1440 y 2880 px (pantallas grandes o zoom alejado), todo escala en proporción, sin dejar márgenes vacíos. Al acercar el zoom, la página pasa a los diseños de tablet y celular.

### Logotipo

El logotipo oficial está en `public/brand/logo-andrea-garcia.png` (generado a partir de `logotiponuevo.png`). El favicon está en `src/app/icon.png` y `src/app/apple-icon.png`. Los tamaños del logo en cada ubicación (header, menú, panel, footer) se ajustan en `src/components/ui/Logo.tsx`; la altura del header acompaña al logo (`--header-h` en `src/app/globals.css`).

---

## Funcionalidades

**Sitio público**

- Home fiel al mockup: hero con entrada animada, servicios, sobre nosotros, carrusel de resultados con lightbox, opiniones rotativas, CTA de reserva y footer con el emblema en gran tamaño.
- Detalles de autor: **transición entre páginas con el logotipo animado** (anillo dorado que se dibuja, emblema y nombre) que también funciona como indicador de carga, intro breve en la primera visita de la sesión, cinta infinita de servicios en el footer, barra flotante "Reservar cita + WhatsApp" en celulares y botón "Volver arriba". Todo respeta `prefers-reduced-motion`.
- Páginas: Servicios (+ detalle por servicio), Sobre mí, Resultados (galería filtrable), Opiniones (con formulario), Preguntas frecuentes (buscador + categorías), Contacto (formulario), legales y 404.
- **Agenda de reservas** (`/reservar`): servicio → calendario con disponibilidad real → horario → datos → confirmación. Al reservar se obtiene un código, archivo `.ics`, enlace a Google Calendar y un **link privado para gestionar o cancelar** la reserva.
- Menú móvil animado, scroll suave, animaciones de entrada, accesibilidad (teclado, foco visible, ARIA, `prefers-reduced-motion`).

**Panel `/admin`**

- **Agenda semanal** con todas las reservas, bloqueos y horarios de atención; detalle de cada reserva con cambio de estado, notas internas y contacto directo por WhatsApp.
- **Reservas:** búsqueda, filtros, alta manual (reservas por teléfono) y exportación a CSV.
- **Disponibilidad:** horario semanal (varias franjas por día), intervalo entre turnos, margen entre clientas, turnos en simultáneo, anticipación mínima, ventana de cancelación, confirmación automática y **bloqueos** de días/horarios.
- **Mensajes** del formulario de contacto y **moderación de opiniones**.

**Emails (opcional):** con `RESEND_API_KEY` se envían confirmaciones a la clienta y avisos al estudio (`NOTIFY_EMAIL`). Sin la clave, los envíos se registran en consola.

---

## Seguridad

- **CSP estricta con nonce por request** (`src/proxy.ts`), `strict-dynamic`, `frame-ancestors 'none'`, `object-src 'none'`.
- Cabeceras: HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP; sin `X-Powered-By`.
- **Panel:** contraseña con hash scrypt y comparación en tiempo constante, sesión JWT HS256 en cookie `__Host-` `HttpOnly; Secure; SameSite=Strict` (8 h), rate limit de login, doble verificación (proxy + servidor).
- **APIs:** validación con Zod, límite de tamaño de body, `Content-Type` obligatorio, verificación de origen (CSRF), rate limiting por IP y por email, honeypot y tiempo mínimo anti-bots.
- **Reservas:** transacción de escritura que re-verifica el horario (sin doble reserva); el link de gestión usa un token aleatorio de 256 bits del que solo se guarda el hash SHA-256.
- SQL siempre parametrizado; exportación CSV protegida contra _formula injection_; sin datos personales en los logs.

> El rate limiter es en memoria (ideal para un servidor). Si desplegás en varias instancias serverless, reemplazalo por Redis/Upstash en `src/lib/security/rate-limit.ts`.

---

## Despliegue

**Vercel (recomendado):** importá el repo, cargá las variables de entorno y usá **Turso** como base (`DATABASE_URL=libsql://…` + `DATABASE_AUTH_TOKEN`), ya que el disco de Vercel no es persistente.

**Servidor propio / VPS:** `npm run build && npm start` detrás de NGINX con HTTPS. Con `DATABASE_URL=file:./data/andrea-garcia.db` la base queda en disco (hacé backup de la carpeta `data/`).

Configurá `BUSINESS_TIMEZONE` (por defecto `America/Montevideo`) para que la agenda use la hora del estudio.

---

## Estructura

```
src/
  app/(site)/        páginas públicas
  app/admin/         login y panel
  app/api/           endpoints (públicos y /api/admin)
  components/        UI, secciones, reservas, admin, animación, video
  content/           ← contenido editable (textos, precios, imágenes)
  lib/               base de datos, disponibilidad, seguridad, auth, emails
  proxy.ts           CSP + protección del panel
public/media/        ← tus fotos y videos
public/brand/        logotipo
```
