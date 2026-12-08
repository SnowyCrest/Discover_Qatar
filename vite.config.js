import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Runs the Vercel function in api/events.js during `npm run dev`, so the events
// section works locally without the Vercel CLI. Reads SERPAPI_KEY from .env.
const devApi = (env) => ({
  name: 'dev-api',
  configureServer(server) {
    server.middlewares.use('/api/events', async (req, res) => {
      process.env.SERPAPI_KEY ??= env.SERPAPI_KEY
      const { default: handler } = await server.ssrLoadModule('/api/events.js')
      res.status = (code) => { res.statusCode = code; return res }
      res.json = (body) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(body)) }
      await handler(req, res)
    })
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), devApi(loadEnv(mode, process.cwd(), ''))],
}))
