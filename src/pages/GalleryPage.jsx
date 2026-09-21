import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import Gallery from "../components/Gallery";


export default function GalleryPage() {
    return (
        <>
            <Seo
                title="Photo Gallery"
                description="Browse photos of LimoCab's fleet, drivers, airport pickups, outstation trips and round-trip journeys across Delhi NCR."
                keywords="cab gallery, LimoCab photos, fleet images, driver photos Delhi NCR"
                path="/gallery"
            />

            <PageHeader
                eyebrow="Customers love us!"
                title="Our Gallery"
                description="A look at our fleet, drivers and journeys across Delhi NCR."
            />

            <Gallery />
        </>
    );
}