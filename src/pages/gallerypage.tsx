import SlideGallery from "../components/slidegallery/slidegallery";

type GalleryPageProps = {
    readonly navigateWithTransition: (path: string) => void
}

export default function GalleryPage({ navigateWithTransition } : GalleryPageProps){
    return(
        <main className="h-dvh w-full">
            <SlideGallery 
                navigateWithTransition={navigateWithTransition}
            />
        </main>
    )
}