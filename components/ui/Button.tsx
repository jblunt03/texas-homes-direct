import Link from 'next/link'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'navy' | 'outline' | 'white'
type Size = 'md' | 'lg'

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-red text-white hover:bg-red-dark',
  navy: 'bg-navy text-white hover:bg-navy-dark',
  outline: 'border border-navy/25 bg-white text-navy hover:border-navy',
  white: 'bg-white text-navy hover:bg-navy-50',
}
const SIZES: Record<Size, string> = { md: 'h-11 px-5 text-sm', lg: 'h-12 px-7 text-[15px]' }

/** Link-styled button. Use `href` with tel: for calls; internal paths use next/link. */
export default function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...rest
}: {
  href: string
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const cls = `inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold no-underline transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red ${VARIANTS[variant]} ${SIZES[size]} ${className}`
  if (href.startsWith('tel:') || href.startsWith('http')) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  )
}
