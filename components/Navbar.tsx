'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import BrandLogo from '@/components/BrandLogo'
import { isArchivedPath } from '@/lib/archived'
import { isServedPath } from '@/lib/launch'
import { LAND_HOME_PACKAGES } from '@/lib/features'
import { LAND_HOME_HUB_PATH } from '@/lib/packages'
import { trackLandHome } from '@/components/landHome/TrackedLink'

type NavItem = { href: string; label: string }

const HOMES_LINKS: NavItem[] = [
  { href: '/browse', label: 'All Homes' },
  { href: '/browse?type=single', label: 'Single-Wide' },
  { href: '/browse?type=double', label: 'Double-Wide' },
  { href: '/tiny-homes', label: 'Tiny Homes' },
  ...(LAND_HOME_PACKAGES ? [{ href: LAND_HOME_HUB_PATH, label: 'Land-Home Packages' }] : []),
].filter((link) => !isArchivedPath(link.href.split('?')[0]) && isServedPath(link.href.split('?')[0]))

const LEARN_LINKS: NavItem[] = [
  { href: '/how-pricing-works', label: 'How Pricing Works' },
  { href: '/calculator', label: 'Calculator' },
  { href: '/financing', label: 'Financing' },
  { href: '/whats-included-in-setup', label: "What's Included in Setup" },
  { href: '/manufactured-vs-mobile-home', label: 'Manufactured vs. Mobile' },
  { href: '/blog', label: 'Blog' },
].filter((link) => !isArchivedPath(link.href) && isServedPath(link.href))

const PHONE_DISPLAY = '(830) 381-1309'
const PHONE_HREF = 'tel:+18303811309'
function getInfoHref(pathname: string): string {
  if (
    pathname === '/contact' ||
    pathname === '/blog' ||
    pathname === '/tiny-homes' ||
    pathname.startsWith('/homes/') ||
    pathname.startsWith('/blog/')
  ) {
    return '#get-info'
  }
  return '/contact#get-info'
}

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red'

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  )
}

function pathOf(href: string) {
  return href.split('?')[0]
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<'homes' | 'learn' | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)

  const closeMenu = useCallback((returnFocus = false) => {
    setMenuOpen(false)
    if (returnFocus) toggleRef.current?.focus()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setOpenGroup(null)
  }, [pathname])

  useEffect(() => {
    if (!openGroup) return
    const onDoc = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenGroup(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenGroup(null)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [openGroup])

  useEffect(() => {
    if (!menuOpen) return
    const panel = panelRef.current
    panel?.querySelector<HTMLElement>('a')?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu(true)
        return
      }
      if (e.key !== 'Tab' || !panel) return
      const items = [toggleRef.current, ...Array.from(panel.querySelectorAll<HTMLElement>('a[href]'))].filter(Boolean) as HTMLElement[]
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [menuOpen, closeMenu])

  const isActive = (href: string) => {
    const path = pathOf(href)
    return pathname === path || (path === LAND_HOME_HUB_PATH && pathname.startsWith(LAND_HOME_HUB_PATH))
  }
  const infoHref = getInfoHref(pathname)
  const homesActive = HOMES_LINKS.some((l) => isActive(l.href) || pathname.startsWith('/homes/'))
  const learnActive = LEARN_LINKS.some((l) => isActive(l.href) || pathname.startsWith('/blog/'))

  function Group({
    id,
    label,
    links,
    active,
  }: {
    id: 'homes' | 'learn'
    label: string
    links: NavItem[]
    active: boolean
  }) {
    const open = openGroup === id
    return (
      <div className="relative">
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          onClick={() => setOpenGroup(open ? null : id)}
          className={`inline-flex items-center gap-1 whitespace-nowrap rounded text-sm font-semibold ${focusRing} ${
            active || open ? 'text-red' : 'text-navy'
          }`}
        >
          {label}
          <span aria-hidden="true">▾</span>
        </button>
        {open && (
          <div className="absolute left-0 top-full z-50 mt-2 min-w-[220px] rounded-xl border border-slate-200 bg-white py-2 shadow-card-hover">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  if (pathOf(link.href) === LAND_HOME_HUB_PATH) trackLandHome('land_home_nav_click', { placement: 'header' })
                  setOpenGroup(null)
                }}
                className={`block whitespace-nowrap px-4 py-2 text-sm font-semibold no-underline hover:bg-navy-50 ${focusRing} ${
                  isActive(link.href) ? 'text-red' : 'text-navy'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b bg-white transition-shadow ${
          scrolled ? 'border-slate-200 shadow-[0_2px_12px_rgba(0,32,96,0.08)]' : 'border-slate-200/70'
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-4 px-5 lg:h-20 lg:px-8">
          <Link href="/" className={`flex shrink-0 items-center rounded ${focusRing}`} aria-label="Texas Mobile Home Co home">
            <BrandLogo priority className="h-9 w-auto lg:h-11" />
          </Link>

          <nav ref={navRef} className="hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Primary">
            <Group id="homes" label="Homes" links={HOMES_LINKS} active={homesActive} />
            <Group id="learn" label="Learn" links={LEARN_LINKS} active={learnActive} />
            <Link
              href="/cities"
              aria-current={pathname === '/cities' || pathname.startsWith('/mobile-homes-') ? 'page' : undefined}
              className={`whitespace-nowrap rounded text-sm font-semibold no-underline transition-colors hover:text-red ${focusRing} ${
                pathname === '/cities' || pathname.startsWith('/mobile-homes-') ? 'text-red' : 'text-navy'
              }`}
            >
              Cities
            </Link>
            <Link
              href="/contact"
              aria-current={pathname === '/contact' ? 'page' : undefined}
              className={`whitespace-nowrap rounded text-sm font-semibold no-underline transition-colors hover:text-red ${focusRing} ${
                pathname === '/contact' ? 'text-red' : 'text-navy'
              }`}
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={PHONE_HREF}
              aria-label={`Call ${PHONE_DISPLAY}`}
              className={`hidden h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-navy/20 px-3 text-sm font-semibold text-navy no-underline transition-colors hover:border-navy lg:inline-flex xl:px-4 ${focusRing}`}
            >
              <PhoneIcon />
              <span className="hidden whitespace-nowrap xl:inline">{PHONE_DISPLAY}</span>
            </a>
            <Link
              href={infoHref}
              className={`hidden h-11 shrink-0 items-center whitespace-nowrap rounded-full bg-red px-5 text-sm font-semibold text-white no-underline transition-colors hover:bg-red-dark sm:inline-flex ${focusRing}`}
            >
              Get info
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-navy lg:hidden ${focusRing}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          ref={panelRef}
          hidden={!menuOpen}
          className={`fixed inset-x-0 bottom-0 top-16 z-30 flex-col overflow-y-auto bg-white lg:hidden ${menuOpen ? 'flex' : 'hidden'}`}
        >
          <nav aria-label="Mobile" className="flex flex-col px-5 pt-2">
            <p className="mb-1 mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Homes</p>
            {HOMES_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  if (pathOf(link.href) === LAND_HOME_HUB_PATH) trackLandHome('land_home_nav_click', { placement: 'mobile_menu' })
                  setMenuOpen(false)
                }}
                className={`flex min-h-[48px] items-center border-b border-slate-200 text-base font-semibold no-underline ${focusRing} ${
                  isActive(link.href) ? 'text-red' : 'text-navy'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <p className="mb-1 mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Learn</p>
            {LEARN_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[48px] items-center border-b border-slate-200 text-base font-semibold no-underline ${focusRing} ${
                  isActive(link.href) ? 'text-red' : 'text-navy'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/cities"
              onClick={() => setMenuOpen(false)}
              className={`mt-2 flex min-h-[56px] items-center border-b border-slate-200 text-lg font-semibold no-underline ${focusRing} ${
                pathname === '/cities' ? 'text-red' : 'text-navy'
              }`}
            >
              Cities
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className={`flex min-h-[56px] items-center border-b border-slate-200 text-lg font-semibold no-underline ${focusRing} ${
                pathname === '/contact' ? 'text-red' : 'text-navy'
              }`}
            >
              Contact
            </Link>
          </nav>
          <div className="mt-auto flex flex-col gap-3 p-5 pb-8">
            <a
              href={PHONE_HREF}
              className={`flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-navy/25 text-base font-semibold text-navy no-underline ${focusRing}`}
            >
              <PhoneIcon />
              Call {PHONE_DISPLAY}
            </a>
            <Link
              href={infoHref}
              onClick={() => setMenuOpen(false)}
              className={`flex h-14 items-center justify-center whitespace-nowrap rounded-full bg-red text-base font-semibold text-white no-underline ${focusRing}`}
            >
              Get info
            </Link>
          </div>
        </div>
      </header>

      <div
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden"
        aria-label="Quick contact"
      >
        <a href={PHONE_HREF} className={`flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-navy/25 text-sm font-semibold text-navy no-underline ${focusRing}`}>
          <PhoneIcon />
          Call
        </a>
        <Link href={infoHref} className={`flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-red text-sm font-semibold text-white no-underline ${focusRing}`}>
          Get info
        </Link>
      </div>
    </>
  )
}
