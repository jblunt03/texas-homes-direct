import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
 return {
 name: 'Texas Mobile Home Co',
 short_name: 'Texas Mobile Home Co',
 start_url: '/',
 display: 'standalone',
 background_color: '#ffffff',
 theme_color: '#002060',
 }
}
