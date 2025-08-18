import Image from 'next/image'

import PedaneaImage from './pedanea.webp'
import CabeceraImage from './cabecera.webp'
import FirmaImage from './firma.webp'
import CartelImage from './cartel.webp'

export default function Home() {
	return (
		<>
			<header>
				<Image
					src={CabeceraImage}
					alt="Cabecera"
					className="w-full object-cover"
					priority
				/>
			</header>
			<section className="m-auto mt-6 mb-10 flex max-w-4xl flex-col gap-6 px-4 text-balance">
				<div className="flex w-full flex-col gap-2">
					<Image
						src={PedaneaImage}
						alt="Alcaldesa pedánea"
						className="max-w-40 object-cover"
						priority
					/>
					<p className="text-xs font-bold">Mensaje de la alcaldesa pedánea</p>
				</div>
				<p>
					Queridos vecinos y vecinas, Es un orgullo daros la bienvenida este año
					a nuestras primeras fiestas patronales. Estos días son el reflejo de
					lo que somos como pueblo: unión, alegría y tradición compartida.
				</p>
				<p>
					Es un honor dirigirme a todxs vosotrxs para inaugurar este San Panti
					verdadero, que este año recuperamos con la mejor de las compañías:
					nuestros mejores amiguis. Aunque las fiestas oficiales se han ido
					apagando, aquí seguimos nosotrxs, empeñados en mantener vivas las
					tradiciones.
				</p>
				<p>
					Durante este fin de semana reviviremos lo que antes duraba siete días:
					bailes, juegos, concursos, comidas largas y risas más largas todavía.
					Será un programa intenso, pero estoy segura de que el entusiasmo
					suplirá al calendario.
				</p>
				<p>
					Quiero agradecer de corazón a todas las personas que han hecho posible
					estas fiestas: a los “patrocinadores”, a la improvisada comisión de
					fiestas, a la diseñadora del cartel y de la camiseta oficial, al
					creador de la página web, a los voluntarixs que van a organizar
					forzosamente las diferentes actividades sin ellos saberlo... Sin
					vosotros, nada de esto tendría sentido.
				</p>
				<p>
					Os invito a disfrutar de las fiestas del pueblo como si volviéramos a
					ser adolescentes en el local, a bailar como si hubiera orquesta, a
					correr delante del toro de fuego y a brindar como si el lunes no
					existiera. Porque estas fiestas son nuestras, y eso las hace todavía
					más especiales.
				</p>
				<p>
					Y por supuesto…{' '}
					<span className="font-bold">¡Que viva San Panti!</span> Y que dure
					muchos años más.
				</p>
				<p className="font-bold">María Castañeíra Carrera</p>
				<Image
					src={FirmaImage}
					alt="Firma de la alcaldesa"
					className="max-w-[200px] object-contain"
					priority
				/>
			</section>
			<section className="m-auto mb-10 flex max-w-4xl flex-col items-center gap-2 px-2 text-balance">
				<p className="text-center text-5xl font-phosphate">
					CARTEL
				</p>
				<Image
					src={CartelImage}
					alt="Cartel de las fiestas"
					className="max-w-full object-contain"
					priority
				/>
			</section>
		</>
	)
}
