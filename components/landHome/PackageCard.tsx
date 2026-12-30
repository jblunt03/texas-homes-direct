import Image from 'next/image'
import Link from 'next/link'
import PackagePrice from '@/components/landHome/PackagePrice'
import { type LandHomePackage, packageName, packagePath } from '@/lib/packages'

/**
 * Land-home package card matching the redesign HomeCard: modern sans title,
 * spaced specs, and a "View details →" action. Photo badges stay on the image.
 */
export default function PackageCard({ pkg, priority = false }: { pkg: LandHomePackage; priority?: boolean }) {
  const s = pkg.home
  const name = packageName(pkg)
  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-shadow hover:shadow-card-hover"
      data-package-card=""
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-navy-50">
        <Image
          src={pkg.image.src}
          alt={pkg.image.alt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex max-w-[calc(100%-1.5rem)] flex-wrap gap-1.5">
          <span className="bmh-listing-badge bmh-inv-card-tag">Land-Home Package</span>
        </div>
        <span className="bmh-example-tag">Example home</span>
        {pkg.image.kind === 'render' && (
          <span className="bmh-lh-illustration-badge bmh-lh-illustration-badge-card" data-lh-badge="">Illustration</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="m-0 text-xl font-bold text-navy">
          <Link href={packagePath(pkg)} className="bmh-card-link">
            {name}
          </Link>
        </h3>
        <p className="mb-4 mt-1 text-sm text-slate-600">
          <span className="bmh-location-label" data-location-label="">{pkg.locationLabel}</span>
          {' · '}
          {s.beds} bd · {s.baths} ba · {s.sqft.toLocaleString('en-US')} sq ft · {s.wideType} · {pkg.acres} acres
        </p>
        <div className="mt-auto flex flex-col gap-3 border-t border-slate-200 pt-4">
          <span className="min-w-0 text-lg font-bold leading-snug text-navy sm:text-xl">
            <PackagePrice price={pkg.price} monthlyPayment={pkg.monthlyPayment} />
          </span>
          <span className="inline-flex shrink-0 items-center whitespace-nowrap text-sm font-semibold text-red">
            View details →
          </span>
        </div>
      </div>
    </article>
  )
}
