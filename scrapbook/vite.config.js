import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { env } from 'node:process'

const repositoryName = env.GITHUB_REPOSITORY
  ? env.GITHUB_REPOSITORY.split('/').pop()
  : ''
const standaloneBuild = env.BIRTHDAY_STANDALONE === 'true'
let base = '/'

if (standaloneBuild) {
  base = './'
} else if (env.GITHUB_ACTIONS === 'true' && repositoryName) {
  base = `/${repositoryName}/scrapbook/`
}

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    assetsInlineLimit: standaloneBuild ? 10_000_000 : 4_096,
    cssCodeSplit: !standaloneBuild,
    copyPublicDir: !standaloneBuild,
    rollupOptions: standaloneBuild
      ? { output: { inlineDynamicImports: true } }
      : undefined,
  },
})
