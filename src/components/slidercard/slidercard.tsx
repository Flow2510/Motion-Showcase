type CardProps = {
    readonly name: string;
    readonly image: string;
    readonly navigateWithTransition: (path: string) => void
}

export default function SliderCard({ name, image, navigateWithTransition } : CardProps){
    return(
        <button
            onClick={() => navigateWithTransition(`/animations/${name}`)}
            className={'h-full w-full active:cursor-grabbing cursor-pointer'} >
            <div className={'h-full w-full'}>
                <img src={image} alt="" className={'h-full w-full object-cover'} />
            </div>
        </button>
    )
}