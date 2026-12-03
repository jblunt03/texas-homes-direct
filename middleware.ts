import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Canonical host. A request for the apex host, or http on a production host,
// that reaches this app is one 308 to https://www.texashomesdirect.com.
// The path and query are kept. A trailing slash is removed in that same hop
// (the homepage path stays "/"). A same-host slash-only cleanup stays a 301.
//
// The second matcher runs for every path on texashomesdirect.com, including
// /sitemap.xml, /robots.txt, /llms.txt, the IndexNow key file and images, so
// those are not served from the apex once the dashboard redirect is off.
//
// Vercel still 308s texashomesdirect.com to www before this app runs, and
// that hop keeps a trailing slash. Turn it off only after this code is on
// production and checked: project texas-homes-direct → Settings → Domains →
// texashomesdirect.com → connected, no redirect (serves Production). Leave
// www.texashomesdirect.com as the primary domain. No DNS change. Rollback is
// setting the apex back to "Redirect to www.texashomesdirect.com, 308".
// This file does not change DNS or domain settings.
const CANONICAL_HOST = 'www.texashomesdirect.com'
const PRODUCTION_HOSTS = new Set(['texashomesdirect.com', CANONICAL_HOST])

function stripTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.replace(/\/+$/, '') || '/'
  return pathname
}

export function middleware(request: NextRequest) {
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
        // 308 when the host or protocol changes, matching the domain redirect
        // this replaces. 301 when the only change is dropping a trailing slash.
        return NextResponse.redirect(dest, needsHost ? 308 : 301)
      }
    } else if (slash) {
      const dest = new URL(request.url)
      dest.pathname = stripTrailingSlash(pathname)
      return NextResponse.redirect(dest, 301)
    }
  }

  // The root layout picks one business JSON-LD block from this path.
  // Static files, including the IndexNow key, are left alone on www.
  // On the apex host the matcher above sends them to www first.
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-pathname', request.nextUrl.pathname)
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.[\\w]+$).*)',
    { source: '/:path*', has: [{ type: 'host', value: 'texashomesdirect.com' }] },
  ],
}
