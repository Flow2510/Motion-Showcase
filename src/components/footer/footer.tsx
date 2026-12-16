export default function Footer() {
    const toTopHandleClick = () => {

    }

    return(
        <footer
          className='lg:hidden w-full p-5 bg-neutral-200 flex flex-col gap-10'
        >
            <div className='h-px w-full bg-neutral-950'>

            </div>
            <div className='w-full flex justify-between'>
                <div className="flex w-full">
                    <div className="flex-1 w-full flex flex-col gap-2">
                        <img 
                            src="/icons/logo.jpg" 
                            className="w-12 h-12 rounded-[3px]" 
                            alt="" 
                            aria-label="Go to my website"
                        />
                        <div className="flex flex-col gap-1">
                            <h2 className='font-bold'>
                                The Motion Library
                            </h2>
                            <p className="font-light">
                                A playground for motion and interaction
                            </p>
                        </div>
                        <div className="flex gap-5 py-5">
                            <a href="https://www.florian-sendra.dev/" target="_blank">
                                <img 
                                    src="/icons/logo.jpg" 
                                    className="w-8 h-8 rounded-[3px]" 
                                    alt="" 
                                    aria-label="Go to my website"
                                />
                            </a>
                            <a href="https://github.com/Flow2510" target="_blank">
                                <img 
                                src="/icons/square-github-brands-solid.png" 
                                className="w-8 h-8" 
                                alt="" 
                                aria-label="Go to my Github profil"
                                />
                            </a>
                            <a href="https://www.linkedin.com/in/florian-sendra-3270961a1/" target="_blank">
                                <img 
                                src="/icons/square-linkedin-brands-solid.png" 
                                className="w-8 h-8" 
                                alt="" 
                                aria-label="Go to my Linkedin profil"
                                />
                            </a>
                        </div>
                        <p className="font-light">2026 - All rights reserved</p>
                    </div>
                    <div className="flex-1 w-full flex items-end justify-end">
                        <button type="button" onClick={toTopHandleClick} className="flex items-center justify-center h-12 w-12 border rounded-full hover:bg-neutral-950 active:bg-neutral-950 group" aria-label="Back to Top">
                            <img src="/icons/arrow-down-long-solid.png" className="h-6 w-6 rotate-180 group-hover:invert group-active:invert:" alt="arrow icon" />
                        </button>
                    </div>
                </div>                
            </div>        
        </footer>
    )
}