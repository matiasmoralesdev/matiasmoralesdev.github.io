<template>
  <section class="section experience-section">
    <div class="container">
      <h2 class="section-title">Experiencia Laboral</h2>
      <ol class="timeline">
        <li v-for="job in experience" :key="job.id" class="timeline-item">
          <p class="timeline-date">{{ job.date }}</p>
          <div class="job-card glass" @click="$emit('select-job', job)" role="button" tabindex="0"
            @keydown.enter.prevent="$emit('select-job', job)" @keydown.space.prevent="$emit('select-job', job)">
            <div class="job-bg" v-if="job.image" :style="{ backgroundImage: `url(${job.image})` }"></div>

            <div class="job-content">
              <div class="job-header">
                <h3>{{ job.title }}</h3>
                <span class="company">{{ job.company }}</span>
              </div>
              <p class="description">{{ job.description }}</p>
              <div class="tech-preview">
                <span v-for="(tech, index) in job.technologies.slice(0, 3)" :key="index" class="tech-tag">
                  {{ tech }}
                </span>
                <span v-if="job.technologies.length > 3" class="tech-more">
                  +{{ job.technologies.length - 3 }}
                </span>
              </div>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { JobExperience } from '../types'

defineProps<{
  experience: JobExperience[]
}>()

defineEmits<{
  'select-job': [job: JobExperience]
}>()
</script>

<style scoped>
.job-card {
  padding: 25px;
  cursor: pointer;
  transition: var(--transition);
  position: relative;
  overflow: hidden;
  width: 100%;
}

.job-bg {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  background-size: cover;
  background-position: center;
  filter: blur(8px) brightness(0.5);
  z-index: 0;
  opacity: 0.1;
  width: 60%;
  padding:100px;
}

.job-content {
  position: relative;
  z-index: 1;
}

.job-card:hover {
  transform: translateY(-2px);
  background: var(--surface-hover);
  border-color: var(--accent-border);
  box-shadow: var(--shadow-hover);
}

.job-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
  gap: 15px;
}

.job-card h3 {
  font-size: 1.3rem;
}

.company {
  color: var(--accent);
  font-weight: 600;
  font-size: 0.9rem;
  white-space: nowrap;
}

.description {
  color: var(--text-secondary);
  margin-bottom: 15px;
}

.tech-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.tech-tag {
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 500;
}

.tech-more {
  color: var(--text-secondary);
  font-size: 0.75rem;
  font-weight: 500;
}

@media (max-width: 768px) {
  .job-header {
    flex-direction: column;
  }

  .company {
    white-space: normal;
  }
}
</style>
