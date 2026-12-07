<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { motion, AnimatePresence } from 'motion-v'
import { stopScroll, startScroll } from '../composables/useScroll'
import { applySeo } from '../composables/useSeo'
import logo from '../assets/logo.png'

const { t, locale } = useI18n()
const route = useRoute()

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/proyectos', key: 'nav.projects' },
  { to: '/servicios', key: 'nav.services' },
  { to: '/personalizador', key: 'nav.customize' },
  { to: '/diagnostico', key: 'nav.diagnostic' },
  { to: '/estudio', key: 'nav.studio' },
]

/* Hide on scroll down, show on scroll up */
const hidden = ref(false)
const scrolled = ref(false)
let lastY = 0

function onScroll() {
  const y = window.scrollY
  scrolled.value = y > 40
  hidden.value = y > 140 && y > lastY && !menuOpen.value
  lastY = y
}

onMounted(() => {
  lastY = window.scrollY
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

/* Mobile menu */
const menuOpen = ref(false)
const burgerEl = ref(null)

/**
 * Lo que se puede tabular mientras el menú está abierto: el botón X (que vive
 * fuera del panel, por eso el diálogo no lleva aria-modal) y todo lo de dentro.
 */
function focusables() {
  const panel = document.getElementById('menu-movil')
  return [burgerEl.value, ...(panel ? panel.querySelectorAll('a, button') : [])].filter(Boolean)
}

watch(menuOpen, async (open) => {
  if (open) {
    stopScroll()
    // El menú tapa la página entera: el foco tiene que entrar en él, si no
    // quien navega con teclado sigue tabulando por detrás del overlay.
    await nextTick()
    focusables()[1]?.focus()
  } else {
    startScroll()
    burgerEl.value?.focus()
  }
})

function onKeydown(e) {
  if (!menuOpen.value) return
  if (e.key === 'Escape') {
    menuOpen.value = false
    return
  }
  if (e.key !== 'Tab') return
  // Sin esto el tabulador se escapa a la página de debajo, que está tapada.
  const items = focusables()
  if (!items.length) return
  const i = items.indexOf(document.activeElement)
  const next = e.shiftKey ? i - 1 : i + 1
  if (next < 0 || next >= items.length || i === -1) {
    e.preventDefault()
    items[e.shiftKey ? items.length - 1 : 0].focus()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  }
)

/* Locale */
function setLocale(code) {
  locale.value = code
  localStorage.setItem('skala-locale', code)
  document.documentElement.lang = code
  // El <title> y la descripción se quedarían en el idioma anterior.
  applySeo(route)
}

onMounted(() => {
  const saved = localStorage.getItem('skala-locale')
  if (saved && saved !== locale.value) setLocale(saved)
})
</script>

<template>
  <header class="nav" :class="{ 'nav--hidden': hidden, 'nav--scrolled': scrolled }">
    <div class="container nav__inner">
      <RouterLink to="/" class="nav__brand" :aria-label="t('a11y.brandHome')">
        <img :src="logo" alt="" class="nav__logo" width="40" height="40" />
        <span class="nav__wordmark">skala studio</span>
      </RouterLink>

      <nav class="nav__links" :aria-label="t('a11y.mainNav')">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="link-line nav__link"
          :class="{ 'is-active': route.path === link.to }"
        >
          {{ t(link.key) }}
        </RouterLink>
      </nav>

      <div class="nav__right">
        <div class="nav__locale" role="group" aria-label="Idioma / Language">
          <button
            :class="{ 'is-on': locale === 'es' }"
            aria-label="Español"
            @click="setLocale('es')"
          >
            ES
          </button>
          <span aria-hidden="true">/</span>
          <button
            :class="{ 'is-on': locale === 'en' }"
            aria-label="English"
            @click="setLocale('en')"
          >
            EN
          </button>
        </div>

        <RouterLink
          to="/contacto"
          class="btn btn--primary nav__cta"
          :class="{ 'is-current': route.path === '/contacto' }"
          :aria-current="route.path === '/contacto' ? 'page' : undefined"
        >
          {{ t('nav.cta') }}
        </RouterLink>

        <button
          ref="burgerEl"
          class="nav__burger"
          :class="{ 'is-open': menuOpen }"
          :aria-expanded="menuOpen"
          aria-controls="menu-movil"
          :aria-label="t('a11y.menu')"
          @click="menuOpen = !menuOpen"
        >
          <span></span><span></span>
        </button>
      </div>
    </div>

    <AnimatePresence>
      <motion.div
        v-if="menuOpen"
        id="menu-movil"
        ref="menuEl"
        role="dialog"
        :aria-label="t('a11y.mobileNav')"
        class="menu"
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :exit="{ opacity: 0 }"
        :transition="{ duration: 0.35, ease: 'easeOut' }"
      >
        <nav class="menu__links" :aria-label="t('a11y.mobileNav')">
          <motion.div
            v-for="(link, i) in [...links, { to: '/contacto', key: 'nav.contact' }]"
            :key="link.to"
            :initial="{ opacity: 0, y: 28 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.5, delay: 0.08 + i * 0.06, ease: 'easeOut' }"
          >
            <RouterLink :to="link.to" class="menu__link">{{ t(link.key) }}</RouterLink>
          </motion.div>
        </nav>
        <motion.div
          class="menu__locale"
          :initial="{ opacity: 0 }"
          :animate="{ opacity: 1 }"
          :transition="{ delay: 0.4 }"
        >
          <button :class="{ 'is-on': locale === 'es' }" @click="setLocale('es')">Español</button>
          <button :class="{ 'is-on': locale === 'en' }" @click="setLocale('en')">English</button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-nav);
  transition:
    transform 0.5s var(--ease-out),
    background-color 0.3s ease;
}

.nav--hidden {
  transform: translateY(-100%);
}

.nav--scrolled {
  background: color-mix(in srgb, var(--color-background) 82%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--color-border);
}

.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  height: 4.5rem;
}

.nav__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
}

.nav__logo {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
}

.nav__wordmark {
  font-family: var(--font-display);
  font-size: 1.15rem;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.nav__links {
  display: none;
  gap: var(--space-2);
}

.nav__link {
  font-size: var(--text-sm);
  font-weight: 500;
  letter-spacing: 0.04em;
  white-space: nowrap;
}

.nav__right {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.nav__locale {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--text-xs);
  letter-spacing: 0.1em;
  color: var(--color-foreground-soft);
}

.nav__locale button {
  padding: 0.5rem 0.15rem;
  min-width: 2rem;
  min-height: 2.75rem;
  color: inherit;
}

.nav__locale button.is-on {
  color: var(--color-foreground);
  font-weight: 600;
}

.nav__cta {
  display: none;
  min-height: 2.6rem;
  padding-block: 0.6rem;
  white-space: nowrap;
}

/* estado actual: estás en /contacto */
.nav__cta.is-current {
  background: var(--color-primary);
  color: var(--color-on-primary);
}

.nav__burger {
  position: relative;
  z-index: 20;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  gap: 7px;
  width: 2.75rem;
  height: 2.75rem;
  align-items: center;
}

.nav__burger span {
  display: block;
  width: 26px;
  height: 1.5px;
  background: currentColor;
  transition: transform 0.35s var(--ease-out);
}

.nav__burger.is-open span:first-child {
  transform: translateY(4.25px) rotate(45deg);
}

.nav__burger.is-open span:last-child {
  transform: translateY(-4.25px) rotate(-45deg);
}

/* 6 ítems de menú + selector de idioma + CTA no caben antes de ~1120px */
@media (min-width: 1120px) {
  .nav__links {
    display: flex;
  }

  .nav__cta {
    display: inline-flex;
  }

  .nav__burger {
    display: none;
  }
}

/* A su tamaño normal la fila necesita ~1145px y solo hay 1030px de contenido a 1120px,
   así que entre 1120 y 1300 se comprime para que quepa en una línea. En español
   (las etiquetas más largas) el margen es de ~27px: si se añade un ítem al menú o se
   alarga una etiqueta, hay que volver a medir. */
@media (min-width: 1120px) and (max-width: 1299px) {
  .nav__inner {
    gap: 1rem;
    padding-inline: 2rem;
  }

  .nav__links {
    gap: 0.625rem;
  }

  .nav__right {
    gap: 0.875rem;
  }

  .nav__link {
    font-size: 0.8125rem;
  }

  .nav__cta {
    padding-inline: 1.35rem;
    font-size: 0.75rem;
    letter-spacing: 0.05em;
  }
}

/* Mobile menu overlay */
.menu {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: var(--space-5);
  background: var(--color-background);
}

.menu__links {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
}

.menu__link {
  display: inline-block;
  padding: 0.4rem 1rem;
  font-family: var(--font-display);
  font-size: var(--text-2xl);
}

.menu__locale {
  display: flex;
  gap: var(--space-3);
  font-size: var(--text-sm);
  color: var(--color-foreground-soft);
}

.menu__locale button {
  padding: 0.6rem;
}

.menu__locale button.is-on {
  color: var(--color-accent);
  font-weight: 600;
}
</style>
