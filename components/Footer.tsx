import Link from 'next/link'
import { LAND_HOME_PACKAGES } from '@/lib/features'
import BrandLogo from '@/components/BrandLogo'
import { LAND_HOME_HUB_PATH } from '@/lib/packages'
import { isServedPath } from '@/lib/launch'
import TrackedLink from '@/components/landHome/TrackedLink'

const linkCls =
  'block rounded py-1.5 text-sm text-white/85 no-underline transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

// Launch pages only (lib/launch.ts).
const LEARN_LINKS = [
  { href: '/how-pricing-works', label: 'How pricing works' },
  { href: '/calculator', label: 'Payment calculator' },
  { href: '/whats-included-in-setup', label: 'What’s included in setup' },
  { href: '/manufactured-vs-mobile-home', label: 'Manufactured vs. mobile home' },
  { href: '/blog', label: 'Blog & guides' },
].filter((l) => isServedPath(l.href))

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto w-full max-w-[1240px] px-5 pb-8 pt-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              aria-label="Texas Mobile Home Co home"
              className="inline-flex rounded-xl bg-white px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <BrandLogo className="h-9 w-auto" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/80">
              A small, family-owned, faith-based business. Quality manufactured homes across Texas.
            </p>
            <a
              href="tel:+18303811309"
              className="mt-5 inline-flex h-11 items-center rounded-full bg-red px-5 text-sm font-semibold text-white no-underline transition-colors hover:bg-red-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              (830) 381-1309
            </a>
          </div>

          <nav aria-label="Shop">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Shop</h2>
            <Link href="/browse" className={linkCls}>
              Shop Homes
            </Link>
            <Link href="/tiny-homes" className={linkCls}>
              Tiny Homes
            </Link>
            {LAND_HOME_PACKAGES && (
              <TrackedLink href={LAND_HOME_HUB_PATH} event="land_home_nav_click" params={{ placement: 'footer' }} className={linkCls}>
                Land-Home Packages
              </TrackedLink>
            )}
            <Link href="/cities" className={linkCls}>
              Cities We Serve
            </Link>
          </nav>

          <nav aria-label="Learn">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Learn</h2>
            {LEARN_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls}>
                {l.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Company">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Contact</h2>
            <Link href="/contact" className={linkCls}>
              Contact us
            </Link>
            <Link href="/about" className={linkCls}>
              About us
            </Link>
            <Link href="/financing" className={linkCls}>
              Financing
            </Link>
            <Link href="/contact#get-info" className={linkCls}>
              Get info
            </Link>
            <a href="tel:+18303811309" className={linkCls}>
              (830) 381-1309
            </a>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row">
          <span>© {year} Texas Mobile Home Co. All rights reserved.</span>
          <span className="flex gap-4">
            <Link href="/privacy" className="text-white/70 no-underline hover:text-white">Privacy</Link>
            <Link href="/terms" className="text-white/70 no-underline hover:text-white">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
