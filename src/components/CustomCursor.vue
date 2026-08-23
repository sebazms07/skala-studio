<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const cursorX = ref(-100)
const cursorY = ref(-100)
const isHovering = ref(false)
let rafId = null

function updateCursor(e) {
  cursorX.value = e.clientX
  cursorY.value = e.clientY
}

function handleMouseOver(e) {
  const target = e.target.closest('a, button, .link-line, .img-frame, input, textarea')
  if (target) {
    isHovering.value = true
  }
}

function handleMouseOut(e) {
  const target = e.target.closest('a, button, .link-line, .img-frame, input, textarea')
  if (target) {
    isHovering.value = false
  }
}

onMounted(() => {
  // Only initialize on devices that have a precise pointer (mouse)
  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', updateCursor)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('mousemove', updateCursor)
  document.removeEventListener('mouseover', handleMouseOver)
  document.removeEventListener('mouseout', handleMouseOut)
})
</script>

<template>
  <div
    class="custom-cursor"
    :class="{ 'is-hovering': isHovering }"
    :style="{ transform: `translate3d(${cursorX}px, ${cursorY}px, 0)` }"
    aria-hidden="true"
  ></div>
</template>

<style scoped>
.custom-cursor {
  position: fixed;
  top: 0;
  left: 0;
  width: 14px;
  height: 14px;
  margin: -7px 0 0 -7px;
  border-radius: 50%;
  background-color: var(--color-on-primary);
  pointer-events: none;
  z-index: 9999;
  transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1), height 0.3s cubic-bezier(0.22, 1, 0.36, 1), margin 0.3s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease;
  mix-blend-mode: difference;
}

@media (hover: none) and (pointer: coarse) {
  .custom-cursor {
    display: none;
  }
}

.custom-cursor.is-hovering {
  width: 44px;
  height: 44px;
  margin: -22px 0 0 -22px;
  background-color: rgba(255, 255, 255, 0.8);
}
</style>
