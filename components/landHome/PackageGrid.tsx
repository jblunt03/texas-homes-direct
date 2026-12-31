import PackageCard from '@/components/landHome/PackageCard'
import type { LandHomePackage } from '@/lib/packages'

/** Stacked split cards, one package per row. */
export default function PackageGrid({ packages }: { packages: LandHomePackage[] }) {
  return (
    <div className="flex flex-col gap-5" data-package-grid="">
      {packages.map((p, i) => (
        <PackageCard key={p.slug} pkg={p} priority={i < 2} />
      ))}
    </div>
  )
}
