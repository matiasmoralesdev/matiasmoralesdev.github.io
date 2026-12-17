<template>
    <section class="section courses-section">
        <div class="container">
            <h2 class="section-title">Cursos y Certificaciones</h2>
            <ol class="timeline">
                <li v-for="group in coursesByYear" :key="group.year" class="timeline-item">
                    <p class="timeline-date">{{ group.year }}</p>
                    <div class="courses-list">
                        <div v-for="course in group.courses" :key="course.name" class="course-card glass">
                            <h3>{{ course.name }}</h3>
                            <p class="institution">{{ course.institution }}</p>
                            <p class="description">{{ course.description }}</p>

                            <div v-if="course.certifications && course.certifications.length" class="certifications">
                                <div v-for="certification in course.certifications" :key="certification.name" class="certification-item">
                                    <a :href="certification.url" target="_blank" rel="noopener noreferrer" class="cert-link">
                                        <img v-if="certification.thumbnail" :src="certification.thumbnail" :alt="certification.name" class="cert-thumbnail" />
                                        <div v-else class="cert-icon">
                                            <Icon icon="mdi:trophy" />
                                        </div>
                                        <span class="cert-name">{{ certification.name }}</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
            </ol>
        </div>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Courses } from '../types'
import { Icon } from '@iconify/vue'

const props = defineProps<{
    courses: Courses[]
}>()

// Agrupa años consecutivos: el JSON ya viene ordenado del más reciente al más antiguo.
const coursesByYear = computed(() => {
    const groups: { year: string, courses: Courses[] }[] = []
    for (const course of props.courses) {
        const last = groups[groups.length - 1]
        if (last?.year === course.year) last.courses.push(course)
        else groups.push({ year: course.year, courses: [course] })
    }
    return groups
})

</script>

<style scoped>
.courses-list {
    display: grid;
    gap: 20px;
}

.course-card {
    padding: 24px;
    transition: var(--transition);
}

/* No es clickeable: el hover solo resalta el borde, sin desplazarla. */
.course-card:hover {
    border-color: var(--accent-border);
}

.course-card h3 {
    color: var(--accent);
    margin-bottom: 8px;
}

.institution {
    color: var(--text-secondary);
    font-weight: 500;
    margin-bottom: 10px;
}

.description {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 15px;
}

.certifications {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    margin-top: 15px;
}

.certification-item {
    display: flex;
}

.cert-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 10px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--border);
    text-decoration: none;
    transition: var(--transition);
    color: var(--text-secondary);
    font-size: 0.75rem;
    text-align: center;
    max-width: 100px;
}

.cert-link:hover {
    color: var(--accent);
    border-color: var(--accent-border);
    background: var(--accent-soft);
    transform: translateY(-2px);
}

.cert-thumbnail {
    width: 70px;
    height: 70px;
    object-fit: cover;
    border-radius: 4px;
    border: 1px solid var(--border);
}

.cert-icon {
    width: 70px;
    height: 70px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    border: 1px solid var(--accent);
    color: var(--accent);
    font-size: 2rem;
}

.cert-name {
    font-weight: 500;
}
</style>