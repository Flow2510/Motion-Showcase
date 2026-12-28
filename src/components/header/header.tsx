type HeaderProps = {
    readonly navigateWithTransition: (path: string) => void
    readonly pathname: string;
}

export default function Header({ navigateWithTransition, pathname } : HeaderProps) {
    return(
        <header className='fixed top-0 left-0 flex justify-between w-full px-5 py-2.5 items-center z-999 mix-blend-difference text-white'>
            <button
                type="button"
                aria-label="Retour a l'accueil"
                className="cursor-pointer flex gap-1 items-center"
                onClick={() => navigateWithTransition('/')}
            >
                <div>
                    <img src="/icons/logo.jpg" alt="" className="w-8 h-8 md:h-10 md:w-10 object-contain"/>
                </div>
                <div className="flex flex-col">
                    <h1 className="flex items-center gap-1.5 uppercase text-[10px] md:text-xs">
                        <span>
                            Playground
                        </span>
                        <span className="h-1.25 w-1.25 inline-block rounded-full bg-neutral-50"></span>
                        <span className="">Portfolio</span>
                    </h1>
                    <span className="uppercase text-[10px] font-extralight md:text-xs">web animation & interactive design</span>
                </div>
            </button>
            {pathname !== "/" && pathname !== "/gallery" &&
                <div className="gap-5 hidden lg:flex">
                    <button
                        type="button"
                        className="cursor-pointer overflow-hidden relative group text-sm"
                        onClick={() => navigateWithTransition('/')}
                    >
                        <span className="group-hover:-translate-y-full inline-block duration-300">
                            Home
                        </span>
                        <span className="top-full left-0 absolute group-hover:-translate-y-full inline-block duration-300">
                            Home
                        </span>
                    </button>
                    <button
                        type="button"
                        className="cursor-pointer overflow-hidden relative group text-sm"
                        onClick={() => navigateWithTransition('/gallery')}
                    >
                        <span className="group-hover:-translate-y-full inline-block duration-300">
                            Gallery
                        </span>
                        <span className="top-full left-0 absolute group-hover:-translate-y-full inline-block duration-300">
                            Gallery
                        </span>
                    </button>
                </div>
            }
            {pathname === "/gallery" &&
                <button
                    type="button"
                    className="cursor-pointer overflow-hidden relative group hidden lg:flex"
                    onClick={() => navigateWithTransition('/')}
                >
                    <span className="group-hover:-translate-y-full inline-block duration-300">
                        Back to Home
                    </span>
                    <span className="top-full left-0 absolute group-hover:-translate-y-full inline-block duration-300">
                        Back to Home
                    </span>
                </button>
            }
      </header>
    )
}