import { useRef } from 'react'
import data from '../../data/photo.json'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function Marquee() {
    const sectionRef = useRef<HTMLElement>(null)
    const marqueeCenterRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!sectionRef.current || !marqueeCenterRef.current) return

        const height = marqueeCenterRef.current.offsetHeight

        gsap.to(marqueeCenterRef.current, {
            y: -( height / 3),
            duration: 25,
            ease: 'none',
            repeat: -1
        })

        gsap.to('.marquee-lateral', {
            y:  height / 3,
            duration: 25,
            ease: 'none',
            repeat: -1
        })
    }, { scope: sectionRef })

    return(
        <section className="h-dvh w-full overflow-hidden" ref={sectionRef}>
            <div className='h-full w-full flex justify-center items-center gap-10 rotate-12'>
                <div className="w-1/2 shrink-0 flex flex-col gap-10 marquee-lateral">
                    {[...data.slice(0, 4), ...data.slice(0, 4), ...data.slice(0, 4)].map((item, index) => (
                        <div
                            key={item.id + `${index}`}
                            className='w-full aspect-10/15'
                        >
                            <img src={item.img} alt={item.alt} className='h-full w-full object-cover'/>
                        </div>
                    ))}
                </div>
                <div className="w-1/2 shrink-0 flex flex-col gap-10" ref={marqueeCenterRef}>
                    {[...data.slice(4, 8), ...data.slice(4, 8), ...data.slice(4, 8)].map((item, index) => (
                        <div
                            key={item.id + `${index}`}
                            className="w-full aspect-10/15 marquee-card"
                        >
                            <img
                                src={item.img}
                                alt={item.alt}
                                className="h-full w-full object-cover"
                            />
                        </div>
                    ))}
                </div>
                <div className="w-1/2 shrink-0 flex flex-col gap-10 marquee-lateral">
                    {[...data.slice(0, 4), ...data.slice(0, 4), ...data.slice(0, 4)].map((item, index) => (
                        <div
                            key={item.id + `${index}`}
                            className='w-full aspect-10/15'
                        >
                            <img src={item.img} alt={item.alt} className='h-full w-full object-cover'/>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}