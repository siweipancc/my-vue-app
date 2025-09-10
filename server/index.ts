import {Hono} from 'hono'

type Env = {
	MY_VARIABLE: string
}

const app = new Hono<{ Bindings: Env }>()

// 仅处理 /api/*，与 assets.run_worker_first 配置匹配
app.get('/api/hello', c => c.json({ name: 'Cloudflare' }))
app.get('/api/env', c => c.json({ value: c.env.MY_VARIABLE ?? 'N/A' }))

export default {
	fetch: (request, env, ctx) => app.fetch(request, env, ctx),
} satisfies ExportedHandler<Env>