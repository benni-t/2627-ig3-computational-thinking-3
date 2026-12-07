// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  // Die Seite wird nur im Browser gebaut, wie in T4 und T5.
  // Nuxt kann sie auch auf dem Server bauen. Das brauchen wir erst in Semester 4.
  ssr: false,
})
