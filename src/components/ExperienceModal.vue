<template>
  <Teleport to="body">
    <div class="modal-overlay" @click="close">
      <div class="modal" @click.stop role="dialog" aria-modal="true"
        aria-labelledby="experience-modal-title">
        <button @click="close" class="close-btn" aria-label="Close modal" ref="closeButton">✕</button>
        <!-- En mobile cada bloque es una página que se desliza en horizontal. -->
        <div class="modal-content" ref="slider" @scroll.passive="updateSlide">

          <div class="summary">
            <div class="company-header">
              <img v-if="job.logo" :src="job.logo" :alt="`${job.company} logo`" class="company-logo" />
              <div class="company-info">
                <h2 id="experience-modal-title">{{ job.title }}</h2>
                <p class="company-modal">{{ job.company }} • {{ job.date }}</p>

                <a v-if="job.website" :href="job.website" target="_blank" rel="noopener noreferrer" class="company-link">
                  <Icon icon="line-md:link" /> Visitar sitio web
                </a>

                <a v-if="job.linkedin" :href="job.linkedin" target="_blank" rel="noopener noreferrer"
                  class="company-link">
                  <Icon icon="line-md:linkedin" /> LinkedIn
                </a>
              </div>
            </div>

            <div class="details-section full-width description-section">
              <h3>Descripción Detallada</h3>
              <p>{{ job.fullDescription }}</p>
            </div>
          </div>

          <div class="tech-section">
            <h3>Tecnologías Usadas</h3>
            <div class="tech-tags">
              <span v-for="tech in job.technologies" :key="tech" class="tag">
                {{ tech }}
              </span>
            </div>
          </div>

          <div class="details-grid">
            <div class="details-section full-width">
              <h3>Proyectos</h3>
              <div class="projects-container">
                <div v-for="project in job.projects" :key="project.title" class="project-card">
                  <h4 class="project-title">{{ project.title }}</h4>
                  <p class="project-description">{{ project.description }}</p>

                  <div v-if="project.contributions && project.contributions.length" class="project-contributions">
                    <strong>Mi Aporte:</strong>
                    <ul class="contributions-list">
                      <li v-for="(contribution, idx) in project.contributions" :key="idx">
                        {{ contribution }}
                      </li>
                    </ul>
                  </div>

                  <div class="project-tech">
                    <span v-for="tech in project.technologies" :key="tech" class="tech-tag">
                      {{ tech }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <nav class="slide-nav" aria-label="Páginas del trabajo">
          <button class="slide-btn" aria-label="Anterior" :disabled="currentSlide === 0"
            @click="goToSlide(currentSlide - 1)">
            <Icon icon="mdi:chevron-left" />
          </button>
          <span aria-live="polite">{{ currentSlide + 1 }} de {{ slideCount }}</span>
          <button class="slide-btn" aria-label="Siguiente" :disabled="currentSlide === slideCount - 1"
            @click="goToSlide(currentSlide + 1)">
            <Icon icon="mdi:chevron-right" />
          </button>
        </nav>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { JobExperience } from '../types'
import { Icon } from '@iconify/vue';

const props = defineProps<{
  job: JobExperience
}>()

const emit = defineEmits<{
  close: []
}>()

const closeButton = ref<HTMLButtonElement>()

// Páginas en mobile: resumen, tecnologías y una por proyecto.
const slider = ref<HTMLElement>()
const currentSlide = ref(0)
const slideCount = computed(() => props.job.projects.length + 2)

const updateSlide = (): void => {
  if (!slider.value) return
  currentSlide.value = Math.round(slider.value.scrollLeft / slider.value.clientWidth)
}

const goToSlide = (index: number): void => {
  slider.value?.scrollTo({ left: index * slider.value.clientWidth })
}

// El modal se teletransporta a <body>, fuera de #app: marcar #app como inert
// deja el fondo sin foco ni clics mientras el modal está abierto.
const appRoot = document.getElementById('app')
let previousFocus: HTMLElement | null = null
let previousBodyOverflow = ''

// Abrir el modal suma una entrada al historial, para que el botón "atrás" lo
// cierre en lugar de salir del sitio. ✕, Escape y el fondo también vuelven
// atrás: así hay un único camino de cierre y no quedan entradas de más.
let isClosing = false

const close = (): void => {
  // Un segundo cierre antes de popstate retrocedería de más y saldría del sitio.
  if (isClosing) return
  isClosing = true
  history.back()
}

const onPopState = (): void => emit('close')

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape') {
    close()
  }
}

onMounted((): void => {
  previousFocus = document.activeElement as HTMLElement | null
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  if (appRoot) appRoot.inert = true
  document.addEventListener('keydown', onKeydown)
  // Si se recargó la página con el modal abierto, la entrada ya existe.
  if (!history.state?.modal) history.pushState({ modal: true }, '')
  window.addEventListener('popstate', onPopState)
  closeButton.value?.focus()
})

onUnmounted((): void => {
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('popstate', onPopState)
  if (appRoot) appRoot.inert = false
  document.body.style.overflow = previousBodyOverflow
  previousFocus?.focus()
})
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(10, 14, 22, 0.55);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

/* Casi opaco a propósito: el texto largo necesita un fondo de contraste estable. */
.modal {
  background: var(--surface-strong);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  max-width: 1000px;
  width: 90%;
  max-height: 80vh;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  /* Entrada con un leve rebote: la curva pasa de 1 y vuelve. */
  animation: modalIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}
.modal-content {
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-gutter: stable;
  flex: 1;
  padding: 40px;
}

.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-secondary);
  transition: var(--transition);
  z-index: 10;
}

.close-btn:hover {
  color: var(--accent);
  transform: rotate(90deg);
}

.company-header {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  padding-bottom: 30px;
  border-bottom: 2px solid var(--border);
  align-items: flex-start;
}

.company-logo {
  width: 100px;
  height: 100px;
  object-fit: contain;
  background: var(--bg-secondary);
  border-radius: 10px;
  padding: 10px;
  flex-shrink: 0;
}

.company-info h2 {
  color: var(--accent);
  margin-bottom: 8px;
}

.company-modal {
  color: var(--text-secondary);
  font-size: 0.95rem;
  margin-bottom: 12px;
}

.company-link {
  display: inline-block;
  color: var(--accent);
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
  padding: 8px 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  margin-right: 10px;
}

.company-link:hover {
  background: var(--accent);
  color: var(--on-accent);
  transform: translateX(3px);
}

.tech-section {
  background: var(--bg-secondary);
  padding: 20px;
  border-radius: 14px;
  margin-bottom: 25px;
  border: 1px solid var(--border);
}

.tech-section h3 {
  font-size: 1.1rem;
  margin-bottom: 15px;
  color: var(--text-primary);
}

.details-grid {
  display: grid;
  gap: 25px;
}

.details-section h3 {
  font-size: 1.1rem;
  margin-bottom: 15px;
  color: var(--text-primary);
}

.description-section p {
  color: var(--text-secondary);
  line-height: 1.5;
  font-size: 0.95rem;
  margin-bottom: 15px;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tag {
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 500;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.85rem;
  animation: slideIn 0.4s ease;
}

.contributions-list {
  list-style: none;
}

.contributions-list li {
  padding: 12px 0;
  padding-left: 25px;
  position: relative;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.contributions-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--accent);
  font-weight: bold;
  font-size: 1.2rem;
}

.projects-container {
  display: grid;
  gap: 15px;
  margin-top: 15px;
}

.project-card {
  background: var(--bg-secondary);
  padding: 18px;
  border-radius: 12px;
  border: 1px solid var(--border);
  transition: var(--transition);
}

.project-card:hover {
  border-color: var(--accent-border);
}

.project-title {
  color: var(--accent);
  margin: 0 0 8px 0;
  font-size: 1rem;
}

.project-description {
  color: var(--text-secondary);
  margin: 0 0 12px 0;
  font-size: 0.9rem;
  line-height: 1.4;
}

.project-contributions {
  margin-bottom: 12px;
}

.project-contributions strong {
  display: block;
  color: var(--text-primary);
  margin-bottom: 8px;
  font-size: 0.9rem;
}

.project-contributions .contributions-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.project-contributions .contributions-list li {
  padding: 4px 0 4px 20px;
  margin: 0;
  font-size: 0.85rem;
}

.project-contributions .contributions-list li::before {
  content: '→';
  font-size: 1rem;
  color: var(--accent);
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tech-tag {
  background: var(--accent-soft);
  color: var(--accent);
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  border: 1px solid var(--accent-border);
  transition: var(--transition);
}

.tech-tag:hover {
  background: var(--accent);
  color: var(--on-accent);
  border-color: var(--accent);
}

.full-width {
  grid-column: 1 / -1;
}

.slide-nav {
  display: none;
}

@media (max-width: 768px) {
  /* Pantalla completa. El padding superior reserva la franja del botón de cerrar. */
  .modal {
    width: 100%;
    max-width: none;
    height: 100dvh;
    max-height: none;
    padding-top: 56px;
    border: none;
    border-radius: 0;
    background: var(--bg-primary);
    animation: slideUp 0.3s ease;
  }

  .close-btn {
    top: 6px;
    right: 10px;
    width: 44px;
    height: 44px;
    font-size: 1.3rem;
  }

  .modal-content {
    display: flex;
    min-height: 0;
    padding: 0;
    overflow-x: auto;
    overflow-y: hidden;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    scrollbar-gutter: auto;
    scrollbar-width: none;
  }

  .modal-content::-webkit-scrollbar {
    display: none;
  }

  /* Estos contenedores no generan caja: así cada proyecto queda como página. */
  .details-grid,
  .details-grid > .details-section,
  .projects-container {
    display: contents;
  }

  .details-grid > .details-section > h3 {
    display: none;
  }

  .summary,
  .tech-section,
  .project-card {
    flex: 0 0 100%;
    min-width: 0;
    margin: 0;
    padding: 8px 24px 24px;
    overflow-y: auto;
    scroll-snap-align: start;
    scroll-snap-stop: always;
    background: none;
    border: none;
    border-radius: 0;
  }

  .project-card::before {
    content: 'Proyecto';
    display: block;
    margin-bottom: 4px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--text-secondary);
  }

  .project-title {
    font-size: 1.35rem;
    line-height: 1.3;
  }

  .project-description {
    font-size: 1rem;
  }

  .project-contributions strong,
  .project-contributions .contributions-list li {
    font-size: 0.95rem;
  }

  .slide-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    padding: 10px 16px;
    border-top: 1px solid var(--border);
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text-secondary);
  }

  .slide-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border: 1px solid var(--accent-border);
    border-radius: 50%;
    background: var(--accent-soft);
    color: var(--accent);
    font-size: 1.5rem;
    cursor: pointer;
  }

  .slide-btn:disabled {
    opacity: 0.35;
    cursor: default;
  }

  .company-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .company-logo {
    width: 80px;
    height: 80px;
  }
}

/* El salto entre páginas usa scroll suave: la regla global solo cubre html. */
@media (prefers-reduced-motion: reduce) {
  .modal-content {
    scroll-behavior: auto;
  }
}
</style>
