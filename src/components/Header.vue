<template>
  <header class="header">
    <div class="container">
      <div class="header-panel glass">
        <div class="header-content">
          <div class="profile-section">
            <img v-if="profile.image" :src="profile.image" :alt="profile.name" class="profile-image" />
            <div class="profile-info">
              <h1>{{ profile.name }}</h1>
              <p class="subtitle">{{ profile.title }}</p>
              <p class="subtitle-secondary">{{ profile.subtitle }}</p>
              <p class="bio">{{ profile.bio }}</p>
            </div>
          </div>

          <div class="actions">
            <a v-if="profile.cvPdf" :href="profile.cvPdf" download class="download-cv-btn" title="Descargar CV">
              <Icon icon="pepicons-pop:cv" class="icon" />Descargar CV
            </a>
            <button @click="$emit('toggle-theme')" class="theme-toggle" :title="isDarkMode ? 'Light mode' : 'Dark mode'"
              :aria-label="isDarkMode ? 'Light mode' : 'Dark mode'">
              <Icon :icon="isDarkMode ? 'mdi:weather-sunny' : 'mdi:weather-night'" class="icon" />
            </button>
          </div>
        </div>

        <div class="social-links">
          <a v-for="link in profile.socialLinks" :key="link.platform" :href="link.url" target="_blank"
            rel="noopener noreferrer" class="social-link" :title="link.platform">
            <Icon :icon="link.icon" class="social-icon" />
            {{ link.platform }}
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import type { ProfileData } from '../types/curriculum'

defineProps<{
  isDarkMode: boolean
  profile: ProfileData
}>()

defineEmits<{
  'toggle-theme': []
}>()
</script>

<style scoped>
.header {
  padding: 40px 0 20px;
}

.header-panel {
  padding: 32px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 20px;
}

.profile-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

/* El padding deja ver el degradado del fondo como un anillo alrededor de la foto. */
.profile-image {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  object-fit: cover;
  padding: 3px;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  flex-shrink: 0;
  box-shadow: var(--shadow);
}

.profile-info h1 {
  font-size: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin-bottom: 5px;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  color: var(--text-primary);
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 8px;
}

.subtitle-secondary {
  color: var(--accent);
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 10px;
}

.bio {
  color: var(--text-secondary);
  font-size: 0.9rem;
  max-width: 420px;
  line-height: 1.5;
  margin-top: 8px;
}

.actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

/* Acción principal: el único botón relleno del header. */
.download-cv-btn {
  background: var(--accent);
  color: var(--on-accent);
  padding: 12px 22px;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 6px 18px var(--accent-border);
}

.download-cv-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px var(--accent-border);
}

.theme-toggle {
  background: var(--surface);
  border: 1px solid var(--glass-border);
  color: var(--text-primary);
  width: 46px;
  height: 46px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.35rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.theme-toggle:hover {
  color: var(--accent);
  border-color: var(--accent-border);
  background: var(--surface-hover);
}

.social-links {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

/* Acciones secundarias: tono suave del acento. */
.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 18px;
  border-radius: 999px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
  text-decoration: none;
  transition: var(--transition);
  font-size: 0.9rem;
  font-weight: 600;
}

.social-link:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
  transform: translateY(-2px);
}

.social-icon {
  margin-right: 6px;
}

@media (max-width: 768px) {
  .header {
    padding: 20px 0 10px;
  }

  .header-panel {
    padding: 24px 20px;
  }

  .header-content {
    flex-direction: column;
    align-items: flex-start;
  }

  .profile-image {
    width: 64px;
    height: 64px;
  }

  .profile-info h1 {
    font-size: 1.6rem;
  }

  .actions {
    width: 100%;
    justify-content: center;
  }

  .download-cv-btn {
    font-size: 0.85rem;
    padding: 10px 18px;
  }

  .social-links {
    width: 100%;
  }
}
</style>
