import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Canonical host. Apex and http requests that reach this app 301 here in
// one hop. Vercel’s domain settings currently 308 the apex before the app
// runs, so those hops are not replaced until that dashboard redirect is
// changed. This file does not touch DNS or domain settings.
const CANONICAL_HOST = 'www.texashomesdirect.com'
const PRODUCTION_HOSTS = new Set(['texashomesdirect.com', CANONICAL_HOST])

function stripTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.replace(/\/+$/, '') || '/'
  return pathname
}

function unauthorized(): NextResponse {
  return new NextResponse('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Texas Homes Direct", charset="UTF-8"',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}

function withRobotsTag(response: NextResponse): NextResponse {
  response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}

// Compare every byte. Never return on the first mismatch.
function timingSafeEqual(left: Uint8Array, right: Uint8Array): boolean {
  const length = Math.max(left.length, right.length)
  let mismatch = left.length ^ right.length
  for (let i = 0; i < length; i++) {
    mismatch |= (left[i] ?? 0) ^ (right[i] ?? 0)
  }
  return mismatch === 0
}

// Any username. Password is the bytes after the first colon (UTF-8).
function basicPassword(request: NextRequest): Uint8Array | null {
  const header = request.headers.get('authorization')
  if (!header) return null
  const match = /^Basic\s+(\S+)/i.exec(header.trim())
  if (!match) return null
  let decoded: string
  try {
    decoded = atob(match[1])
  } catch {
    return null
  }
  const bytes = new Uint8Array(decoded.length)
  for (let i = 0; i < decoded.length; i++) bytes[i] = decoded.charCodeAt(i)
  const colon = bytes.indexOf(0x3a)
  if (colon < 0) return null
  return bytes.subarray(colon + 1)
}

function isAuthorized(request: NextRequest): boolean {
  const expected = process.env.SITE_PASSWORD
  if (!expected) return false
  const provided = basicPassword(request)
  if (!provided) return false
  return timingSafeEqual(provided, new TextEncoder().encode(expected))
}

export function middleware(request: NextRequest) {
  if (!isAuthorized(request)) return unauthorized()

  const method = request.method
  if (method === 'GET' || method === 'HEAD') {
    const hostHeader = (request.headers.get('host') || '').toLowerCase()
    const host = hostHeader.split(':')[0]
    const forwarded = (request.headers.get('x-forwarded-proto') || '')
      .split(',')[0]
      .trim()
      .toLowerCase()
    const proto = forwarded || request.nextUrl.protocol.replace(':', '')
    const pathname = request.nextUrl.pathname
    const slash = pathname.length > 1 && pathname.endsWith('/')
    // Homepage "/" and "https://host" are the same request path, so a
    // trailing-slash homepage cannot be told apart here.
    if (PRODUCTION_HOSTS.has(host)) {
      const needsHost = host !== CANONICAL_HOST || proto !== 'https'
      if (needsHost || slash) {
        // A plain URL, not NextURL: NextURL reapplies the request's trailing slash.
        const dest = new URL(request.url)
        dest.protocol = 'https:'
        dest.hostname = CANONICAL_HOST
        dest.port = ''
        dest.pathname = stripTrailingSlash(pathname)
        return withRobotsTag(NextResponse.redirect(dest, 301))
      }
    } else if (slash) {
      const dest = new URL(request.url)
      dest.pathname = stripTrailingSlash(pathname)
      return withRobotsTag(NextResponse.redirect(dest, 301))
    }
  }

  // The root layout picks one business JSON-LD block from this path.
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-pathname', request.nextUrl.pathname)
  return withRobotsTag(NextResponse.next({ request: { headers: requestHeaders } }))
}

export const config = {
  // Every path: pages, /api, robots.txt, sitemap.xml, the IndexNow key, and static assets.
  matcher: ['/:path*'],
}
