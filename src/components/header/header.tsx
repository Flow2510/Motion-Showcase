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
                className="cursor-pointer"
                onClick={() => navigateWithTransition('/')}
            >
                <img src="/icons/logo.jpg" alt="" className="w-10 h-10 object-contain"/>
            </button>
            {pathname !== "/" &&
                <button
                    type="button"
                    className="cursor-pointer overflow-hidden relative group"
                    onClick={() => navigateWithTransition('/')}
                >
                    <span className="group-hover:-translate-y-full inline-block duration-300">
                        Back to home
                    </span>
                    <span className="top-full left-0 absolute group-hover:-translate-y-full inline-block duration-300">
                        Back to home
                    </span>
                </button>
            }
      </header>
    )
}