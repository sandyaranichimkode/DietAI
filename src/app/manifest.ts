import { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DietAI - Personal Dietician',
    short_name: 'DietAI',
    description: 'AI-Powered personalized diet plans and predictive metrics.',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#0f172a',
    theme_color: '#22c55e',
    icons: [
      {
        src: 'https://cdn-icons-png.flaticon.com/512/3208/3208578.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: 'https://cdn-icons-png.flaticon.com/512/3208/3208578.png',
        sizes: '512x512',
        type: 'image/png'
      },
    ],
  }
}
