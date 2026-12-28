import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter, Montserrat } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { LanguageProvider } from '@/components/LanguageContext'
import { PRICE_MODE_BOOT_SCRIPT } from '@/lib/priceMode'
import { siteLaunched } from '@/lib/indexing'
import JsonLd from '@/components/JsonLd'
import { graph, organizationNode, websiteNode } from '@/lib/schema'

const inter = Inter({
 subsets: ['latin'],
 variable: '--font-inter',
 display: 'swap',
})
const montserrat = Montserrat({
 subsets: ['latin'],
 variable: '--font-montserrat',
 display: 'swap',
 weight: ['400', '600', '700', '800'],
})

export const metadata: Metadata = {
 metadataBase: new URL('https://texasmobilehomeco.com'),
 title: {
 default:
 'Texas Mobile Home Co | Manufactured Homes for Sale in Texas',
 template: '%s | Texas Mobile Home Co',
 },
 description:
 "Texas's most transparent manufactured home marketplace. Browse manufactured homes, get real financing numbers, and talk to Justin — no dealership pressure.",
 keywords: [
 'manufactured homes Texas',
 'mobile homes for sale Texas',
 'Clayton homes Texas',
 'manufactured home financing Texas',
 'tiny homes Texas',
 'San Antonio mobile homes',
 'Houston mobile homes',
 ],
 authors: [{ name: 'Justin' }],
 openGraph: {
 title: 'Texas Mobile Home Co | Manufactured Homes for Sale in Texas',
 description:
 "Texas's most transparent manufactured home marketplace. Real homes. Real numbers. Real talk.",
 url: 'https://texasmobilehomeco.com',
 siteName: 'Texas Mobile Home Co',
 locale: 'en_US',
 type: 'website',
 },
 twitter: {
 card: 'summary_large_image',
 title: 'Texas Mobile Home Co',
 description: 'Texas manufactured homes. Real numbers. No pressure.',
 },
 robots: siteLaunched()
 ? { index: true, follow: true }
 : { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export default function RootLayout({
 children,
}: {
 children: React.ReactNode
}) {
 return (
 // suppressHydrationWarning: the boot script below may add data-price-mode
 // to <html> before React hydrates (CLAUDE.md "Cash price").
 <html lang="en" className={`${inter.variable} ${montserrat.variable}`} suppressHydrationWarning>
 <head>
 {/* Applies the visitor's saved price mode before first paint, so cards never flip after load. */}
 <script dangerouslySetInnerHTML={{ __html: PRICE_MODE_BOOT_SCRIPT }} />
 </head>
 <body className="font-sans antialiased">
 <JsonLd data={graph([organizationNode(), websiteNode()])} />
 <LanguageProvider>
 <Navbar />
 <main className="min-h-[60vh]">{children}</main>
 <Footer />
 </LanguageProvider>
 <Script src="https://link.runmyleads.com/js/form_embed.js" strategy="afterInteractive" />
 </body>
 </html>
 )
}
