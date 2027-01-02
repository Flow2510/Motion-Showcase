import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

type CircleTextProps = {
    readonly WORDS: string[];
}

gsap.registerPlugin(ScrollTrigger)

export default function CircleText({ WORDS }: CircleTextProps) {
    const sectionRef = useRef<HTMLElement>(null)
    const wordsList = [...WORDS, ...WORDS]

    useGSAP(() => {
        const section = sectionRef.current
        if (!section) return

        const leftItems = gsap.utils.toArray<HTMLLIElement>('.item-left')
        const rightItems = gsap.utils.toArray<HTMLLIElement>('.item-right')

        const place = () => {
            const radius = section.offsetHeight * 0.5

            const ANGLE_STEP = 5 // en degrés : plus petit = plus serré

            const setCircle = (items: HTMLLIElement[], side: 1 | -1) => {
                // pour centrer l'arc verticalement
                const start = -((items.length - 1) * ANGLE_STEP) / 2

                items.forEach((item, index) => {
                    const angle = start + index * ANGLE_STEP
                    const rad = angle * Math.PI / 180

                    gsap.set(item, {
                        x: side * Math.cos(rad) * radius,
                        y: Math.sin(rad) * radius,
                        xPercent: side === 1 ? 0 : -100,
                        yPercent: -50,
                        rotation: side * angle,
                        transformOrigin: side === 1 ? "left center" : "right center",
                    })
                })
            }

            setCircle(leftItems, 1)
            setCircle(rightItems, -1)
        }

        place()

        gsap.set(".circle-left",{
            rotateZ: 45
        })

        gsap.set(".circle-right",{
            rotateZ: -45
        })

        const tl = gsap.timeline({
            scrollTrigger:{
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            }
        })

        tl.to(".circle-left",{
            rotateZ: -45
        })

        tl.to(".circle-right",{
            rotateZ: 45
        }, "<")

        window.addEventListener("resize", place)
        return () => window.removeEventListener("resize", place)
    }, { scope: sectionRef, dependencies: [WORDS], revertOnUpdate: true })

    return (
        <div>
            <section ref={sectionRef} className="relative h-dvh w-full text-xl md:text-2xl lg:text-3xl">
                <ul className="circle-left absolute top-1/2 left-[calc(15%-45dvh)] size-0 hidden md:inline-block">
                    {wordsList.map((word, index) => (
                        <li key={`${word}-${index}`} className="item-left absolute top-0 left-0 text-nowrap font-bold uppercase">
                            {word}
                        </li>
                    ))}
                </ul>
                <ul className="circle-right absolute top-1/2 left-[calc(85%+45dvh)] size-0">
                    {wordsList.map((word, index) => (
                        <li key={`${word}-${index}`} className="item-right absolute top-0 left-0 text-nowrap font-bold uppercase">
                            {word}
                        </li>
                    ))}
                </ul>
            </section>
            <section className="h-dvh w-full">

            </section>
        </div>
    )
}