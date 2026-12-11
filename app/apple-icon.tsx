import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
 return new ImageResponse(
 (
 <div
 style={{
 width: '100%',
 height: '100%',
 display: 'flex',
 alignItems: 'center',
 justifyContent: 'center',
 background: '#2b0000',
 color: '#ffffff',
 fontSize: 28,
 fontWeight: 700,
 textAlign: 'center',
 lineHeight: 1.15,
 padding: 16,
 }}
 >
 Texas Mobile Home Co
 </div>
 ),
 { ...size },
 )
}
