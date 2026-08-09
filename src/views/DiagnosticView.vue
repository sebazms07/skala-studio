<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { motion } from 'motion-v'
import SplitText from '../components/SplitText.vue'
import { useReveal } from '../composables/useReveal'

const { t } = useI18n()
const root = ref(null)
useReveal(root)

// PENDIENTE: el cliente aún no ha creado sus cuestionarios. Cuando existan, pegar aquí la URL de
// cada Typeform y las tarjetas se activan solas (sin URL muestran "Disponible muy pronto").
// Referencia enviada por el cliente: https://5bd984e0uo6.typeform.com/to/vHYAzmwM
const forms = [
  { key: 'residential', url: '' },
  { key: 'health', url: '' },
  { key: 'commercial', url: '' },
]
</script>

<template>
  <div ref="root" class="page">
    <header class="container page__head">
      <p class="label" data-reveal>{{ t('nav.diagnostic') }}</p>
      <h1 class="page__title">
        <SplitText :text="t('diagnostic.title')" tag="span" :delay="0.2" />
      </h1>
      <p class="page__subtitle" data-reveal="0.1">{{ t('diagnostic.subtitle') }}</p>
    </header>

    <section class="container">
      <ul class="cards">
        <motion.li
          v-for="(f, i) in forms"
          :key="f.key"
          class="card"
          :initial="{ opacity: 0, y: 40 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :in-view-options="{ once: true, margin: '-60px' }"
          :transition="{ duration: 0.6, ease: 'easeOut', delay: i * 0.1 }"
        >
          <span class="card__num">0{{ i + 1 }}</span>
          <h2 class="card__name">{{ t(`diagnostic.types.${f.key}.name`) }}</h2>
          <p class="card__desc">{{ t(`diagnostic.types.${f.key}.desc`) }}</p>

          <a
            v-if="f.url"
            :href="f.url"
            target="_blank"
            rel="noopener"
            class="btn btn--outline card__cta"
          >
            {{ t('diagnostic.start') }} →
          </a>
          <span v-else class="card__soon">{{ t('diagnostic.soon') }}</span>
        </motion.li>
      </ul>

      <p class="note" data-reveal>{{ t('diagnostic.intro') }}</p>
    </section>

    <section class="section">
      <div class="container cta">
        <h2 class="cta__title" data-reveal>{{ t('home.ctaTitle') }}</h2>
        <div data-reveal="0.05">
          <RouterLink to="/contacto" class="btn btn--primary">{{ t('home.ctaButton') }}</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page {
  padding-top: 8rem;
}

.page__head {
  margin-bottom: var(--space-5);
}

.page__title {
  font-size: var(--text-3xl);
  margin-block: var(--space-2);
}

.page__subtitle {
  max-width: 56ch;
  color: var(--color-foreground-soft);
}

.cards {
  list-style: none;
  display: grid;
  gap: var(--space-4);
}

.card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
}

.card__num {
  font-size: var(--text-xs);
  letter-spacing: 0.2em;
  color: var(--color-accent);
}

.card__name {
  font-size: var(--text-xl);
  max-width: 18ch;
}

.card__desc {
  font-size: var(--text-sm);
  color: var(--color-foreground-soft);
  flex-grow: 1;
}

.card__cta {
  margin-top: var(--space-2);
}

.card__soon {
  margin-top: var(--space-2);
  font-size: var(--text-xs);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-foreground-soft);
  border: 1px dashed var(--color-border);
  border-radius: 999px;
  padding: 0.7rem 1.3rem;
}

.note {
  max-width: 52ch;
  margin-top: var(--space-5);
  font-size: var(--text-sm);
  color: var(--color-foreground-soft);
}

.cta {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-3);
}

.cta__title {
  font-size: var(--text-3xl);
  max-width: 20ch;
}

@media (min-width: 900px) {
  .cards {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-5);
  }
}
</style>
