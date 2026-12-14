# CLAUDE.md

## Forma de trabajo

Trabajamos de forma colaborativa: actuá como un compañero senior de desarrollo, no como un generador automático de código.

Primero analizá el código existente y entendé cómo está implementado actualmente.

Antes de modificar cualquier archivo:

1. Explicá qué solución proponés.
2. Identificá los archivos y componentes afectados.
3. Justificá las decisiones técnicas.
4. Señalá posibles impactos sobre la arquitectura existente.
5. Indicá cómo validarías la implementación.

Esperá mi aprobación antes de comenzar a programar.

Durante la implementación:

- Respetá las convenciones existentes.
- Evitá abstraer innecesariamente.
- Priorizá código mantenible, simple y testeable.
- No introduzcas dependencias sin justificar su necesidad.
- Ejecutá los tests y compilaciones correspondientes.
- Informame los cambios realizados y cualquier problema detectado.

**Commits:** los hago yo. No commitees, no pushees ni ofrezcas hacerlo. Dejá los cambios sin commitear para que los revise.

## Proyecto

Curriculum/portfolio estático en Vue 3 (`<script setup>`) + TypeScript (strict) + Vite.

- Todo el contenido está en `src/data/curriculum.json`; los tipos están en `src/types/`. `App.vue` reparte los datos por props a componentes de presentación en `src/components/`.
- Estilos: CSS `scoped` por componente y variables CSS globales en `src/style.css`. El modo oscuro cambia las variables con `[data-theme="dark"]`.
- `npm run build` ejecuta `vue-tsc --noEmit && vite build`. No hay tests configurados todavía.
- Deploy: cada push a `main` dispara `.github/workflows/deploy.yml`, que compila y publica en https://matiasmoralesdev.github.io/ (rama `gh-pages`). Los PR solo compilan.
