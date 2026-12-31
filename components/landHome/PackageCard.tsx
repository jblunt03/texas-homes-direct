import Image from 'next/image'
import Link from 'next/link'
import PackagePrice from '@/components/landHome/PackagePrice'
import { type LandHomePackage, packageName, packagePath } from '@/lib/packages'

/**
 * Split land-home card: photo on one side, acreage as the lead stat on the other.
 * Prices, acreage, beds, baths, and square feet stay the package data.
 */
export default function PackageCard({ pkg, priority = false }: { pkg: LandHomePackage; priority?: boolean }) {
  const s = pkg.home
  const name = packageName(pkg)
  return (
    <article
      className="group relative overflow-hidden rounded-none border-l-4 border-red bg-white shadow-card"
      data-package-card=""
    >
      <div className="grid md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)]">
        <div className="relative min-h-[220px] overflow-hidden bg-navy md:min-h-[280px]">
          <Image
            src={pkg.image.src}
            alt={pkg.image.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 55vw"
            className="object-cover"
          />
          <div className="absolute left-3 top-3 flex max-w-[calc(100%-1.5rem)] flex-wrap gap-1.5">
            <span className="bmh-listing-badge bmh-inv-card-tag">Land-Home Package</span>
          </div>
          <span className="bmh-example-tag">Example home</span>
          {pkg.image.kind === 'render' && (
            <span className="bmh-lh-illustration-badge bmh-lh-illustration-badge-card" data-lh-badge="">Illustration</span>
          )}
        </div>
        <div className="flex flex-col bg-navy px-5 py-6 text-white sm:px-7">
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Lot size</p>
          <p className="m-0 mt-1 text-5xl font-bold leading-none tracking-tight text-white sm:text-6xl">
            {pkg.acres}
            <span className="ml-2 text-lg font-semibold text-white/80">acres</span>
          </p>
          <h3 className="m-0 mt-5 text-xl font-bold text-white">
            <Link href={packagePath(pkg)} className="bmh-card-link text-white no-underline">
              {name}
            </Link>
          </h3>
          <p className="mb-0 mt-2 text-sm text-white/80">
            <span className="bmh-location-label !text-white" data-location-label="">{pkg.locationLabel}</span>
            {' · '}
            {s.beds} bd · {s.baths} ba · {s.sqft.toLocaleString('en-US')} sq ft · {s.wideType}
          </p>
          <p className="mb-0 mt-3 text-sm text-white/80">Home shown is an example.</p>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6">
            <span className="min-w-0 text-lg font-bold leading-snug text-white sm:text-xl [&_.bmh-price-figure]:text-white [&_.bmh-price-label]:text-white/75">
              <PackagePrice price={pkg.price} />
            </span>
            <span className="inline-flex shrink-0 items-center whitespace-nowrap text-sm font-semibold text-white">
              View this lot →
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
