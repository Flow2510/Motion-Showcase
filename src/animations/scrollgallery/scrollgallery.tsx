import { useEffect, useRef } from "react"
import data from '../../data/photo.json'
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"

gsap.registerPlugin(ScrollTrigger)

function lightenColor(hex : string, amount = 0.5) {
  const num = Number.parseInt(hex.replace('#', ''), 16);

  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;

  const newR = Math.round(r + (255 - r) * amount);
  const newG = Math.round(g + (255 - g) * amount);
  const newB = Math.round(b + (255 - b) * amount);

  return `#${[newR, newG, newB]
    .map(v => v.toString(16).padStart(2, '0'))
    .join('')}`;
}

export default function ScrollGallery(){
    const sectionRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const lenis = new Lenis()
        lenis.on("scroll", ScrollTrigger.update)
        const raf = (time: number) => lenis.raf(time * 1000)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        return () => {
            gsap.ticker.remove(raf)
            lenis.destroy()
        }
    }, [])

    useGSAP(() => {
        if (!sectionRef.current) return

        let currentIndex = -1

        const cards = gsap.utils.toArray<HTMLDivElement>('.gallery-card')

        cards.forEach((card, index) => {
            gsap.set(card, {
                scale: index === 0 ? 1 : 0,
                transformOrigin: "center center"
            })
        })

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: `+=${data.length * 1500}`,
                pin: true,
                scrub: 1,
                onUpdate: (self) => {
                    const index = Math.min(
                        Math.floor(self.progress * data.length),
                        data.length - 1
                    )

                    if (index === currentIndex) return

                    currentIndex = index

                    gsap.to(sectionRef.current, {
                        "--blob-color": data[index].color,
                        "--bg-color": lightenColor(data[index].color, 0.9),
                        duration: 0.8,
                        ease: "power2.inOut",
                        overwrite: "auto"
                    })
                }
            }
        })

        cards.forEach((card, index) => {
            const start = index * 1.5

            tl.to(card, {
                scale: 2.5,
                x: index % 2 === 0? -150: 150,
                duration: 2,
                ease: "none",
            }, start)

            // Maintient l'opacité pendant 0.5
            tl.to(card, {
                opacity: 1,
                duration: 0.5
            }, start + 1)

            // Puis disparaît
            tl.to(card, {
                opacity: 0,
                duration: 0.5,
                ease: "none"
            }, start + 1.2)
        })

    }, { scope: sectionRef })

    return(
        <section 
            className="h-dvh w-full" 
            ref={sectionRef}
            style={{
                "--blob-color": "#7770a8",
                "--bg-color": "#11182775",
                background: `
                    radial-gradient(ellipse at 50% 50%,
                        color-mix(in srgb, var(--blob-color), transparent 80%) 0%,
                        color-mix(in srgb, var(--blob-color), transparent 80%) 25%,
                        transparent 70%
                    ),
                    radial-gradient(ellipse at 20% 60%,
                        color-mix(in srgb, var(--blob-color), transparent 75%) 0%,
                        transparent 60%
                    ),
                    radial-gradient(ellipse at 80% 40%,
                        color-mix(in srgb, var(--blob-color), transparent 81%) 0%,
                        transparent 60%
                    ),
                    var(--bg-color)
                `
            } as React.CSSProperties}
        >
            <div className="h-full w-full relative overflow-hidden">
                {data.map((item, index) => (
                    <div 
                        className="h-75 w-50 absolute top-1/2 left-1/2 -translate-1/2 gallery-card" 
                        key={item.id} 
                        style={{ 
                            zIndex: data.length - index 
                        }}
                    >
                        <img src={item.img} className="h-full w-full object-cover" alt="" />
                    </div>
                ))}
            </div>
        </section>
    )
}