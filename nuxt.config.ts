export default defineNuxtConfig({
  telemetry: false,
  experimental: { appManifest: false, payloadExtraction: false },
  vite: { build: { assetsInlineLimit: 0, license: { fileName: '_nuxt/runtime-licenses.txt' } } },
  hooks: {
    'build:manifest'(manifest) {
      // Let the browser load the story images as they enter view.
      for (const asset of Object.values(manifest)) {
        if (asset.resourceType === 'image') asset.prefetch = false
      }
    },
  },
  nitro: {
    prerender: { routes: ['/'], ignore: ['/200.html', '/404.html', '/privacy/'] },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
    },
  },
})
