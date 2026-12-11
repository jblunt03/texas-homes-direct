import type { ReactNode } from 'react'

/** Page band with a consistent container. `width="prose"` caps at max-w-3xl for reading. */
export default function PageSection({
  children,
  tone = 'white',
  width = 'wide',
  id,
  className = '',
  ...rest
}: {
  children: ReactNode
  tone?: 'white' | 'soft'
  width?: 'wide' | 'prose'
  id?: string
  className?: string
} & Omit<React.HTMLAttributes<HTMLElement>, 'className' | 'id'>) {
  const bg = tone === 'soft' ? 'bg-navy-50' : 'bg-white'
  const max = width === 'prose' ? 'max-w-3xl' : 'max-w-[1240px]'
  return (
    <section id={id} className={`${bg} py-10 sm:py-14 ${id ? 'scroll-mt-28' : ''} ${className}`} {...rest}>
      <div className={`mx-auto w-full ${max} px-5 lg:px-8`}>{children}</div>
    </section>
  )
}
