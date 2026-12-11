import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isServedPath } from '@/lib/launch'

// Canonical host is the apex. www and http redirect here in one hop.
const CANONICAL_HOST = 'texasmobilehomeco.com'
const PRODUCTION_HOSTS = new Set(['www.texasmobilehomeco.com', CANONICAL_HOST])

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
 return NextResponse.redirect(dest, 301)
 }
 } else if (slash) {
 const dest = new URL(request.url)
 dest.pathname = stripTrailingSlash(pathname)
 return NextResponse.redirect(dest, 301)
 }
 if (!isServedPath(stripTrailingSlash(pathname))) {
 return new NextResponse('Not Found', { status: 404 })
 }
 }

 // The root layout picks one business JSON-LD block from this path.
 // Static files, including the IndexNow key, are left alone.
 const requestHeaders = new Headers(request.headers)
 requestHeaders.set('x-pathname', request.nextUrl.pathname)
 return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
 matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.[\\w]+$).*)'],
}
