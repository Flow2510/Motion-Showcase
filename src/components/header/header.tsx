type HeaderProps = {
    readonly navigateWithTransition: (path: string) => void
}

export default function Header({ navigateWithTransition } : HeaderProps) {
    return(
        <header className='fixed top-0 left-0 flex justify-between w-full px-5 py-2.5 items-center z-999 mix-blend-difference text-white'>
            <button
                type="button"
                className="cursor-pointer"
                onClick={() => navigateWithTransition('/')}
            >
                <img src="/icons/logo.jpg" alt="" className="w-10 h-10"/>
            </button>
            <div className="flex gap-3 text-sm">
                <button
                    className="cursor-pointer"
                    type="button"
                >
                    Menu
                </button>
            </div>
      </header>
    )
}