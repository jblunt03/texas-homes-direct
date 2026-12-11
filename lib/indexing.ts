/**
 * Indexable only after an explicit production launch.
 * Previews stay noindex even if SITE_LAUNCHED is set on that deployment.
 */
export function siteLaunched(): boolean {
 if (process.env.VERCEL_ENV === 'preview') return false
 return process.env.SITE_LAUNCHED === 'true'
}
