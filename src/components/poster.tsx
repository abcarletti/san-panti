'use client'

import { Card, CardContent } from '@/components/ui/card'
import { ZoomableImage } from '@/components/zoomable-image'
import { ZoomIn } from 'lucide-react'

export const Poster = () => {
	return (
		<section className="bg-muted/30 px-6 py-20">
			<div className="mx-auto max-w-6xl">
				<div className="mb-16 text-center">
					<h2 className="text-foreground mb-4 font-serif text-4xl font-bold md:text-5xl">
						Cartel
					</h2>
					<div className="bg-primary mx-auto mb-6 h-1 w-24"></div>
					<p className="text-muted-foreground mx-auto max-w-2xl text-xl">
						Programa completo de las Fiestas de San Panti
					</p>
				</div>

				<div className="flex justify-center">
					<ZoomableImage
						src="/img/cartel.webp"
						alt="Cartel Fiestas San Panti - Programa completo"
					>
						<Card className="bg-card group hover:shadow-3xl relative max-w-2xl cursor-pointer overflow-hidden border-0 shadow-2xl transition-all duration-300 p-0">
							<CardContent className="relative p-0">
								<img
									src="/img/cartel.webp"
									alt="Cartel Fiestas San Panti - Programa completo"
									className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
								/>
								{/* Icono de lupa que aparece en hover */}
								<div className="bg-primary text-primary-foreground absolute right-4 bottom-4 rounded-full p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
									<ZoomIn className="h-5 w-5" />
								</div>
							</CardContent>
						</Card>
					</ZoomableImage>
				</div>
			</div>
		</section>
	)
}
