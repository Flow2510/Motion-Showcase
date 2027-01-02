import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

type TubeTextProps = {
    readonly WORDS: string[];
}

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function TubeText({ WORDS }: TubeTextProps) {
    const sectionRef = useRef<HTMLElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)

    const [width, setWidth] = useState(0)

    useEffect(() => {
        const container = containerRef.current
        if (!container) return

        const observer = new ResizeObserver(() => setWidth(container.offsetWidth))
        observer.observe(container)
        return () => observer.disconnect()
    }, [])

    useGSAP(() => {
        const container = containerRef.current
        if (!container) return

        const items = gsap.utils.toArray<HTMLParagraphElement>('.tube-item')
        const width = container.offsetWidth
        const radius = width / (2 * Math.PI)
        const origin = `50% 50% ${-radius}px`

        items.forEach((item) => {
            const center = item.offsetLeft + item.offsetWidth / 2

            gsap.set(item, {
                x: width / 2 - center,
                rotationY: (center / width) * 360,
                transformOrigin: origin,
            })
        })

        gsap.to('.tilt-container', {
            rotationX: -2, 
            rotationZ: 15,  
            transformOrigin: origin, 
        })
        
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        })

        tl.to(containerRef.current, {
            rotateY: 360,
            transformOrigin: origin
        })

    }, { scope: sectionRef, dependencies: [WORDS, width], revertOnUpdate: true })

    return (
        <div>
            <section className="h-dvh w-full overflow-hidden" ref={sectionRef}>
                <div className="h-full w-full flex items-center justify-center perspective-distant">
                    <div className="shrink-0 transform-3d tilt-container">
                        <div className="relative flex w-max shrink-0 transform-3d" ref={containerRef}>
                            {WORDS.map((word, index) => (
                                <p key={`${word}-${index}`} className="tube-item text-nowrap pr-15 uppercase text-xl md:text-2xl lg:text-4xl xl:text-5xl md:pr-18 lg:pr-20 xl:pr-25">
                                    {word}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            <section className="h-dvh w-full">

            </section>
        </div>
    )
}