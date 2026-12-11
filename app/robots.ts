import { MetadataRoute } from 'next'
import { siteLaunched } from '@/lib/indexing'
import { SITE_ORIGIN } from '@/lib/launch'

const SEARCH = [
 'Googlebot',
 'Bingbot',
 'OAI-SearchBot',
 'ChatGPT-User',
 'PerplexityBot',
 'Perplexity-User',
 'Claude-SearchBot',
 'Claude-User',
 'Applebot',
]

const TRAINING = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot']

export default function robots(): MetadataRoute.Robots {
 if (!siteLaunched()) {
 return { rules: { userAgent: '*', disallow: '/' } }
 }
 const allow = { allow: '/', disallow: '/api/' }
 return {
 rules: [
 { userAgent: '*', ...allow },
 { userAgent: SEARCH, ...allow },
 { userAgent: TRAINING, ...allow },
 ],
 sitemap: `${SITE_ORIGIN}/sitemap.xml`,
 }
}
