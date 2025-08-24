import { Hero } from '../components/hero'
import { Location } from '../components/location'
import { Message } from '../components/message'
import { Poster } from '../components/poster'
import { Shirt } from '../components/shirt'

export default function Home() {
	return (
		<div className="bg-background min-h-dvh">
			<Hero />
			<Message />
			<Poster />
			<Shirt />
			<Location />
		</div>
	)
}
