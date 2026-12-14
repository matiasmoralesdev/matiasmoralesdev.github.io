<template>
  <div class="app" :class="{ 'dark-mode': isDarkMode }">
    <Header :isDarkMode="isDarkMode" :profile="curriculumData.profile" @toggle-theme="toggleDarkMode" />
    <Experience :experience="curriculumData.experience" @select-job="selectJob" />
    <ExperienceModal v-if="selectedJob" :job="selectedJob" @close="selectedJob = null" />
    <Skills :skills="curriculumData.skills" />
    <Courses :courses="curriculumData.courses" />
    <Education :education="curriculumData.education" />
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Header from './components/Header.vue'
import Experience from './components/Experience.vue'
import ExperienceModal from './components/ExperienceModal.vue'
import Skills from './components/Skills.vue'
import Education from './components/Education.vue'
import Footer from './components/Footer.vue'
import { isDarkModeEnabled, toggleDarkMode as applyDarkMode } from './utils/theme'
import type { JobExperience } from './types'
import type { CurriculumDataFile } from './types/curriculum'
import curriculumJson from './data/curriculum.json'
import Courses from './components/Courses.vue'

// La anotación hace que vue-tsc valide la forma del JSON contra los tipos.
const curriculumData: CurriculumDataFile = curriculumJson

const isDarkMode = ref<boolean>(isDarkModeEnabled())
const selectedJob = ref<JobExperience | null>(null)

const toggleDarkMode = (): void => {
  isDarkMode.value = !isDarkMode.value
  applyDarkMode(isDarkMode.value)
}

const selectJob = (job: JobExperience): void => {
  selectedJob.value = job
}
</script>

<style scoped>
.app {
  /* Sin fondo propio: el del body y sus luces (style.css) quedan visibles. */
  min-height: 100vh;
  color: var(--text-primary);
  transition: var(--transition);
}
</style>
