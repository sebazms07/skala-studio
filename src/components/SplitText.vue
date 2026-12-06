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
 * coincide con la línea de texto: .st__word añade relleno abajo para no
 * recortar descendentes. Si se queda corto asoman los trazos y aparece una
 * barra oscura bajo el titular durante todo el delay.
 *
 * Se calcula en vez de fijarse porque depende del interlineado de cada sitio
 * donde se use: el titular del hero (1.22) y el de página (1.1, heredado de
 * la regla global de h1) no lo tienen igual. El 8% extra cubre los
 * ascendentes, cuya tinta rebasa la caja de la letra por arriba.
 */
function startPercent(char) {
  const cs = getComputedStyle(char)
  const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2
  const pad = parseFloat(getComputedStyle(char.parentElement).paddingBottom) || 0
  return ((lh + pad) / lh) * 100 + 8
}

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
  // fromTo: el translateY inicial viene del CSS y GSAP lo leería en px
  // will-change solo mientras dura el movimiento. Dejarlo puesto en CSS hacía
  // que WebKit promocionara cada letra a su propia capa y recortara la capa a
  // la caja del elemento: en Safari se comía el gancho de la 'f' itálica, que
  // sobresale por la izquierda. Chromium incluye ese vuelo en la capa y por
  // eso allí no se notaba.
  gsap.set(chars, { willChange: 'transform' })
  tween = gsap.fromTo(
    chars,
    { yPercent: startPercent(chars[0]), y: 0 },
    {
      yPercent: 0,
      duration: 1,
      ease: 'power4.out',
      stagger: { amount },
      delay,
      onComplete: () => gsap.set(chars, { willChange: 'auto' }),
    }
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
   generoso para no recortar los trazos que se salen de la caja de la palabra,
   compensado con margen negativo para no alterar ni el line-height ni la
   posición del texto (el padding mete el contenido justo lo que el margen
   saca la caja).
   - Vertical: ascendentes y descendentes de las itálicas.
   - Horizontal: los trazos de la itálica se salen del ancho de su palabra.
     La 'f' de Playfair Display Italic vuela 0.244em por la DERECHA, así que
     una palabra acabada en 'f' se segaría sin este relleno. Se descubrió
     probando EB Garamond, cuya 'f' vuela 0.196em por la izquierda y se veía
     cortada en «la forma». Medir con measureText().actualBoundingBoxLeft y
     .actualBoundingBoxRight, nunca a ojo. */
.st__word {
  display: inline-block;
  overflow: hidden;
  vertical-align: bottom;
  white-space: nowrap;
  padding-block: 0.35em;
  margin-block: -0.35em;
  padding-inline: 0.3em;
  margin-inline: -0.3em;
}

.st__char {
  display: inline-block;
  /* Estado previo a que arranque GSAP, que recalcula el valor exacto con
     startPercent(). Holgado a propósito: solo debe quedar por debajo de la
     máscara, y de aquí nunca se sube. */
  transform: translateY(165%);
  /* Sin will-change aquí: lo pone y lo quita el script, porque dejarlo fijo
     recorta los trazos que sobresalen de la caja en WebKit. */
}

@media (prefers-reduced-motion: reduce) {
  .st__char {
    transform: none;
  }
}
</style>
