import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { Observer } from "gsap/Observer"
import { useRef, useState } from "react"
import { animations } from "../../animations"

gsap.registerPlugin(useGSAP, Observer)

type SlideGalleryProps = {
    readonly navigateWithTransition: (path: string) => void
}

export default function SlideGallery({ navigateWithTransition } : SlideGalleryProps) {
    const sectionRef = useRef<HTMLElement>(null)
    const slidesRef = useRef<(HTMLDivElement | null)[]>([])
    const [currentIndex, setCurrentIndex] = useState(0)

    useGSAP(() => {
        const slides = slidesRef.current.filter(Boolean) as HTMLDivElement[]
        const total = slides.length
        if (total === 0) return

        const getParts = (slide: HTMLDivElement) => ({
            outer: slide.querySelector(".slide-outer"),
            inner: slide.querySelector(".slide-inner"),
        })

        // état initial
        slides.forEach((slide, i) => {
            const { outer, inner } = getParts(slide)
            gsap.set(outer, { yPercent: i === 0 ? 0 : 100 })
            gsap.set(inner, { yPercent: i === 0 ? 0 : -100 })
        })

        // timeline en pause, pilotée à la main (durée totale = total)
        const tl = gsap.timeline({ paused: true })

        for (let i = 1; i < total; i++) {
            const { outer, inner } = getParts(slides[i])
            tl.to([outer, inner], { yPercent: 0, ease: "none", duration: 1 }, i - 1)
        }

        // dernière transition : la slide 0 revient par-dessus la dernière
        const first = getParts(slides[0])
        const t = total - 1
        tl.set(slides[0], { zIndex: total + 1 }, t)
        tl.fromTo(first.outer, { yPercent: 100 }, { yPercent: 0, ease: "none", duration: 1, immediateRender: false }, t)
        tl.fromTo(first.inner, { yPercent: -100 }, { yPercent: 0, ease: "none", duration: 1, immediateRender: false }, t)

        // progression virtuelle + lissage
        const proxy = { time: 0 }
        let target = 0
        const SPEED = 0.0015 // secondes de timeline par pixel de molette/drag

        const update = () => {
            // wrap => la boucle est infinie dans les deux sens
            const time = gsap.utils.wrap(0, total, proxy.time)

            tl.time(time)

            const index = Math.floor(time) % total

            setCurrentIndex(index)
        }

        Observer.create({
            target: sectionRef.current,
            type: "wheel,touch,pointer",
            wheelSpeed: -1,
            tolerance: 5,
            preventDefault: true,
            onChange: (self) => {
                target -= self.deltaY * SPEED
                gsap.to(proxy, {
                    time: target,
                    duration: 0.6,
                    ease: "power3.out",
                    overwrite: true,
                    onUpdate: update,
                })
            },
        })
    }, { scope: sectionRef })

    return(
        <section className="h-dvh w-full relative" ref={sectionRef}>
            {animations.map((item, index) => (
                <div 
                    className="absolute inset-0 w-full h-full overflow-hidden" key={`${index}-${item.id}`}
                    ref={(el) => {
                        slidesRef.current[index] = el;
                    }}
                >
                    <div className="absolute inset-0 w-full h-full overflow-hidden slide-outer">
                        <div className="absolute inset-0 w-full h-full will-change-transform slide-inner">
                            <img src={item.image} alt={item.alt} className="absolute inset-0 w-full h-full object-cover scale-125 blur-[60px] brightness-[0.85]"/>

                            <div className="absolute inset-0 flex items-center justify-center z-10">
                                <div 
                                    className="overflow-hidden rounded-lg"
                                    style={{ width: "clamp(280px, 30vw, 640px)", aspectRatio: "4/3" }}
                                >
                                    <img src={item.image} alt={item.alt} className="w-full h-full object-cover"/>
                                </div>
                            </div>
                        </div>
                    </div>  
                </div>
            ))}
            <div className="absolute w-full bottom-0 left-0 p-5 pointer-events-none flex items-center justify-center z-100 text-sm">
                <button
                    onClick={() => navigateWithTransition(`/animations/${animations[currentIndex].name}`)}
                    aria-label="Go to the Animation page"
                    className="min-w-50 py-2 px-5 rounded-md cursor-pointer pointer-events-auto bg-neutral-950 text-neutral-200 flex gap-1 items-center justify-center"
                >
                    <span>
                        {currentIndex + 1 > 9 ? currentIndex + 1 : `0${currentIndex + 1}`}
                    </span>
                    <span>
                        -
                    </span>
                    <span>
                        {animations[currentIndex].title}
                    </span>
                    <span>
                        <img src="/icons/arrow-down-long-solid.png" className="h-3 w-3 brightness-200 invert -rotate-135" alt="" />
                    </span>
                </button>
            </div>
        </section>
    )
}