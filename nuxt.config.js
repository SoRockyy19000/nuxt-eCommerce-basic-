// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  css: ["@/assets/css/index.css"],
  ssr: false,
  nitro: {
    preset: 'static',
    output: {
      publicDir: 'dist'
    }
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  devtools: { enabled: true },
  modules: ["@nuxt/icon", "@pinia/nuxt"],
});
