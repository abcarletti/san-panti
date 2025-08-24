import { Card, CardContent } from "@/components/ui/card"
import { Users } from "lucide-react"

export const Message = () => {
	return (
		<section className="px-6 py-20">
			<div className="mx-auto max-w-6xl">
				<div className="mb-16 text-center">
					<h2 className="text-foreground mb-4 font-serif text-4xl font-bold md:text-5xl">
						Mensaje de la Alcaldesa
					</h2>
					<div className="bg-primary mx-auto h-1 w-24"></div>
				</div>

				<Card className="bg-card border-0 shadow-2xl">
					<CardContent className="p-12">
						<div className="grid gap-12 md:grid-cols-3">
							<div className="md:col-span-1">
								<div className="relative">
									<img
										src="/img/pedanea.webp"
										alt="María Castañeda Carrera, Alcaldesa"
										className="w-full rounded-lg shadow-lg"
									/>
									<div className="bg-primary text-primary-foreground absolute -right-4 -bottom-4 rounded-lg p-4 shadow-lg">
										<Users className="h-8 w-8" />
									</div>
								</div>
							</div>

							<div className="md:col-span-2">
								<blockquote className="text-muted-foreground mb-8 text-lg leading-relaxed md:text-xl gap-6 flex flex-col">
									<p>
										&quot;Queridos vecinos y vecinas, Es un orgullo daros la
										bienvenida este año a nuestras primeras fiestas patronales.
										Estos días son el reflejo de lo que somos como pueblo:
										unión, alegría y tradición compartida.
									</p>
									<p>
										Es un honor dirigirme a todxs vosotrxs para inaugurar este
										San Panti verdadero, que este año recuperamos con la mejor
										de las compañías: nuestros mejores amiguis. Aunque las
										fiestas oficiales se han ido apagando, aquí seguimos
										nosotrxs, empeñados en mantener vivas las tradiciones.
									</p>
									<p>
										Durante este fin de semana reviviremos lo que antes duraba
										siete días: bailes, juegos, concursos, comidas largas y
										risas más largas todavía. Será un programa intenso, pero
										estoy segura de que el entusiasmo suplirá al calendario.
									</p>
									<p>
										Quiero agradecer de corazón a todas las personas que han
										hecho posible estas fiestas: a los “patrocinadores”, a la
										improvisada comisión de fiestas, a la diseñadora del cartel
										y de la camiseta oficial, al creador de la página web, a los
										voluntarixs que van a organizar forzosamente las diferentes
										actividades sin ellos saberlo... Sin vosotros, nada de esto
										tendría sentido.
									</p>
									<p>
										Os invito a disfrutar de las fiestas del pueblo como si
										volviéramos a ser adolescentes en el local, a bailar como si
										hubiera orquesta, a correr delante del toro de fuego y a
										brindar como si el lunes no existiera. Porque estas fiestas
										son nuestras, y eso las hace todavía más especiales.
									</p>
									<p>
										Y por supuesto... ¡Que viva San Panti! Y que dure muchos
										años más.&quot;
									</p>
								</blockquote>

								<div className="border-primary border-l-4 pl-6">
									<p className="text-foreground text-lg font-semibold">
										María Castañeda Carrera
									</p>
									<p className="text-muted-foreground">Alcaldesa de Pontejos</p>
									<div className="mt-4">
										<img
											src="/img/firma.webp"
											alt="Firma de la Alcaldesa"
											className="h-12"
										/>
									</div>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</section>
	)
}
