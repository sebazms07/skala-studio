import i18n from '../i18n'

/**
 * Título y descripción por ruta e idioma.
 *
 * Al ser una SPA, el <title> y el <meta name="description"> de index.html se
 * quedaban congelados: las 8 páginas compartían el mismo texto, y en inglés
 * seguían saliendo en español. Esto los reescribe en cada navegación y cada
 * vez que se cambia de idioma.
 */

function setMeta(selector, attr, value, content) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, value)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function setSeo({ title, description }) {
  if (title) {
    document.title = title
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
  }
  if (description) {
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
  }
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', i18n.global.locale.value)
}

export function applySeo(route) {
  const { t, te } = i18n.global
  const key = `seo.${route.name}`
  // Las fichas de proyecto ponen su propio título desde la vista.
  if (!te(`${key}.title`)) return
  setSeo({ title: t(`${key}.title`), description: t(`${key}.description`) })
}
