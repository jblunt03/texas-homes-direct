import type { ReactNode } from 'react'

const TONES = {
  white: 'bg-white/95 text-navy',
  navy: 'bg-navy text-white',
  red: 'bg-red text-white',
} as const

export default function Badge({ children, tone = 'white' }: { children: ReactNode; tone?: keyof typeof TONES }) {
  return (
    <span className={`inline-block shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${TONES[tone]}`}>
      {children}
    </span>
  )
}
