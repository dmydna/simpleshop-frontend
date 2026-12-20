import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const port = Number(env.PORT_FRONTEND || process.env.PORT_FRONTEND || 3000)
  const hmrClientPort = Number(env.HMR_CLIENT_PORT || process.env.HMR_CLIENT_PORT || port)
  const backendTarget = env.BACKEND_URL || process.env.BACKEND_URL || 'http://backend:8080'

  return {
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      port,
      watch: {
        usePolling: true,
      },
      hmr: {
        clientPort: hmrClientPort,
      },
      proxy: {
        '/api': {
          target: backendTarget,
          changeOrigin: true,
        },
      },
    },
    resolve: {
      alias: {
        '@': '/src',
        '@common': '/src/components/common',
        '@layout': '/src/components/layout',
        '@components': '/src/components',
        '@dev': '/src/dev',
        '@features': '/src/features',
        '@f': '/src/features',
        '@assets': '/src/assets',
        '@utils': '/src/utils',
        '@hooks': '/src/hooks',
        '@contexts': '/src/contexts',
        '@pages': '/src/pages',
        '@fallbacks': '/src/pages/fallbacks',
        '@dashboard': '/src/features/dashboard',
      },
    },
  }
})
