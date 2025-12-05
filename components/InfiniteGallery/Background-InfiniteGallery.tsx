import InfiniteGallery from "./InfiniteGallery";


export default function BackgroundInfiniteGallery() {
	const sampleImages = [
		{ src: '/assets/images/illustrations/page-accueil/items-1.png', alt: 'Image 1' },
		{ src: '/assets/images/illustrations/page-accueil/items-2.png', alt: 'Image 2' },
		{ src: '/assets/images/illustrations/page-accueil/items-3.png', alt: 'Image 3' },
		{ src: '/assets/images/illustrations/page-accueil/items-4.png', alt: 'Image 4' },
		{ src: '/assets/images/illustrations/page-accueil/items-5.png', alt: 'Image 5' },
		{ src: '/assets/images/illustrations/page-landing/action_1.jpg', alt: 'Image 6' },
		{ src: '/assets/images/illustrations/page-landing/action_2.jpg', alt: 'Image 7' },
		{ src: '/assets/images/illustrations/page-landing/action_3.jpg', alt: 'Image 8' },
	];

	return (
		<main className="min-h-screen relative flex items-center justify-center overflow-hidden">
			<div className="absolute inset-0 flex items-center justify-center">
				<InfiniteGallery
					images={sampleImages}
					speed={3.0}
					zSpacing={3}
					visibleCount={12}
					falloff={{ near: 0.8, far: 14 }}
					className="h-screen w-full rounded-lg overflow-hidden"
				/>
			</div>
			<div className="h-screen inset-0 pointer-events-none fixed flex items-center justify-center text-center px-3 z-0">
				<h1 className="font-serif text-4xl md:text-7xl tracking-tight" style={{ color: '#0d6ebb' }}>
					<span className="italic">Devenez bénévole;</span> agissons ensemble pour l'environnement
				</h1>
			</div>

			<div className="text-center fixed bottom-10 left-0 right-0 font-mono uppercase text-[11px] font-semibold z-0 pointer-events-none" style={{ color: '#0d6ebb' }}>
				<p>Rejoignez notre équipe de bénévoles et participez à nos actions</p>
				<p className="opacity-60">
					Faites défiler pour découvrir nos activités et remplir le formulaire de recrutement
				</p>
			</div>
		</main>
	);
}
