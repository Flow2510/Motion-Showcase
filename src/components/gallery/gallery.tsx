import { useGSAP } from '@gsap/react'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { animations } from '../../animations'

type GalleryProps = {
    readonly navigateWithTransition: (path: string) => void
}

export default function Gallery({ navigateWithTransition } : GalleryProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const itemslist = animations
    const wheelRef = useRef<HTMLDivElement>(null)
    const modalRef = useRef<HTMLDivElement>(null)
    const cardsRef = useRef<(HTMLButtonElement | null)[]>([])
    const [activeCard, setActiveCard] = useState<number | null>(null)
    const [screenWidth, setScreenWidth] = useState(window.innerWidth)

    useEffect(() => {
        const handleResize = () => {
            setScreenWidth(window.innerWidth)
        }

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize)
    }, [])

    const radius = activeCard === null ? Math.min(window.innerWidth * 0.3, window.innerHeight * 0.3, 250) : Math.min(window.innerWidth * 0.3, window.innerHeight * 0.3, 250) * 2

    useGSAP(() => {
        if (!containerRef.current) return
        const total = itemslist.length
        const angleStep = (Math.PI * 2) / total

        const cards = cardsRef.current?.filter(
            (card): card is HTMLButtonElement => card !== null
        ) ?? []

        cards.forEach((card, index) => {
            const angle = index * angleStep
            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius

            gsap.to(card, {
                x,
                y,
                duration: 0.8,
                ease: "power3.out"
            })
        })

        Draggable.create(wheelRef.current, {
            type: "rotation",
            inertia: true,

            onDrag: function () {
                gsap.set(cards, {
                    rotation: -this.rotation
                })
            },

            onThrowUpdate: function () {
                gsap.set(cards, {
                    rotation: -this.rotation
                })
            }
        })

    }, {
        scope: containerRef,
        dependencies: [activeCard, screenWidth]
    })

    return(
        <div className="h-dvh w-full flex items-center justify-center relative" ref={containerRef}>
            <div className="w-full h-full flex items-center justify-center relative" ref={wheelRef}>
                {itemslist.map((item, index) => (
                    <button
                        onClick={() => navigateWithTransition(`/animations/${item.name}`)}
                        key={`${item.id}` + `${index}`}
                        ref={(el) => {
                            cardsRef.current[index] = el;
                        }}
                        className='absolute w-12 h-12 md:h-25 md:w-25 gallery-card cursor-pointer active:cursor-grabbing flex items-center justify-center z-1'
                    >
                        <div className='h-full w-full inner-card'>
                            <img src={item.image} className='h-full w-full object-cover' alt="" />
                        </div>
                    </button>
                ))}
            </div>            
        </div>
    )
}