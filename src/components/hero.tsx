import { Button } from '@/components/ui/button'
import { Calendar, MapPin } from 'lucide-react'

export const Hero = () => {
	return (
		<section className="relative flex h-screen overflow-hidden">
			<div
				className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-xs filter"
				style={{
					backgroundImage: `url('/img/pontejos.webp')`,
				}}
			>
				<div className="absolute inset-0 bg-black/30"></div>
			</div>

			<div className="relative z-10 mx-auto flex max-w-4xl flex-col justify-evenly px-6 text-center">
				<div>
					<h1 className="font-phosphate mb-6 text-4xl drop-shadow-lg md:text-6xl">
						FIESTAS
					</h1>
					<h2 className="font-phosphate mb-4 text-7xl drop-shadow-lg md:text-9xl text-primary">
						SAN PANTI
					</h2>
					<p className="font-phosphate mb-8 text-3xl font-light drop-shadow-md md:text-5xl">
						PONTEJOS
					</p>
				</div>
				<div className="flex flex-col justify-center gap-4 sm:flex-row">
					<Button
						size="lg"
						className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 font-mono text-lg"
					>
						<Calendar className="mr-2 h-5 w-5" />
						Ver Programa
					</Button>
					<Button
						size="lg"
						variant="outline"
						className="hover:text-foreground border-white bg-transparent px-8 py-4 font-mono text-lg text-white hover:bg-white"
					>
						<MapPin className="mr-2 h-5 w-5" />
						Cómo Llegar
					</Button>
				</div>
			</div>
		</section>
	)
}
