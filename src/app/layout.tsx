import type { Metadata, Viewport } from 'next'
import { Geist_Mono } from 'next/font/google'
import './globals.css'

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
})

export const metadata: Metadata = {
	metadataBase: new URL('https://sanpanti.es'),
	title: 'Fiestas de San Panti - Pontejos | Programa 2025',
	description:
		'Descubre el programa completo de las Fiestas de San Panti en Pontejos. Tradición, diversión y cultura en un evento único. ¡No te lo pierdas!',
	keywords: [
		'San Panti',
		'Pontejos',
		'fiestas',
		'programa',
		'2025',
		'tradición',
		'pueblo',
		'eventos',
		'cultura',
		'celebración',
	],
	authors: [{ name: 'Pontejos' }],
	creator: 'Angel Bolado Carletti',
	publisher: 'Angel Bolado Carletti',
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
	openGraph: {
		type: 'website',
		locale: 'es_ES',
		url: 'https://sanpanti.es',
		siteName: 'Fiestas de San Panti - Pontejos',
		title: 'Fiestas de San Panti - Pontejos | Programa 2025',
		description:
			'Descubre el programa completo de las Fiestas de San Panti en Pontejos. Tradición, diversión y cultura en un evento único.',
		images: [
			{
				url: '/img/pontejos.webp',
				width: 1200,
				height: 630,
				alt: 'Fiestas de San Panti - Pontejos',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Fiestas de San Panti - Pontejos | Programa 2025',
		description:
			'Descubre el programa completo de las Fiestas de San Panti en Pontejos. Tradición, diversión y cultura en un evento único.',
		images: ['/img/pontejos.webp'],
		creator: '@abcarletti',
		site: '@pontejos',
	},
	icons: {
		icon: '/favicon.ico',
		shortcut: '/favicon.ico',
		apple: '/favicon.ico',
	},
	manifest: '/manifest.json',
	alternates: {
		canonical: 'https://sanpanti.es',
	},
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	maximumScale: 1,
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="es">
			<body className={`${geistMono.variable} antialiased`}>{children}</body>
		</html>
	)
}
