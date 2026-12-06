<script setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import gsap from 'gsap'

const props = defineProps({
  text: { type: String, required: true },
  tag: { type: String, default: 'span' },
  delay: { type: Number, default: 0 },
})

const root = ref(null)
let tween = null

/**
 * Desplazamiento inicial de cada letra, en % de su propia altura.
 *
 * Tiene que dejarla por debajo del borde inferior de la máscara, que no
 * coincide con la línea de texto: .st__word añade 0.35em de relleno abajo para
 * no recortar descendentes. Con el 112% de antes la letra arrancaba a 1.37em y
 * el borde estaba a 1.57em, así que asomaban 0.2em de los trazos y se veía una
 * barra oscura bajo el titular durante todo el delay. 135% la esconde entera.
 * Si se cambia el padding de .st__word o el line-height, hay que recalcularlo.
 */
const START = 135

/**
 * Anima las letras desde fuera de la máscara hasta su sitio.
 * Hay que re-ejecutarlo cada vez que cambia `text` (p. ej. al cambiar de
 * idioma): Vue reutiliza los <span> que ya existían —que conservan el
 * transform que les dejó GSAP— pero crea los sobrantes con el
 * translateY(112%) del CSS, y sin esto se quedarían escondidos para siempre.
 */
function play(delay) {
  const chars = root.value?.querySelectorAll('.st__char')
  if (!chars || !chars.length) return
  tween?.kill()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.set(chars, { y: 0, yPercent: 0 })
    return
  }
  // Con `each` fijo un titular largo tarda una eternidad (el de /estudio, de 91
  // letras, tardaba 3,5 s). `amount` reparte un total acotado entre las letras:
  // hasta ~32 letras el ritmo es el mismo de siempre, y a partir de ahí se ciñe.
  const amount = Math.min(chars.length * 0.028, 0.9)
  // fromTo: el translateY(START) inicial viene del CSS y GSAP lo leería en px
  tween = gsap.fromTo(
    chars,
    { yPercent: START, y: 0 },
    { yPercent: 0, duration: 1, ease: 'power4.out', stagger: { amount }, delay }
  )
}

onMounted(() => play(props.delay))

// Al cambiar el idioma no repetimos la coreografía escalonada de la carga:
// el titular ya está en pantalla, así que entra sin espera.
watch(
  () => props.text,
  async () => {
    await nextTick()
    play(0)
  }
)

onUnmounted(() => tween?.kill())
</script>

<template>
  <component :is="tag" ref="root" class="st" :aria-label="text">
    <span
      v-for="(word, wi) in text.split(' ')"
      :key="wi"
      class="st__word"
      aria-hidden="true"
    >
      <span v-for="(ch, ci) in word.split('')" :key="ci" class="st__char">{{ ch }}</span>
      <span v-if="wi < text.split(' ').length - 1">&nbsp;</span>
    </span>
  </component>
</template>

<style scoped>
/* Una sola máscara por palabra (no por letra): overflow:hidden con relleno
   vertical generoso para no recortar ascendentes/descendentes de itálicas,
   compensado con margen negativo para no alterar el line-height del layout. */
.st__word {
  display: inline-block;
  overflow: hidden;
  vertical-align: bottom;
  white-space: nowrap;
  padding-block: 0.35em;
  margin-block: -0.35em;
}

.st__char {
  display: inline-block;
  /* Debe coincidir con START en el script. */
  transform: translateY(135%);
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .st__char {
    transform: none;
  }
}
</style>
