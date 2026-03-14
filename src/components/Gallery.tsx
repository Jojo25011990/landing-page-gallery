import GalleryItem from "./GalleryItem";
import { landingPages } from "../data/LandingPages";

const Gallery = () => {
	return (
		<div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
			{landingPages.map((landingPage) => (
				<GalleryItem key={landingPage.id} landingPage={landingPage} />
			))}
		</div>
	);
};

export default Gallery;
