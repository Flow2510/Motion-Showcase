import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import items from '../../data/photo.json'

gsap.registerPlugin(ScrollTrigger)

export default function CircularStack(){
    const sectionRef = useRef<HTMLElement>(null)
    const cardsRef = useRef<(HTMLDivElement | null)[]>([])

    useGSAP(() => {
        const cards = cardsRef.current.filter((c): c is HTMLDivElement => c !== null)

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "80% bottom",
            scrub: true,
        },
    })

    // distance entre le centre et un coin de l'écran, plus une marge
    const startRadius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 200

    cards.forEach((card, index) => {
        // répartition régulière sur le cercle
        const startAngle = (index / cards.length) * Math.PI * 2
        const randomRotation = gsap.utils.random(-10, 10)

        const update = (p: number) => {
            const radius = startRadius * (1 - p)
            const angle = startAngle + p * Math.PI * 2 // un tour complet en spirale

            gsap.set(card, {
                x: Math.cos(angle) * radius,
                y: Math.sin(angle) * radius,
                rotation: randomRotation * (1 - p),
                opacity: Math.min(p * 3, 1),
                zIndex: index, // l'ordre d'empilement reste stable
            })
        }

        update(0) // état initial, avant le premier scroll

        const proxy = { p: 0 }
            tl.to(proxy, {
                p: 1,
                ease: "none",
                duration: 1,
                onUpdate: () => update(proxy.p),
            }, 0)
        })
    }, { scope: sectionRef })

    return(
        <section className="w-full relative h-[500dvh]" ref={sectionRef}>
            <div className="sticky top-0 h-dvh w-full flex items-center justify-center overflow-hidden">
                {items.map((item, index) => (
                    <div 
                        ref={(el) => { cardsRef.current[index] = el }}
                        className='absolute opacity-0 h-95 w-85' 
                        key={item.id + `${index}`}
                    >
                        <img src={item.img} className='w-full h-full object-cover rounded-xl overflow-hidden' loading='lazy' alt={item.alt}/>
                    </div>
                ))}
            </div>
        </section>
    )
}