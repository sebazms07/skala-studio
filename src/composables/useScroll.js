/**
 * Control del scroll de la página. Scroll nativo, sin librería.
 *
 * Hubo Lenis (`duration: 1.1`) y se quitó: medido con un gesto de trackpad
 * de 549 px, la página llegaba a ir 224 px por detrás del dedo y seguía
 * deslizándose 0,74 s después de soltar, sumando su inercia a la del propio
 * trackpad del Mac. Se notaba lento sobre todo en Safari, donde además el
 * scroll nativo corre en su propio hilo y no se frena aunque la página esté
 * ocupada pintando. Ver CLAUDE.md antes de volver a meter un smooth scroll.
 */

export function scrollToTop() {
  window.scrollTo(0, 0)
}

/** Bloquea el scroll de la página (menú móvil abierto, preloader). */
export function stopScroll() {
  document.documentElement.style.overflow = 'hidden'
}

export function startScroll() {
  document.documentElement.style.overflow = ''
}
