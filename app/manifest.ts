import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Quintes Protocol',
    short_name: 'Quintes',
    description: 'Shariah-structured collateral infrastructure on Arbitrum, with a minimum 200% collateral ratio.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#FFC700',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}
