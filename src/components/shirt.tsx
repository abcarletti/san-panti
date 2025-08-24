import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ZoomableImage } from '@/components/zoomable-image'
import { ShirtIcon, ZoomIn } from 'lucide-react'

export const Shirt = () => {
	return (
		<section className="px-6 py-20">
			<div className="mx-auto max-w-6xl">
				<div className="mb-16 text-center">
					<h2 className="text-foreground mb-4 font-serif text-4xl font-bold md:text-5xl">
						Camiseta Oficial
					</h2>
					<div className="bg-primary mx-auto mb-6 h-1 w-24"></div>
					<p className="text-muted-foreground mx-auto max-w-2xl text-xl">
						Lleva contigo el espíritu de las fiestas con nuestra camiseta
						conmemorativa
					</p>
				</div>

				<div className="grid items-center gap-12 lg:grid-cols-2">
					<div>
						<ZoomableImage
							src="/img/shirt.webp"
							alt="Camiseta Fiestas San Panti"
						>
							<Card className="bg-card group hover:shadow-3xl cursor-pointer overflow-hidden border-0 shadow-2xl transition-all duration-300">
								<CardContent className="relative p-12">
									<div className="relative">
										<img
											src="/img/shirt.webp"
											alt="Camiseta Fiestas San Panti"
											className="h-auto w-full rounded-lg transition-transform duration-300 group-hover:scale-105"
										/>
										<div className="bg-primary text-primary-foreground absolute -top-2 -right-2 rounded-lg p-3 duration-300 group-hover:-top-7 group-hover:-right-6">
											<ShirtIcon className="h-6 w-6" />
										</div>
										{/* Icono de lupa que aparece en hover */}
										<div className="bg-primary text-primary-foreground absolute right-2 bottom-2 rounded-full p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
											<ZoomIn className="h-5 w-5" />
										</div>
									</div>
								</CardContent>
							</Card>
						</ZoomableImage>
					</div>

					<div className="space-y-8">
						<div>
							<h3 className="text-foreground mb-6 font-serif text-3xl font-bold">
								Edición Limitada
							</h3>
							<p className="text-muted-foreground mb-8 text-lg leading-relaxed">
								Diseño exclusivo que captura la esencia de nuestras fiestas
								patronales. Con elementos tradicionales del pueblo y colores que
								representan nuestra identidad.
							</p>
						</div>

						<div className="grid grid-cols-2 gap-6">
							<div className="bg-muted/50 rounded-lg p-6 text-center">
								<h4 className="text-foreground mb-2 font-semibold">Material</h4>
								<p className="text-muted-foreground">100% Algodón</p>
							</div>
							<div className="bg-muted/50 rounded-lg p-6 text-center">
								<h4 className="text-foreground mb-2 font-semibold">Tallas</h4>
								<p className="text-muted-foreground">S - XXL</p>
							</div>
							<div className="bg-muted/50 rounded-lg p-6 text-center">
								<h4 className="text-foreground mb-2 font-semibold">Precio</h4>
								<p className="text-muted-foreground">15€</p>
							</div>
							<div className="bg-muted/50 rounded-lg p-6 text-center">
								<h4 className="text-foreground mb-2 font-semibold">
									Disponible
								</h4>
								<p className="text-muted-foreground">En fiestas</p>
							</div>
						</div>

						<Button
							size="lg"
							disabled
							className="bg-primary hover:bg-primary/90 text-primary-foreground w-full"
						>
							<ShirtIcon className="mr-2 h-5 w-5" />
							Reservar Camiseta (Próximamente)
						</Button>
					</div>
				</div>
			</div>
		</section>
	)
}
