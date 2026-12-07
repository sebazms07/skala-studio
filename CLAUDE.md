# CLAUDE.md — Skala Studio Web

Sitio web de **Skala Studio** (Instagram [@skalastudio.sk](https://www.instagram.com/skalastudio.sk/)), estudio de
arquitectura, diseño interior y **mobiliario a medida**. Web moderna estilo Awwwards, multi-página,
bilingüe (ES/EN), con animaciones fluidas y un **configurador 3D de cocina** interactivo.

- **En vivo:** https://sebazms07.github.io/skala-studio/
- **Repo:** https://github.com/sebazms07/skala-studio (rama `main`)
- **Raíz del proyecto:** `~/Documents/claude/skala-web`

---

## Stack

| Área | Tecnología |
|------|-----------|
| Framework | Vue 3 (`<script setup>` / Composition API) + Vite 8 |
| Ruteo | Vue Router 4 (`createWebHistory`) — transición de cortina entre páginas |
| i18n | vue-i18n 11 (`legacy: false`), ES por defecto + EN |
| Animación declarativa | **motion-v** (Motion para Vue) — hover/press, stagger, `AnimatePresence` |
| Animación scroll | **GSAP** + ScrollTrigger (reveals, parallax, split-text) |
| Scroll | **Nativo**, sin librería (Lenis se quitó: ver Gotchas) |
| 3D | **Three.js** (solo en el configurador, lazy-loaded) |
| Estilos | CSS puro con design tokens en `src/style.css` (sin Tailwind) |

`npm install` · `npm run dev` (puerto configurable) · `npm run build` · `npm run preview`
En este entorno el dev server se lanza con la config **"skala-web"** de `.claude/launch.json` (puerto 5175).

---

## Identidad visual (design system)

Generado con el skill `ui-ux-pro-max` (estilo **Swiss Modernism 2.0**, editorial cálido). Tokens en `src/style.css`:

- **Colores:** primario taupe `#a89272` (del logo), fondo crema `#faf5f2`, texto carbón `#1c1a17`,
  acento dorado `#9a6b2f`, secciones oscuras `#1c1a17`. Siempre usar las custom properties `--color-*`, no hex sueltos.
- **Tipografía:** *Playfair Display* (títulos y cursivas, serif) + *Inter* (cuerpo), vía Google Fonts
  (`index.html`). La cursiva se usa en dos sitios: `.hero__line--italic` y `.marquee__item`.
  La `f` itálica de Playfair Display remata en plano a −0.188 em y se lee como cortada; **es el diseño del
  glifo**, no un recorte, y está comprobado leyendo el contorno del binario. Se probó cambiarla por EB
  Garamond (−0.290 em, afinada) y se descartó; si vuelve a plantearse, el cambio son dos líneas, pero hay que
  compensar el cuerpo con un factor ~1.18 (su altura de x es 0.407 em frente a 0.514 em) y dividir el
  `line-height` por ese mismo factor para no descuadrar las tres líneas del titular.
- **Espaciado:** escala espaciosa `--space-1..7` (0.5rem → 9rem).
- **Motion tokens:** `--dur-fast/med/slow`, `--ease-out/in/in-out` — mismo ritmo en GSAP y motion-v.
- **Utilidades globales** (en `style.css`): `.container`, `.section`, `.section--dark`, `.label` (marcador
  editorial en mayúsculas), `.btn`/`.btn--primary`/`.btn--outline`, `.link-line` (subrayado animado),
  `.img-frame` (zoom en hover), `.global-grain` (overlay de ruido SVG fijo sobre toda la página, en `App.vue`).

El design system persistido del skill vive en `design-system/` (referencia, no se importa en código).

---

## Estructura

```
src/
├── main.js                 # createApp + router + i18n
├── App.vue                 # layout: Preloader, Navbar, RouterView (transición cortina GSAP), Footer
├── style.css               # design tokens + reset + utilidades globales
├── router/index.js         # 8 rutas, todas lazy; scrollBehavior top
├── i18n/                    # index.js + es.json + en.json  (fuente de TODOS los textos)
├── data/projects.js        # 9 proyectos reales del cliente (6 publicados) + getProject/getAdjacent
├── assets/projects/<slug>/ # fotos del cliente optimizadas (1600 px, JPEG q62)
├── composables/
│   ├── useScroll.js        # scrollToTop, stopScroll/startScroll (scroll nativo)
│   ├── useReveal.js        # GSAP ScrollTrigger por vista con gsap.context + cleanup
│   └── useKitchenScene.js  # escena Three.js del configurador (init/updateConfig/dispose)
├── components/
│   ├── TheNavbar.vue       # logo, links, selector ES/EN, menú móvil, hide-on-scroll
│   ├── TheFooter.vue       # navegación, Instagram, wordmark gigante
│   ├── ThePreloader.vue    # monograma Sk (1 vez por sesión via sessionStorage)
│   ├── SplitText.vue       # reveal de título letra-por-letra con máscara POR PALABRA (ver Gotchas)
│   ├── MarqueeText.vue     # marquee infinito CSS
│   ├── ProjectCard.vue     # card de proyecto con motion-v (while-in-view stagger)
│   ├── hero/               # AuroraShader (WebGL), GoldParticles (canvas 2D), HeroSpotlight (cursor)
│   └── configurator/       # KitchenScene.vue (canvas + fallback) + ConfigPanel.vue (controles)
├── lib/kitchen/            # lógica pura del configurador (ver sección propia)
└── views/                  # HomeView, ProjectsView, ProjectDetailView, ServicesView,
                            # StudioView, ContactView, KitchenConfiguratorView, DiagnosticView
```

### Rutas (`router/index.js`)
`/` Home · `/proyectos` · `/proyectos/:slug` (detalle) · `/servicios` · `/personalizador` (configurador) ·
`/diagnostico` · `/estudio` · `/contacto` · `*` → redirect a `/`. **Todas lazy** (`() => import()`).

---

## Patrones a reutilizar (importante)

- **Textos:** NUNCA hardcodear strings en componentes. Van en `i18n/es.json` + `en.json` y se leen con
  `t('...')`, `tm('...')` (arrays/objetos) + `rt(...)`. Los nombres de opciones del configurador también.
- **Reveals de scroll:** en una vista nueva, `const root = ref(null); useReveal(root)` y marcar elementos con
  `data-reveal` (fade-up, valor = delay), `data-clip` (imagen clip-path), `data-parallax` (valor = intensidad).
- **Título de página:** usar `<SplitText :text="t('...')" :delay="0.2" />` como en las demás vistas.
- **Cabecera de vista:** patrón repetido — `.label` + `.page__title` + `.page__subtitle`, con `padding-top: 8rem`
  (para dejar espacio bajo la navbar fija).
- **Micro-interacciones:** motion-v (`:while-press`, `:while-in-view`, `AnimatePresence`). GSAP solo para scroll y
  coreografías complejas.
- **Efectos canvas/WebGL:** patrón de `AuroraShader.vue` — pausar con `IntersectionObserver`, limpiar en
  `onUnmounted`, fallback si no hay WebGL, respetar `prefers-reduced-motion`.
- **Bucles `requestAnimationFrame`:** que solo corran mientras hay algo que mover. `HeroSpotlight.vue` es el
  modelo: se para al alcanzar el cursor, vuelve a arrancar con el siguiente `pointermove` y no corre con el
  hero fuera de pantalla. Antes giraba 60 veces por segundo siempre, incluso 3.000 px por debajo del hero.

---

## Configurador 3D de cocina (`/personalizador`)

Módulo estrella: cocina moderna paramétrica que el visitante personaliza en tiempo real. **Three.js carga solo en
esta ruta** (chunk aparte ~555KB), no afecta el bundle del resto del sitio. Cocina **generada por código** (cajas,
cilindros) y **texturas procedurales en canvas** — sin modelos GLTF ni imágenes externas (cero problemas con el base path).

**Archivos:**
- `lib/kitchen/presets.js` — opciones (layouts, `cabinetColors`, `finishes`, `countertops`, `floors`) + `defaultConfig()`.
- `lib/kitchen/materials.js` — `createMaterials(config)` devuelve materiales `MeshStandardMaterial` compartidos +
  API (`setCabinetColor`, `setFinish`, `setCountertop`, `setFloor`, `setLed`, `dispose`). Texturas dibujadas en canvas
  (mármol, cuarzos, maderas, travertino, microcemento), cacheadas por clave. `textureThumb()` genera las miniaturas del panel.
- `lib/kitchen/buildKitchen.js` — `buildKitchen(layout, m)` construye el `Group` de la cocina según distribución
  (`linear`, `l`, `u`, `island`); helpers `run()`, `island()`, `tallUnit()`, `addSink()`. Devuelve `{ group, ledLights, dispose }`.
- `composables/useKitchenScene.js` — `createKitchenScene(canvas, config, {reduced})`: renderer, luces
  (DirectionalLight clave con sombras + Hemisphere + PointLight fill + PMREM RoomEnvironment), OrbitControls
  (damping, azimut/polar limitados, sin pan), loop pausado por `IntersectionObserver` + `visibilitychange`,
  `updateConfig()` (muta materiales/luces o reconstruye layout con transición GSAP) y `dispose()` completo. Devuelve `null` si no hay WebGL.
- `components/configurator/KitchenScene.vue` — canvas + `watch(config)` → `updateConfig`, `dispose` en unmount, fallback WebGL, hint.
- `components/configurator/ConfigPanel.vue` — swatches, segmented controls, miniaturas de textura, sliders, toggles.
  Todo accesible (`role="radiogroup"`, `aria-checked`, targets ≥44px).
- `views/KitchenConfiguratorView.vue` — layout responsive (visor + panel sticky en desktop / apilado en móvil),
  botón Reiniciar y CTA **"Solicitar cotización"** → `RouterLink` a `/contacto?config=<resumen>`.

**Opciones actuales (paleta "tendencias 2026", neutros cálidos + matte):**
- Distribución: Lineal · En L · En U (frente continuo de pared a pared) · Con isla.
- Gabinetes: beige, piedra/taupe, verde gris (sage), verde musgo, terracota, carbón, roble miel, nogal + acabado mate/lacado.
- Encimera: cuarzo blanco, cuarzo cachemira, mármol, cuarzo grafito, nogal, microcemento.
- Piso: roble blanqueado, roble miel, nogal, travertino, microcemento.
- Iluminación: temperatura (2700K cálida ↔ 6500K fría), intensidad, modo noche, tira LED bajo gabinetes.
- Herrajes/grifería en **dorado cepillado** (`m.brass`), electrodomésticos en acero matte (`m.metal`).

**Conexión con Contacto:** `KitchenConfiguratorView` arma un `summary` legible → query `?config=`. `ContactView.vue`
en `onMounted` lee `route.query.config` y prellena el textarea (con `configurator.quoteIntro`) + selecciona tipo "Mobiliario a medida".

Para **añadir un color/textura/layout**: agregar el id en `presets.js`, su dibujo/spec en `materials.js` (y/o caso en
`buildKitchen.js`), y las traducciones en `i18n/*.json` (`configurator.cabinetColors.*`, `.countertops.*`, `.floors.*`, `.layouts.*`).

---

## Deploy — GitHub Pages (¡leer!)

Deploy automático vía **GitHub Actions** en cada push a `main` (`.github/workflows/deploy.yml`).

- **Pages Source DEBE ser "GitHub Actions"** (Settings → Pages), NO "Deploy from a branch". Con "branch" sirve el
  código fuente crudo (`/src/main.js`) y todo rompe con 404.
- **Base path:** `vite.config.js` pone `base: '/skala-studio/'` **solo en producción** (`NODE_ENV === 'production'`),
  en dev queda `/`. Vue Router usa `createWebHistory(import.meta.env.BASE_URL)` para mantener `/skala-studio` en las rutas.
- **SPA routing:** un plugin en `vite.config.js` copia `dist/index.html` → `dist/404.html` en cada build. Así los
  reloads en rutas profundas (`/personalizador`, etc.) devuelven la app. **No** crear un `public/404.html` manual
  (sobrescribe al generado y rompe las rutas de assets).
- El workflow tiene `environment: github-pages` y `concurrency: pages` (ambos necesarios).
- El error `"Deployment failed, try again later"` del step `deploy-pages` suele ser **transitorio** → reintentar (commit vacío).
- Verificar deploy: comparar el hash de `dist/assets/index-*.js` local con el `<script>` servido en la URL en vivo.

---

## Gotchas aprendidos

- **vue-i18n y `@`:** un `@` literal en un mensaje se interpreta como sintaxis de enlace y lanza
  "Invalid linked format". Escaparlo como `{'@'}` (ej. placeholders de email en `contact.form.emailPh`).
- **SplitText / máscara:** el reveal usa una máscara `overflow:hidden` **por palabra** (no por letra), con
  relleno en los cuatro lados y margen negativo que lo compensa. No reducir ese relleno. Cuatro cosas atadas:
  - `padding-inline: 0.3em` impide que se recorten los trazos de la itálica que **se salen del ancho de su
    palabra**. La `f` de Playfair Display Italic vuela 0.244 em por la derecha, así que una palabra acabada en
    `f` se segaría sin él. Se descubrió probando EB Garamond, cuya `f` vuela 0.196 em por la izquierda y salía
    cortada en «la forma». Comprobarlo con un **diff de píxeles** entre la página con `overflow:hidden` y con
    `overflow:visible`; si difieren, algo se está recortando. Medir el vuelo con
    `measureText().actualBoundingBoxLeft` y `.actualBoundingBoxRight`, nunca a ojo ni solo con el descendente.
  - **Las letras nunca tienen capa propia, ni durante la animación.** WebKit recorta la capa de cada letra a
    su caja y se come los trazos que sobresalen (el remate superior de la `f` de Playfair vuela 0.244 em por
    la derecha, por encima de la letra siguiente). Dos cosas promocionan a capa y las dos están prohibidas en
    `.st__char`: `will-change: transform` y el `force3D: 'auto'` por defecto de GSAP, que anima con
    `translate3d()` y solo vuelve a 2D al acabar. Por eso el tween lleva `force3D: false`. Con cualquiera de
    las dos, en Safari la `f` se ve recortada **mientras dura el reveal** y se arregla sola al terminar.
    Chromium incluye ese vuelo en los límites de la capa, así que **esto no se reproduce en Chromium ni lo
    detecta un diff de píxeles hecho allí**: hay que mirarlo en Safari. Para capturarlo, alargar `duration`
    a ~10 s y hacer la captura a mitad del movimiento.
  - `padding-block: 0.35em` hace lo mismo con ascendentes y descendentes.
  - `startPercent()` calcula el desplazamiento inicial de cada letra a partir del `line-height` y el padding
    reales de su máscara, en vez de fijarlo. Tiene que dejarla por debajo del borde de la máscara, que está
    0.35em **más abajo** que la línea de texto. Con el 112% fijo de antes la tinta de los ascendentes asomaba
    2.2px en los títulos de página (`line-height: 1.1`) y se veía una barra oscura bajo el titular durante todo
    el `delay`; y un 135% fijo se habría quedado corto en la línea en cursiva, que lleva el interlineado aún más
    apretado. El `translateY(165%)` del CSS es solo el estado previo a que arranque GSAP: holgado a propósito.
  - El `watch(() => props.text)` re-lanza la animación al cambiar de idioma. Sin él, Vue reutilizaba los `<span>`
    que ya existían pero creaba los sobrantes con el transform del CSS: en el home se quedaban 14 de 30 letras
    escondidas para siempre al pasar a inglés.
  - El stagger usa `{ amount }` acotado a 0.9s, no un `each` fijo: el titular de `/estudio` (91 letras) tardaba 3.5s.
- **Scroll nativo, sin smooth scroll.** Hubo Lenis con `duration: 1.1` y se quitó porque el scroll se notaba
  lento, sobre todo en Safari. Medido con un gesto de trackpad simulado de 549 px: la página llegaba a ir
  **224 px por detrás del dedo** y seguía deslizándose **0,74 s** después del último evento, sumando su inercia a
  la del trackpad. `lerp: 0.1` (el valor por defecto de Lenis) daba lo mismo; `lerp: 0.18` lo reducía a la
  mitad. Se probaron las variantes en Safari y se eligió el nativo, que además en Safari corre en su propio
  hilo. Contrapartida conocida: el parallax (`data-parallax`, `scrub: true`) puede ir un fotograma por detrás
  del contenido en Safari; si se nota, probar `scrub: 0.3` antes de volver a meter un smooth scroll.
- **Rendimiento: medir en Safari, no en Chromium.** Chromium y WebKit de Playwright aguantan 60 fps con todos
  los efectos del hero; Safari se comporta distinto (lo demostró el recorte de la `f`, que WebKit de Playwright
  tampoco reproduce). Para medir de verdad, una sonda temporal que muestre los fps en pantalla y se lea con una
  captura de la ventana de Safari.
- **Three.js:** `PCFSoftShadowMap` está deprecado → usar `PCFShadowMap`. Disponer SIEMPRE geometrías, materiales y
  texturas en teardown (ya implementado en `dispose()`), y `gsap.killTweensOf` de la cámara.
- **FOV móvil:** en portrait el FOV horizontal se estrecha; `useKitchenScene` sube el FOV vertical a 58 cuando `w/h < 0.9`.
- **Fotos de proyecto:** viven en `src/assets/projects/<slug>/` y se resuelven con `import.meta.glob` en
  `data/projects.js` (así Vite las hashea y respeta el base path de producción). Al agregar fotos nuevas,
  optimizarlas antes: `sips -Z 1600 -s format jpeg -s formatOptions 62`. Los originales del cliente pesan
  hasta 8 MB cada uno y **no** deben entrar al repo.
- **Proyectos sin publicar:** `data/projects.js` incluye fichas con `published: false` (Serenus, Dra. Daniela
  Acosta, Foret) — tienen texto pero el cliente aún no envió fotos. `projects` exporta solo los publicados;
  `allProjects` los incluye a todos.
- **Barra de navegación:** con 6 ítems + selector de idioma + CTA, el menú horizontal aparece desde
  **1120 px** (antes 900), pero a su tamaño normal la fila necesita ~1145 px y ahí solo hay 1030 px de
  contenido. Por eso hay una segunda media query `1120–1299 px` en `TheNavbar.vue` que comprime gaps,
  `font-size` del link y padding del CTA; con ella el margen en **español** (etiquetas más largas) es de
  solo **~27 px**. Si se agrega otro ítem o se alarga una etiqueta, hay que volver a medir esa banda.
- **Índice de tipos en Contacto:** el configurador prellena `contact.form.types[4]` ("Diseño de mobiliario").
  Si se reordena esa lista en los JSON, actualizar el índice en `ContactView.vue`.

---

## Pendientes / ideas
- **Cuestionarios del Diagnóstico de diseño:** las 3 tarjetas de `/diagnostico` esperan las URLs de Typeform
  del cliente (constante `forms` en `DiagnosticView.vue`). Sin URL muestran "Disponible muy pronto".
- **Fotos que faltan:** Serenus, Dra. Daniela Acosta, Foret y Oficinas Dragon Jar (este último ni siquiera
  tiene ficha). También faltan las fotos del estudio y el equipo, y los logos de clientes para reemplazar
  la sección de valores por "Algunos de nuestros clientes".
- **Café Laureles:** las fotos entregadas son tomas de celular en obra, varias con un dedo en el encuadre;
  se publicaron solo 4. Conviene pedir una sesión nueva.
- Conectar el formulario de Contacto a un backend real (Formspree / API) — hoy solo simula el envío.
