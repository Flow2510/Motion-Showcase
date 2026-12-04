import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

type LoaderProps = {
    readonly isLoading: boolean;
    readonly setIsLoading: React.Dispatch<React.SetStateAction<boolean>>
}

export default function Loader({ isLoading, setIsLoading } : LoaderProps){
    const containerRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!containerRef.current || !isLoading ) return

        const frontContainers = gsap.utils.toArray('.transition-container-front')
        const backContainers = gsap.utils.toArray('.transition-container-back')

        const tl = gsap.timeline({
            onComplete: () => setIsLoading(false)
        })

        const counter = { value: 0 };        

        tl.to(counter, {
            value: 100,
            duration: 2.5,
            ease: "power4.inOut",
            scrollTrigger: {
                trigger: "#counter",
                start: "top 80%",
                once: true
            },
            onUpdate: () => {
                const element = document.querySelector(".counter");

                if (!element) return 

                element.textContent = String(Math.round(counter.value));  
            }
        });

        tl.to(".loader-progress", {
            scaleX: 1,
            duration: 2.5,
            ease: "power4.inOut",
        }, '<')

        tl.to(frontContainers, {
            opacity: 0,
            duration: 0,
            stagger: {
                each: 0.005,
                from: "random"
            }
        })

        tl.to('.progress-container', {
            opacity: 0,
            duration: 0
        }, "<")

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
            ref={containerRef}
            className="fixed inset-0 z-1000"
        >
            <div className="absolute top-0 left-0 w-full h-full grid grid-cols-10 grid-rows-10">
                {Array.from({ length: 100}).map((_, index) => (
                    <div key={index} className="w-full h-full transition-container-back bg-neutral-500">

                    </div>
                ))}
            </div>
            <div className="absolute top-0 left-0 w-full h-full grid grid-cols-10 grid-rows-10">
                {Array.from({ length: 100}).map((_, index) => (
                    <div key={index} className="w-full h-full transition-container-front bg-neutral-950">

                    </div>
                ))}
            </div>
            <div className="absolute bottom-20 left-0 w-full px-5 progress-container">
                <div
                    className="w-full h-8 relative m-auto"
                >
                    <div className="absolute w-full h-full top-0 left-0 bg-neutral-50 loader-progress scale-x-0 origin-left">

                    </div>
                    <div className="absolute left-1 top-1/2 -translate-y-1/2 text-neutral-50 mix-blend-difference">
                        <p className="font-bold">
                            Loading
                        </p>
                    </div>
                    <div className="absolute right-1 top-1/2 -translate-y-1/2 text-neutral-50 mix-blend-difference">
                        <p className="font-bold">
                            <span className="counter">0</span>
                            <span className="text-xs">%</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}