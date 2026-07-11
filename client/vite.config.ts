import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import mkcert from 'vite-plugin-mkcert';
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    // MUI is currently installed from the repository root. Force it and the
    // application to share the client's React instance.
    dedupe: ['react', 'react-dom']
  },
  server: {
    port: 3000
  },
  plugins: [
    react(),
    mkcert(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
