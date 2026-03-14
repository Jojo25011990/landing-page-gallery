type GalleryItemProps = {
	landingPage: {
		id: number;
		src: string;
		srcDemo: string;
		srcCode: string;
		title: string;
		description: string;
	};
};

const GalleryItem = ({ landingPage }: GalleryItemProps) => {
	return (
		<figure className="h-87.5 flex flex-col">
			<div className="relative aspect-4/5 overflow-hidden rounded-lg card-img">
				<img
					src={landingPage.src}
					alt={landingPage.title}
					className="w-full h-full object-cover object-top"
				/>

				<div className="card-img-overlay">
					<a
						href={landingPage.srcDemo}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`View live demo of ${landingPage.title}`}
					>
						view project
						<span></span>
					</a>
					<a
						href={landingPage.srcCode}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`View code of ${landingPage.title}`}
					>
						view code
						<span></span>
					</a>
				</div>
			</div>

			<figcaption className="mt-2 text-center text-sm text-white">
				<h3 className="text-lg font-bold">{landingPage.title}</h3>
				<p>{landingPage.description}</p>
			</figcaption>
		</figure>
	);
};

export default GalleryItem;
