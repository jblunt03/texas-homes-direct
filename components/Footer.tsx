import Link from 'next/link'
import { LAND_HOME_PACKAGES } from '@/lib/features'
import BrandLogo from '@/components/BrandLogo'
import { LAND_HOME_HUB_PATH } from '@/lib/packages'
import TrackedLink from '@/components/landHome/TrackedLink'

export default function Footer() {
 const year = new Date().getFullYear()

 return (
 <footer className="bmh-footer">
 <div className="bmh-container">
 <div className="bmh-footer-grid">
 {/* Brand intro */}
 <div className="bmh-footer-intro">
 <Link
 href="/"
 className="bmh-brand"
 aria-label="Texas Mobile Home Co home"
 style={{
 background: '#fff',
 borderRadius: 12,
 padding: '10px 16px',
 display: 'inline-flex',
 }}
 >
 <BrandLogo height={40} />
 </Link>
 <p>
 A small, family-owned, faith-based business. Quality manufactured
 homes across Texas.
 </p>
 <div className="bmh-spacer-md" />
 <a
 href="tel:+18303811309"
 className="bmh-btn bmh-btn-primary bmh-btn-sm"
 >
 (830) 381-1309
 </a>
 </div>

 {/* Shop */}
 <div>
 <h5>Shop</h5>
 <Link href="/browse">Inventory</Link>
 {LAND_HOME_PACKAGES && (
 <TrackedLink href={LAND_HOME_HUB_PATH} event="land_home_nav_click" params={{ placement: 'footer' }}>
 Land-Home Packages
 </TrackedLink>
 )}
 </div>

 {/* Buy */}
 <div>
 <h5>Buy</h5>
 <Link href="/blog">Blog &amp; guides</Link>
 <Link href="/how-pricing-works">How pricing works</Link>
 <Link href="/whats-included-in-setup">What&rsquo;s included in setup</Link>
 <Link href="/contact">Contact us</Link>
 </div>

 {/* Company */}
 <div>
 <h5>Company</h5>
 <Link href="/cities">Cities We Serve</Link>
 <Link href="/contact">Service area</Link>
 <a href="tel:+18303811309">(830) 381-1309</a>
 </div>
 </div>

 {/* Mega mark */}
 <div className="bmh-footer-mega-mark">
 Texas <em>Mobile</em> Home Co
 </div>

 {/* Bottom bar */}
 <div className="bmh-footer-bottom">
 <span>© {year} Texas Mobile Home Co. All rights reserved.</span>
 <span>Serving all of Texas</span>
 <Link href="/blog" className="bmh-pill bmh-pill-static">
 Blog
 </Link>
 </div>
 </div>
 </footer>
 )
}
