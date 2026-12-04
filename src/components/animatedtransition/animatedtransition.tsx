import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useRef } from "react"

type AnimatedTransitionProps = {
    readonly setIsTransitioning : React.Dispatch<React.SetStateAction<boolean>>;
}

export default function AnimatedTransition({ setIsTransitioning } : AnimatedTransitionProps) {
    const containerRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!containerRef.current) return

        const frontContainers = gsap.utils.toArray('.transition-container-front')
        const backContainers = gsap.utils.toArray('.transition-container-back')

        const tl = gsap.timeline({
            onComplete: () => setIsTransitioning(false)
        })

        tl.to(frontContainers, {
            opacity: 1,
            duration: 0,
            stagger: {
                each: 0.005,
                from: "random"
            }
        })

        tl.to(backContainers, {
            opacity: 1,
            duration: 0,
            stagger: {
                each: 0.005,
                from: "random"
            }
        }, 0)

        tl.to(frontContainers, {
            opacity: 0,
            duration: 0,
            stagger: {
                each: 0.005,
                from: "random"
            }
        })

        tl.to(backContainers, {
            opacity: 0,
            duration: 0,
            stagger: {
                each: 0.005,
                from: "random"
            }
        }, "<")
    }, { scope: containerRef })    

    return(
        <div
            className="fixed z-1000 top-0 left-0 w-full h-full"
            ref={containerRef}
        >
            <div className="absolute top-0 left-0 w-full h-full grid grid-cols-10 grid-rows-10">
                {Array.from({ length: 100}).map((_, index) => (
                    <div key={index} className="w-full h-full transition-container-back bg-neutral-500 opacity-0">

                    </div>
                ))}
            </div>
            <div className="absolute top-0 left-0 w-full h-full grid grid-cols-10 grid-rows-10">
                {Array.from({ length: 100}).map((_, index) => (
                    <div key={index} className="w-full h-full transition-container-front bg-neutral-950 opacity-0">

                    </div>
                ))}
            </div>
        </div>
    )
}