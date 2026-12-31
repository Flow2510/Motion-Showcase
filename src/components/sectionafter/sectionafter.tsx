export default function SectionAfter(){
    return(
        <section className="h-dvh w-full flex items-center justify-center text-neutral-950 relative">
            <div className='flex flex-col gap-10 lg:pt-0 items-center'>
                <div className='flex flex-col gap-2.5 lg:pt-0 items-center'>
                    <p className="uppercase tracking-tight font-light text-xs">
                        You've reached the end
                    </p>
                    <h2 className='flex flex-col text-4xl md:text-5xl lg:text-7xl font-extrabold uppercase font-[inter] items-center leading-[100%]'>
                        <span className="hero-title flex flex-nowrap">
                            That's all
                        </span>
                        <span className="hero-title flex flex-nowrap">
                            For now     
                        </span>            
                    </h2>
                    <p className='max-w-100 tracking-tight leading-5 text text-center flex flex-col'>
                        <span>Thanks for scrolling through.</span>
                        <span>Let's create something in motion.</span>
                    </p>
                </div>
                <button 
                    type="button" 
                    onClick={() => 
                        window.scrollTo({
                            top: 0,
                            left: 0,
                            behavior: "smooth",
                        })    
                    }
                    className="uppercase z-200 w-fit text-xs font-semibold group relative overflow-hidden cursor-pointer border"
                >
                    <span className="relative flex gap-2 items-center group-hover:-translate-y-full duration-300 px-5 py-2.5">
                        <span className="inline-block duration-300">Back to Top</span>
                        <img src="/icons/arrow-down-long-solid.png" className="h-2.5 w-2.5 -rotate-180" alt="" />
                    </span>
                    <span className="absolute top-full left-0 flex gap-2 items-center group-hover:-translate-y-full duration-300 px-5 py-2.5">
                        <span className="inline-block duration-300">Back to Top</span>
                        <img src="/icons/arrow-down-long-solid.png" className="h-2.5 w-2.5 -rotate-180" alt="" />
                    </span>
                </button>
            </div>
            <div className="absolute bottom-5 left-5 gap-5 flex z-10">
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
        </section>
    )
}