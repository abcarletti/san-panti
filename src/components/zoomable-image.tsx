'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

interface ZoomableImageProps {
	src: string
	alt: string
	children: React.ReactNode
}

export const ZoomableImage = ({ src, alt, children }: ZoomableImageProps) => {
	const [isOpen, setIsOpen] = useState(false)

	// Bloquear scroll cuando el modal está abierto
	useEffect(() => {
		if (isOpen) {
			// Guardar el valor actual de overflow
			const originalOverflow = document.body.style.overflow
			// Bloquear el scroll
			document.body.style.overflow = 'hidden'

			// Cleanup: restaurar el scroll cuando se cierre
			return () => {
				document.body.style.overflow = originalOverflow
			}
		}
	}, [isOpen])

	if (!src) return null

	const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
		if (e.target === e.currentTarget) {
			setIsOpen(false)
		}
	}

	const handleClose = () => {
		setIsOpen(false)
	}

	return (
		<>
			<div onClick={() => setIsOpen(true)} className="cursor-pointer">
				{children}
			</div>

			{isOpen && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
					onClick={handleOverlayClick}
				>
					{/* Botón de cerrar */}
					<button
						onClick={handleClose}
						className="absolute top-4 right-4 z-10 rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/30"
						aria-label="Cerrar imagen"
					>
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
						>
							<path d="m18 6-12 12M6 6l12 12" />
						</svg>
					</button>

					{/* Imagen */}
					<div
						className="flex items-center justify-center p-2 md:p-4"
						onClick={(e) => e.stopPropagation()}
					>
						<Image
							src={src}
							alt={alt}
							width={0}
							height={0}
							sizes="100vw"
							className="h-auto max-h-[calc(100vh-2rem)] w-auto max-w-[calc(100vw-2rem)] object-contain md:max-h-[calc(100vh-4rem)] md:max-w-[calc(100vw-4rem)]"
						/>
					</div>
				</div>
			)}
		</>
	)
}
