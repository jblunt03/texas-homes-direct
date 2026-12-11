import Image from 'next/image'

/** Horizontal logo (1182x323). `className` sets the rendered height. */
export default function BrandLogo({ className = 'h-10 w-auto', priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/tmhc-logo-horizontal.png"
      alt="Texas Mobile Home Co"
      width={1182}
      height={323}
      priority={priority}
      sizes="160px"
      className={className}
    />
  )
}
