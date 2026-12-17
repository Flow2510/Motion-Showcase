import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useRef } from "react"

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null)

    const toTopHandleClick = () => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth",
        })
    }

    useGSAP(() => {
        if (!footerRef.current) return

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: footerRef.current,
                start: "top 70%",
                once: true,
            }
        })

        tl.fromTo(".line",
            { scaleX: 0 },
            { scaleX: 1, duration: 0.5 }
        )

        tl.fromTo(".animated-item",
            { opacity: 0 },
            { opacity: 1, duration: 0.5, stagger: 0.15 },
            "<"
        )
    }, { scope: footerRef })

    return(
        <footer
          className='lg:hidden w-full p-5 bg-neutral-200 flex flex-col gap-8'
          ref={footerRef}
        >
            <div className='h-px w-full bg-neutral-950 line origin-left'>

            </div>
            <div>
                <img 
                    src="/icons/logo.jpg" 
                    className="w-12 h-12 rounded-[3px] animated-item object-contain" 
                    alt="" 
                    aria-label="Go to my website"
                />
            </div>
            <div className='w-full flex justify-between'>
                <div className="flex w-full gap-4">
                    <div className="flex-1 w-full flex flex-col gap-2">
                        <div className="flex flex-col gap-1">
                            <h2 className='font-bold animated-item'>
                                The Motion Library
                            </h2>
                            <p className="font-light animated-item">
                                A playground for motion and interaction
                            </p>
                        </div>
                        <div className="flex gap-5 py-5">
                            <a href="https://www.florian-sendra.dev/" target="_blank" className="w-8 h-8 shrink-0 bg-neutral-800 rounded-[3px] flex items-center justify-center animated-item">
                                <img 
                                    src="/icons/logo-fs.png" 
                                    className="w-6.5 h-6.5 rounded-[3px] brightness-15 invert-100 grayscale-100 object-contain" 
                                    alt="" 
                                    aria-label="Go to my website"
                                />
                            </a>
                            <a href="https://github.com/Flow2510" target="_blank" className="shrink-0 animated-item">
                                <img 
                                    src="/icons/square-github-brands-solid.png" 
                                    className="w-8 h-8" 
                                    alt="" 
                                    aria-label="Go to my Github profil"
                                />
                            </a>
                            <a href="https://www.linkedin.com/in/florian-sendra-3270961a1/" target="_blank" className="shrink-0 animated-item">
                                <img 
                                    src="/icons/square-linkedin-brands-solid.png" 
                                    className="w-8 h-8" 
                                    alt="" 
                                    aria-label="Go to my Linkedin profil"
                                />
                            </a>
                        </div>
                        <p className="font-light animated-item">2026 - All rights reserved</p>
                    </div>
                    <div className="flex items-end justify-end animated-item">
                        <button type="button" onClick={toTopHandleClick} className="flex cursor-pointer items-center justify-center h-12 w-12 border rounded-full hover:bg-neutral-950 active:bg-neutral-950 group" aria-label="Back to Top">
                            <img src="/icons/arrow-down-long-solid.png" className="h-6 w-6 rotate-180 group-hover:invert group-active:invert" alt="arrow icon" />
                        </button>
                    </div>
                </div>                
            </div>        
        </footer>
    )
}