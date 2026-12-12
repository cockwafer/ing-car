/**
 * ING CAR — production server on Bun.
 *
 *   bun run server.ts        # serve ./dist on http://localhost:3000
 *
 * Env:
 *   PORT            — port to listen on (default 3000)
 *   BOOKINGS_FILE   — where booking requests are appended (default ./data/bookings.jsonl)
 */

import { mkdir, appendFile } from 'node:fs/promises'
import { join, normalize, resolve, extname } from 'node:path'

const ROOT = resolve(import.meta.dir, 'dist')
const PORT = Number(process.env.PORT ?? 3000)
const BOOKINGS_FILE = resolve(
  process.env.BOOKINGS_FILE ?? join(import.meta.dir, 'data', 'bookings.jsonl'),
)

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
}

/* --- tiny in-memory rate limiter (per IP, per window) --------------------- */
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 6
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  list.push(now)
  hits.set(ip, list)
  if (hits.size > 5000) hits.clear()
  return list.length > MAX_PER_WINDOW
}

function clientIp(req: Request) {
  return (
    req.headers.get('cf-connecting-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  )
}

/* --- validation ---------------------------------------------------------- */

type Booking = {
  name: string
  phone: string
  carClass: string
  date: string
  comment: string
}

const CLASSES = new Set(['Любой', 'Премиум', 'Бизнес', 'Эконом'])

function parseBooking(input: unknown):
  | { ok: true; value: Booking }
  | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {}
  const body = (input ?? {}) as Record<string, unknown>

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const phoneDigits =
    typeof body.phone === 'string' ? body.phone.replace(/\D/g, '') : ''
  const carClass = typeof body.carClass === 'string' ? body.carClass : 'Любой'
  const date = typeof body.date === 'string' ? body.date : ''
  const comment = typeof body.comment === 'string' ? body.comment.trim() : ''

  if (name.length < 2 || name.length > 80) errors.name = 'Имя от 2 до 80 символов.'
  if (phoneDigits.length !== 11) errors.phone = 'Телефон из 11 цифр.'
  if (!CLASSES.has(carClass)) errors.carClass = 'Неизвестный класс автомобиля.'
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)))
    errors.date = 'Дата в формате ГГГГ-ММ-ДД.'
  if (comment.length > 600) errors.comment = 'Комментарий до 600 символов.'

  if (Object.keys(errors).length) return { ok: false, errors }

  const normalizedPhone =
    phoneDigits.startsWith('8') ? `+7${phoneDigits.slice(1)}` : `+${phoneDigits}`

  return {
    ok: true,
    value: { name, phone: normalizedPhone, carClass, date, comment },
  }
}

async function saveBooking(booking: Booking, ip: string) {
  await mkdir(resolve(BOOKINGS_FILE, '..'), { recursive: true })
  const record = {
    ...booking,
    ip,
    createdAt: new Date().toISOString(),
    source: 'website',
  }
  await appendFile(BOOKINGS_FILE, `${JSON.stringify(record)}\n`, 'utf8')
  return record
}

/* --- static files -------------------------------------------------------- */

async function serveStatic(pathname: string): Promise<Response> {
  let filePath = normalize(join(ROOT, decodeURIComponent(pathname)))
  if (!filePath.startsWith(ROOT)) {
    return new Response('Forbidden', { status: 403 })
  }

  let file = Bun.file(filePath)
  if (!(await file.exists())) {
    // SPA fallback
    if (extname(filePath)) return new Response('Not found', { status: 404 })
    filePath = join(ROOT, 'index.html')
    file = Bun.file(filePath)
    if (!(await file.exists())) {
      return new Response(
        'Сборка не найдена. Запустите `bun run build`, затем `bun run start`.',
        { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } },
      )
    }
  }

  const headers: Record<string, string> = {
    'content-type': MIME[extname(filePath)] ?? 'application/octet-stream',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'strict-origin-when-cross-origin',
  }

  // Hashed Vite assets and fonts are immutable; images get a day.
  if (pathname.startsWith('/assets/')) {
    headers['cache-control'] = 'public, max-age=31536000, immutable'
  } else if (/\.(?:jpe?g|png|webp|avif|svg|woff2|ico)$/i.test(pathname)) {
    headers['cache-control'] = 'public, max-age=86400'
  } else {
    headers['cache-control'] = 'public, max-age=0, must-revalidate'
  }

  return new Response(file, { headers })
}

/* --- server -------------------------------------------------------------- */

const server = Bun.serve({
  port: PORT,
  idleTimeout: 30,
  async fetch(req) {
    const url = new URL(req.url)

    if (url.pathname === '/api/health') {
      return Response.json({ ok: true, uptime: process.uptime() })
    }

    if (url.pathname === '/api/book') {
      if (req.method !== 'POST') {
        return Response.json({ ok: false, error: 'Method not allowed' }, { status: 405 })
      }

      const ip = clientIp(req)
      if (rateLimited(ip)) {
        return Response.json(
          { ok: false, error: 'Слишком много заявок. Попробуйте через 10 минут.' },
          { status: 429 },
        )
      }

      const length = Number(req.headers.get('content-length') ?? 0)
      if (length > 8192) {
        return Response.json({ ok: false, error: 'Слишком большой запрос.' }, { status: 413 })
      }

      let payload: unknown
      try {
        payload = await req.json()
      } catch {
        return Response.json({ ok: false, error: 'Некорректный JSON.' }, { status: 400 })
      }

      const parsed = parseBooking(payload)
      if (!parsed.ok) {
        return Response.json(
          { ok: false, error: 'Проверьте поля формы.', fields: parsed.errors },
          { status: 422 },
        )
      }

      try {
        const record = await saveBooking(parsed.value, ip)
        console.log(`[booking] ${record.createdAt} ${record.name} ${record.phone}`)
        return Response.json({ ok: true })
      } catch (err) {
        console.error('[booking] failed to persist', err)
        return Response.json(
          { ok: false, error: 'Не удалось сохранить заявку. Напишите в WhatsApp.' },
          { status: 500 },
        )
      }
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405 })
    }

    return serveStatic(url.pathname)
  },
  error(err) {
    console.error(err)
    return new Response('Internal Server Error', { status: 500 })
  },
})

console.log(`ING CAR → http://localhost:${server.port}`)
