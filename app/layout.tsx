import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://junk-pizza.vercel.app'
const siteName = 'JUNK PIZZA'
const siteDescription = 'JUNK PIZZAは、ナポリの伝統と薪窯の技術を茨城で楽しめる、没入感のあるピッツァレストランです。'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'JUNK PIZZA | 茨城の薪窯ピッツァレストラン',
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    '茨城 ピザ',
    '茨城 ピッツァ',
    '薪窯ピザ 茨城',
    'ナポリピッツァ 茨城',
    'JUNK PIZZA',
    'イタリアン 茨城',
  ],
  authors: [{ name: siteName }],
  category: 'restaurant',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: '/',
    siteName,
    title: 'JUNK PIZZA | 茨城の薪窯ピッツァレストラン',
    description: siteDescription,
    images: [
      {
        url: '/images/hero-pizza.jpg',
        width: 1200,
        height: 630,
        alt: 'JUNK PIZZAの薪窯で焼き上げるピッツァ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JUNK PIZZA | 茨城の薪窯ピッツァレストラン',
    description: siteDescription,
    images: ['/images/hero-pizza.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: '#f5f2ed',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className="bg-[#f5f2ed]">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
