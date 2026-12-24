import { useGSAP } from "@gsap/react"
import data from "../../data/photo.json"
import gsap from "gsap"
import { Observer } from "gsap/Observer"
import { useRef } from "react"

gsap.registerPlugin(useGSAP, Observer)

export default function SlidesWipe() {
    const sectionRef = useRef<HTMLElement>(null)
    const slidesRef = useRef<(HTMLDivElement | null)[]>([])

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
            tl.time(gsap.utils.wrap(0, total, proxy.time))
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
        <section className="h-dvh w-full" ref={sectionRef}>
            {data.map((item, index) => (
                <div 
                    className="absolute inset-0 w-full h-full overflow-hidden" key={`${index}-${item.id}`}
                    ref={(el) => {
                        slidesRef.current[index] = el;
                    }}
                >
                    <div className="absolute inset-0 w-full h-full overflow-hidden slide-outer">
                        <div className="absolute inset-0 w-full h-full will-change-transform slide-inner">
                            <img src={item.img} alt={item.alt} className="absolute inset-0 w-full h-full object-cover scale-125 blur-[60px] brightness-[0.85]"/>

                            <div className="absolute inset-0 flex items-center justify-center z-10">
                                <div 
                                    className="overflow-hidden"
                                    style={{ width: "clamp(280px, 30vw, 640px)", aspectRatio: "4/3" }}
                                >
                                    <img src={item.img} alt={item.alt} className="w-full h-full object-cover"/>
                                </div>
                            </div>

                            <div className="absolute inset-0 z-20 flex items-center justify-between pointer-events-none p-5">
                                <span 
                                    style={{
                                        fontSize: "clamp(14px,1.15vw, 22px)"
                                    }}
                                >
                                    0{index + 1}
                                </span>
                                <h2
                                    style={{
                                        fontSize: "clamp(48px,5.8vw, 120px)"
                                    }}
                                    className="font-bold"
                                >
                                    {item.nom}
                                </h2>
                            </div>
                        </div>
                    </div>  
                </div>
            ))}
        </section>
    )
}