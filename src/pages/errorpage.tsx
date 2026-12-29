type ErrorPageType = {
    readonly navigateWithTransition: (path: string) => void;
}

export default function ErrorPage({ navigateWithTransition } : ErrorPageType){
    return(
        <main className="h-dvh w-full flex items-center justify-center">
            <div className="h-dvh w-full fixed top-0 left-0">
                <div className='h-full w-px bg-neutral-400/25 absolute left-5 top-0'>

                </div>
                <div className='h-full w-px bg-neutral-400/25 absolute right-5 top-0'>

                </div>
                <div className='h-full w-px bg-neutral-400/25 absolute left-[25%] top-0'>

                </div>
                <div className='h-full w-px bg-neutral-400/25 absolute left-[35%] top-0'>

                </div>
                <div className='h-full w-px bg-neutral-400/25 absolute right-[25%] top-0'>

                </div>
                <div className='h-full w-px bg-neutral-400/25 absolute right-[35%] top-0'>

                </div>
                <div className='h-px w-full bg-neutral-400/25 absolute left-0 top-15'>

                </div>
                <div className='h-px w-full bg-neutral-400/25 absolute left-0 bottom-17.5'>

                </div>
            </div>
            <div className='flex flex-col gap-2.5 pt-20 lg:pt-0 items-center'>
                    <p className="uppercase tracking-tight font-light">
                        Page not found!
                    </p>
                    <h2 className='flex flex-col text-4xl md:text-6xl lg:text-8xl xl:text-9xl font-extrabold uppercase font-[inter] items-center leading-[90%]'>
                        <span className="hero-title flex flex-nowrap">
                            404
                        </span>
                        <span className="hero-title flex flex-nowrap text-2xl">
                            Lost in motion?          
                        </span>            
                    </h2>
                    <p className='max-w-100 tracking-tight leading-5 text text-center'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium natus, iste ipsum ex illo voluptates quo inventore magnam dolorum perferendis, molestiae veniam.
                    </p>
                    <button 
                        type="button" 
                        onClick={() => navigateWithTransition("/")} 
                        className="bg-neutral-200 uppercase z-200 w-fit text-xs font-semibold group relative overflow-hidden cursor-pointer border"
                    >
                        <span className="relative flex gap-2 items-center group-hover:-translate-y-full duration-300 px-5 py-2.5">
                            <span className="inline-block duration-300">Back to Home</span>
                            <img src="/icons/arrow-down-long-solid.png" className="h-2.5 w-2.5 -rotate-135" alt="" />
                        </span>
                        <span className="absolute top-full left-0 flex gap-2 items-center group-hover:-translate-y-full duration-300 px-5 py-2.5">
                            <span className="inline-block duration-300">Back to Home</span>
                            <img src="/icons/arrow-down-long-solid.png" className="h-2.5 w-2.5 -rotate-135" alt="" />
                        </span>
                    </button>
                </div>
            <div className="absolute bottom-5 left-5 flex gap-5 z-10">
                    <a href="https://www.florian-sendra.dev/" target="_blank" className="group">
                        <div className="w-8 h-8 shrink-0 bg-neutral-800 rounded-[3px] flex items-center justify-center group-hover:rotate-y-180 duration-300">
                            <img 
                                src="/icons/logo-fs.png" 
                                className="w-6.5 h-6.5 rounded-[3px] brightness-15 invert-100 grayscale-100 object-contain" 
                                alt="Logo FS"
                                aria-label="Go to my website"
                            />
                        </div>
                    </a>
                    <a href="https://github.com/Flow2510" target="_blank" className="group">
                        <img src="/icons/square-github-brands-solid.png" className="w-8 h-8 group-hover:rotate-y-180 duration-300" alt="Logo Github" aria-label="Go to my Github profil"/>
                    </a>
                    <a href="https://www.linkedin.com/in/florian-sendra-3270961a1/" className="group" target="_blank">
                        <img src="/icons/square-linkedin-brands-solid.png" className="w-8 h-8 group-hover:rotate-y-180 duration-300" alt="Logo Linkedin" aria-label="Go to my Linkedin profil"/>
                    </a>
                </div>
        </main>
    )
}