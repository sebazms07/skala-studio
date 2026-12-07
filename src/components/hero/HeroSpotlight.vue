<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

/**
 * Spotlight que sigue el cursor con suavizado (lerp). Solo desktop con hover.
 *
 * El bucle solo corre mientras el foco se está desplazando hacia el cursor:
 * se para al alcanzarlo y vuelve a arrancar con el siguiente movimiento del
 * ratón. Tampoco corre con el hero fuera de pantalla. Antes giraba 60 veces
 * por segundo siempre, incluso 3.000 px por debajo del hero, y en cada vuelta
 * repintaba un degradado de 38rem fusionado con soft-light.
 */
const el = ref(null)
const enabled = ref(false)

let rafId = 0
let target = { x: 0, y: 0 }
let pos = { x: 0, y: 0 }
let onMove = null
let observer = null
let visible = true

function paint() {
  if (el.value) {
    el.value.style.background = `radial-gradient(38rem circle at ${pos.x}px ${pos.y}px, rgba(255, 250, 240, 0.5), transparent 65%)`
  }
}

function frame() {
  const dx = target.x - pos.x
  const dy = target.y - pos.y
  if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
    pos = { ...target }
    paint()
    rafId = 0 // alcanzado: el bucle se detiene hasta el próximo movimiento
    return
  }
  pos = { x: pos.x + dx * 0.07, y: pos.y + dy * 0.07 }
  paint()
  rafId = requestAnimationFrame(frame)
}

function start() {
  if (!rafId && visible) rafId = requestAnimationFrame(frame)
}

function stop() {
  cancelAnimationFrame(rafId)
  rafId = 0
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  if (reduced || !canHover) return

  enabled.value = true
  const parent = el.value.parentElement
  target = pos = { x: parent.clientWidth * 0.7, y: parent.clientHeight * 0.35 }
  paint()

  onMove = (e) => {
    const rect = parent.getBoundingClientRect()
    target = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    start()
  }
  parent.addEventListener('pointermove', onMove, { passive: true })

  observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) start()
    else stop()
  })
  observer.observe(parent)
})

onBeforeUnmount(() => {
  stop()
  observer?.disconnect()
  if (onMove) el.value?.parentElement?.removeEventListener('pointermove', onMove)
})
</script>

<template>
  <div v-show="enabled" ref="el" class="spotlight" aria-hidden="true"></div>
</template>

<style scoped>
.spotlight {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  mix-blend-mode: soft-light;
}
</style>
