import { Button } from '@/components/ui/button'
import { Calendar, MapPin } from 'lucide-react'

export const Location = () => {
	return (
		<section className="bg-primary text-primary-foreground px-6 py-20">
			<div className="mx-auto max-w-6xl">
				<div className="mb-16 text-center">
					<h2 className="mb-4 font-serif text-4xl font-bold md:text-5xl">
						Ubicación y Fechas
					</h2>
					<div className="bg-primary-foreground/30 mx-auto h-1 w-24"></div>
				</div>

				<div className="grid items-center gap-12 md:grid-cols-2">
					<div className="text-center md:text-left">
						<div className="mb-8">
							<div className="mb-4 flex items-center justify-center md:justify-start">
								<Calendar className="mr-3 h-8 w-8" />
								<h3 className="font-serif text-3xl font-bold">Fechas</h3>
							</div>
							<p className="mb-2 text-2xl font-semibold">
								10, 11 y 12 de Octubre
							</p>
							<p className="text-xl opacity-90">Fin de semana de celebración</p>
						</div>

						<div>
							<div className="mb-4 flex items-center justify-center md:justify-start">
								<MapPin className="mr-3 h-8 w-8" />
								<h3 className="font-serif text-3xl font-bold">Ubicación</h3>
							</div>
							{/* <p className="mb-2 text-2xl font-semibold">Pontejos</p>
							<p className="mb-6 text-xl opacity-90">Cantabria, España</p> */}
							<p className="mb-2 text-2xl font-semibold">Por determinar</p>

							<Button
								size="lg"
								variant="outline"
								disabled
								className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
							>
								<MapPin className="mr-2 h-5 w-5" />
								Ver en Google Maps
							</Button>
						</div>
					</div>

					<div className="bg-primary-foreground/10 rounded-lg p-8 backdrop-blur-sm">
						<h4 className="mb-6 text-center font-serif text-2xl font-bold">
							¡Te esperamos!
						</h4>
						<p className="text-center text-lg leading-relaxed opacity-90">
							Ven a celebrar con nosotros las Fiestas de San Panti en el corazón
							de Pontejos. Tres días llenos de tradición, música, bailes y la
							mejor compañía.
						</p>
					</div>
				</div>
			</div>
		</section>
	)
}
