<template>
  <section class="section education-section">
    <div class="container">
      <h2 class="section-title">Educación</h2>
      <div class="education-list">
        <div v-for="edu in education" :key="edu.id" class="education-card">
          <h3>{{ edu.degree }}</h3>
          <p class="institution">{{ edu.institution }}</p>
          <p class="year">{{ edu.year }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Education } from '../types'

defineProps<{
  education: Education[]
}>()
</script>

<style scoped>
.education-list {
  display: grid;
  gap: 20px;
}

.education-card {
  background: var(--bg-secondary);
  padding: 20px;
  border-radius: 10px;
  border-left: 4px solid var(--accent);
  transition: var(--transition);
}

.education-card:hover {
  box-shadow: var(--shadow);
  transform: translateX(5px);
}

.education-card h3 {
  color: var(--accent);
  margin-bottom: 8px;
}

.institution {
  color: var(--text-secondary);
  font-weight: 500;
}

.year {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-top: 5px;
}
</style>
