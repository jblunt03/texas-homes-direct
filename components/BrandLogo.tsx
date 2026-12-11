import Image from 'next/image'

const FILE = { w: 1560, h: 878 }
/** Visible mark inside the exported JPEG (the file has a wide white margin). */
const MARK = { x: 213, y: 301, w: 1135, h: 276 }

/** Horizontal logo. `height` is the mark height in px so it fits the current header. */
export default function BrandLogo({ height = 48 }: { height?: number }) {
  const scale = height / MARK.h
  const boxW = Math.round(MARK.w * scale)
  const boxH = Math.round(MARK.h * scale)
  return (
    <span
      style={{
        display: 'inline-block',
        width: boxW,
        height: boxH,
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <Image
        src="/brand/tmhc-logo-horizontal.jpg"
        alt="Texas Mobile Home Co"
        width={FILE.w}
        height={FILE.h}
        priority={height >= 48}
        style={{
          position: 'absolute',
          width: Math.round(FILE.w * scale),
          height: Math.round(FILE.h * scale),
          maxWidth: 'none',
          left: Math.round(-MARK.x * scale),
          top: Math.round(-MARK.y * scale),
        }}
      />
    </span>
  )
}
