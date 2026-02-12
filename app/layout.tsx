import React from "react"
import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'BANTABA - Food Delivery Guinea | L\'application qui parle ta langue',
  description: 'BANTABA - La plateforme de livraison de repas la plus inclusive et intelligente de Guinee. Commande vocale en francais, Soussou, Malinke, Pular. Livraison rapide a Conakry.',
  generator: 'BANTABA',
  keywords: ['food delivery', 'Guinea', 'Conakry', 'livraison repas', 'Orange Money', 'MTN MoMo', 'commande vocale'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
