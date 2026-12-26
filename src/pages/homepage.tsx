import { animations } from "../animations";
import Gallery from "../components/gallery/gallery";
import FluidCursor from "../components/fluidcursor/fluidcursor";
import { useRef } from "react";
import VerticalLoop from "../components/verticalloop/verticalloop";
import MobileCard from "../components/mobilecard/mobilecard";

type Props = {
    readonly isDesktop: boolean;
    readonly displayMode: 'grid' | 'slider';
    readonly setDisplayMode: React.Dispatch<React.SetStateAction<"grid" | "slider">>
    readonly navigateWithTransition: (path: string) => void
}

export default function HomePage({ isDesktop, displayMode, setDisplayMode, navigateWithTransition } : Props) {
    const sectionRef= useRef<HTMLElement>(null)
    const mobileContainerRef = useRef<HTMLDivElement>(null)

    return(
        <main
            className='flex flex-col gap-25 lg:flex-row lg:w-full lg:h-dvh lg overflow-hidden relative'
        >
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
            <section className='w-full h-full p-5 flex flex-col gap-5 justify-center lg:w-[40%]' ref={sectionRef}>
                <div className='w-full flex flex-col gap-5 pt-20 lg:pt-0'>
                    <p className="uppercase font-semibold">
                        Motion & Interactive
                    </p>
                    <h2 className='flex flex-col text-4xl md:text-6xl lg:text-7xl xl:text-[85px] font-extrabold uppercase font-[inter]'>
                        <span className="hero-title flex flex-nowrap">
                            {"Creative".split('').map((letter, index) => (
                                <span key={letter + index} className="letter inline-block">
                                    {letter}
                                </span>
                            ))}
                        </span>
                        <span className="hero-title flex flex-nowrap">
                            {"Playground".split('').map((letter, index) => (
                                <span key={letter + index} className="letter inline-block">
                                    {letter}
                                </span>
                            ))}                            
                        </span>            
                    </h2>
                    <p className='max-w-100 tracking-tight leading-5 text'>
                        Explore a world of motion, where creativity meets interaction. 
                        Discover fluid animations, playful transitions and unique digital experiences 
                        designed to bring ideas to life.
                    </p>
                    <button onClick={() => navigateWithTransition("/gallery")} className="uppercase z-200 w-fit text-xs bg-neutral-200 font-semibold group relative overflow-hidden cursor-pointer border">
                        <span className="relative flex gap-2 items-center group-hover:-translate-y-full duration-300 px-5 py-2.5">
                            <span className="inline-block duration-300">Explore Showcase</span>
                            <img src="/icons/arrow-down-long-solid.png" className="h-2.5 w-2.5 -rotate-135" alt="" />
                        </span>
                        <span className="absolute top-full left-0 flex gap-2 items-center group-hover:-translate-y-full duration-300 px-5 py-2.5">
                            <span className="inline-block duration-300">Explore Showcase</span>
                            <img src="/icons/arrow-down-long-solid.png" className="h-2.5 w-2.5 -rotate-135" alt="" />
                        </span>
                    </button>
                </div>
                <div className="absolute bottom-5 left-5 hidden gap-5 lg:flex z-10">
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
            <section className='lg:flex-1 relative lg:flex lg:justify-between lg:gap-10 lg:w-[60%]'>
                {isDesktop? 
                    <div className="h-full w-full">
                        {displayMode === 'grid' ?
                            <Gallery 
                                navigateWithTransition={navigateWithTransition}
                            />
                        :
                            <VerticalLoop 
                                navigateWithTransition={navigateWithTransition}
                            />
                        }
                        <div className="absolute bottom-5 right-5 flex gap-5">
                            <button 
                                className="flex flex-col gap-0.5 h-4 w-4 cursor-pointer duration-300" 
                                type="button"
                                onClick={() => setDisplayMode("slider")} 
                                aria-label="Switch to slider view"
                                style={{
                                    opacity: displayMode === "slider"? 1 : 0.5
                                }}
                            >
                                <div className="h-full w-full bg-neutral-950">

                                </div>
                                <div className="h-full w-full bg-neutral-950">

                                </div>
                                <div className="h-full w-full bg-neutral-950">

                                </div>
                            </button>
                            <button 
                                className="h-4 w-4 relative grid-cols-3 grid grid-rows-3 gap-px cursor-pointer duration-300" 
                                type="button"
                                onClick={() => setDisplayMode("grid")} 
                                aria-label="Switch to grid view"
                                style={{
                                    opacity: displayMode === "grid"? 1 : 0.5
                                }}
                            >
                                <div className="h-full w-full bg-neutral-950 col-2 row-1">
                                
                                </div>
                                <div className="h-full w-full bg-neutral-950 col-1 row-2">

                                </div>
                                <div className="h-full w-full bg-neutral-950 col-2 row-3">

                                </div>
                                <div className="h-full w-full bg-neutral-950 col-3 row-2">

                                </div>
                            </button>
                        </div>
                    </div>
                :
                    <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-1 lg:hidden p-5 pt-0' ref={mobileContainerRef}>
                        {animations.map((animation, index) => (                        
                            <MobileCard 
                                key={animation.id + `${index}`} 
                                animation={animation}
                                navigateWithTransition={navigateWithTransition}
                            />
                        ))}
                    </div>
                }
            </section>
            {isDesktop &&
                <FluidCursor />
            }
        </main>
    )
}