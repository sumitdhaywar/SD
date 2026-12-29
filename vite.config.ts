import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base: this repo is served as a GitHub Pages *project* site
// (https://sumitdhaywar.github.io/SD/), not from the domain root.
// With the default base '/', the built assets are requested from
// /assets/... instead of /SD/assets/... and return 404, leaving a blank
// page. './' makes assets resolve relative to wherever the site is
// deployed, so the same build also works at the root domain.
export default defineConfig({
  plugins: [react()],
  base: './',
})
