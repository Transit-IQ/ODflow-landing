import { existsSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const entry = (file: string) => fileURLToPath(new URL(file, import.meta.url))

const MAX_BODY_BYTES = 100_000

type ApiResponse = ServerResponse & {
  status(code: number): ApiResponse
  json(body: unknown): void
}

/**
 * Serves api/<name>.ts at /api/<name> during `vite dev`, the way Vercel does in
 * production, so the early-access form can be tried locally. Variables from
 * .env / .env.local (see .env.example) are made available to the function.
 */
function devApi(): Plugin {
  return {
    name: 'odflow-dev-api',
    apply: 'serve',
    configureServer(server) {
      for (const [key, value] of Object.entries(loadEnv(server.config.mode, server.config.root, ''))) {
        process.env[key] ??= value
      }

      server.middlewares.use('/api', async (req: IncomingMessage, rawRes: ServerResponse, next) => {
        const name = /^\/([a-z0-9-]+)\/?(?:\?.*)?$/.exec(req.url ?? '')?.[1]
        const file = name && `${server.config.root}/api/${name}.ts`
        if (!name || !file || !existsSync(file)) return next()

        const res = Object.assign(rawRes, {
          status(code: number) {
            rawRes.statusCode = code
            return res
          },
          json(body: unknown) {
            rawRes.setHeader('Content-Type', 'application/json')
            rawRes.end(JSON.stringify(body))
          },
        }) as ApiResponse

        try {
          const chunks: Buffer[] = []
          let size = 0
          for await (const chunk of req) {
            size += chunk.length
            if (size > MAX_BODY_BYTES) return void res.status(413).json({ error: 'payload_too_large' })
            chunks.push(chunk)
          }

          // Match Vercel: JSON bodies arrive parsed, anything else as a raw string.
          const raw = Buffer.concat(chunks).toString('utf8')
          let body: unknown = raw
          if (req.headers['content-type']?.toLowerCase().startsWith('application/json')) {
            try {
              body = JSON.parse(raw)
            } catch {
              // leave it as a string; the handler rejects it with a 400
            }
          }

          const mod = await server.ssrLoadModule(`/api/${name}.ts`)
          await mod.default(Object.assign(req, { body }), res)
        } catch (error) {
          server.config.logger.error(`[api/${name}] ${error instanceof Error ? error.stack : error}`)
          if (!res.headersSent) res.status(500).json({ error: 'internal_error' })
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), devApi()],
  server: { port: Number(process.env.PORT) || 5173 },
  build: {
    rolldownOptions: {
      input: {
        main: entry('./index.html'),
        demo: entry('./demo.html'),
        privacy: entry('./privacy.html'),
        terms: entry('./terms.html'),
      },
    },
  },
})
