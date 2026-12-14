<template>
  <section class="section skills-section">
    <div class="container">
      <h2 class="section-title">Stack Tecnológico</h2>
      <div class="skills-grid">
        <div 
          v-for="skill in skills" 
          :key="skill.category"
          class="skill-card glass"
        >
          <h3>{{ skill.category }}</h3>
          <div class="skill-items">
            <span v-for="item in skill.items" :key="item" class="skill-item">
              {{ item }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { SkillCategory } from '../types'

defineProps<{
  skills: SkillCategory[]
}>()
</script>

<style scoped>
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
}

.skill-card {
  padding: 25px;
  transition: var(--transition);
}

/* No es clickeable: el hover solo resalta el borde, sin desplazarla. */
.skill-card:hover {
  border-color: var(--accent-border);
}

.skill-card h3 {
  margin-bottom: 15px;
  font-size: 1.1rem;
  color: var(--accent);
}

.skill-items {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill-item {
  background: var(--surface);
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.85rem;
  border: 1px solid var(--border);
  transition: var(--transition);
}

.skill-item:hover {
  color: var(--accent);
  border-color: var(--accent-border);
}

@media (max-width: 768px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }
}
</style>
