import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react"

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function SectionSlide(){
    const sectionRef = useRef<HTMLDivElement>(null)
    const [isDesktop, ] = useState(window.innerWidth > 1024)

    // circle size
    const size = isDesktop ? 200 : 100
    const center = size / 2
    const radius = isDesktop ? 85 : 40
    const circumference = 2 * Math.PI * radius
    const stroke = isDesktop ? 10 : 6

    const step1pourcentage = 65    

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

        gsap.set('.slide-container', {
            scale: 0.5
        })

        gsap.set([".circle-container", ".step-3-box"], {
            rotateZ: -90
        })

        gsap.set([".step-2-line",".step-3-line"], {
            scaleY: 0
        })

        gsap.set(".step-2-box", {
            scaleY: 0,
            scaleX: 0
        })

        const splitStep1 = new SplitText(".step-1-paragraph", {
            type: "lines",
            mask: "lines",
        })
        
        const splitStep2 = new SplitText(".step-2-paragraph", {
            type: "lines",
            mask: "lines"
        })

        const splitStep3 = new SplitText(".step-3-paragraph", {
            type: "lines",
            mask: "lines"
        })

        gsap.set([splitStep1.lines, splitStep2.lines, splitStep3.lines, '.step-3-title', ".container-step-1-title", ".container-step-1-word"], {
            yPercent: 100,
        })

        const tl = gsap.timeline({
            scrollTrigger:{
                trigger: sectionRef.current,
                start: "top top",
                end: "+=10000",
                pin: true,
                scrub: true
            }
        })

        tl.to(".slide-container", {
            scale: 1
        })

        tl.to(".container-step-1-title", {
            yPercent: 0,
        })

        tl.to(splitStep1.lines, {
            yPercent: 0,
            stagger: 0.1
        }, "<30%")

        tl.to(".circle-container", {
            rotateZ: 0,
            duration: 0.6
        }, "<")

        tl.to(".circle", {
            strokeDashoffset: 0,
            duration: 0.5,
            ease: "power2.out"
        }, "<")

        tl.to(".progress-circle", {
            strokeDashoffset: circumference * ((100 - step1pourcentage) / 100),
            duration: 0.5,
            ease: "power2.out"
        }, "<5%")

        tl.to(".step-1-dot", {
            scale: 1
        }, "<")

        tl.to(".container-step-1", {
            yPercent: -100,
        })
        tl.to(".container-step-1 .inner", {
            yPercent: 100,
        }, "<")

        tl.to([".step-2-line", ".step-2-box"], {
            scaleY: 1
        })

        tl.to(".step-2-box", {
            scaleX: 1,
            stagger: 0.1
        }, "<50%")

        tl.to(splitStep2.lines, {
            yPercent: 0,
            stagger: 0.1
        }, "<")

        tl.to(".step-2-number", {
            opacity: 1,
            stagger: 0.1
        }, "<50%")

        tl.to(".step-2-text", {
            yPercent: -100,
            stagger: 0.1
        }, "<")

        tl.to(".container-step-2", {
            yPercent: -100,
        })
        tl.to(".container-step-2 .inner", {
            yPercent: 100,
        }, "<")

        tl.to(".step-3-info", {
            opacity: 1,
            scale: 1
        })

        tl.to(".step-3-box", {
            rotateZ: 0,
            duration: 2.5
        })
        tl.to(".step-3-line", {
            scaleY: 1,
            stagger: 0.1
        }, "<")
        tl.to(".step-3-dot", {
            scale: 1,
            stagger: 0.1
        }, "-=0.9")

        tl.to(".step-3-title", {
            yPercent: 0
        }, "<")

        tl.to(splitStep3.lines, {
            yPercent: 0,
            stagger: 0.1
        }, "<70%")
        
        tl.to(".slide-container", {
            scale: 0,
            duration: 2
        })
        tl.to(".text-container", {
            scale: 1,
            duration: 2
        }, "<")

        tl.to(".title", {
            yPercent: -100
        }, "-=1.6")
    }, { scope: sectionRef })

    return(
        <section className="h-dvh w-full relative overflow-hidden" ref={sectionRef}>
            <div className="slide-container h-full w-full overflow-hidden">

                {/* step 3 */}
                <div className="container-step-3 overflow-hidden absolute top-0 left-0 w-full h-full">
                    <div className="outter w-full h-full relative">
                        <div className="inner h-full w-full">
                            <img src="/images/forest2.webp" className="w-full h-full object-cover" alt="" />
                        </div>
                        <div className="absolute top-0 left-0 h-full w-full flex items-center justify-center">
                            <div className="step-3-box h-50 relative">
                                {Array.from({ length: 10 }, (_, index) => (
                                    <div
                                        key={index}
                                        className="w-px h-25 absolute origin-bottom step-3-line"
                                        style={{
                                            backgroundColor: index > 6 ? "#737373" : "#bbf451",
                                            transform: `rotate(${index * (360 / 10)}deg)`,
                                        }}
                                    >
                                        <div className="relative h-full w-full">
                                            <div className="absolute top-0 left-1/2 h-5 w-5 rounded-full -translate-1/2 step-3-dot scale-0"
                                                style={{
                                                    backgroundColor: index > 6 ? "#737373" : "#bbf451"
                                                }}
                                            >

                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="absolute top-1/2 left-1/2 -translate-1/2">
                                <span className="p-2 bg-lime-300 rounded-full text-neutral-950 opacity-0 step-3-info">7/10</span>
                            </div>
                        </div>
                        <div className="absolute bottom-0 left-0 p-5 w-full flex flex-col gap-2.5 items-center text-center">
                            <h3 className="text-lime-300 text-3xl font-[bricolage_grotesque] flex flex-col items-center overflow-hidden w-full">
                                <span className="step-3-title inline-block">
                                    About 7 in 10
                                </span>
                            </h3>
                            <p className="flex flex-col text-xl lg:text-2xl font-serif text-center max-w-100 gap-1">
                                <span className="justify-center flex gap-1.5 flex-wrap leading-[125%] step-3-paragraph">
                                    Voluptas culpa porro dolorum magni rem quos ullam iure laboriosam, eaque veritatis sequi consequuntur ?
                                </span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* step 2 */}
                <div className="container-step-2 overflow-hidden absolute top-0 left-0 w-full h-full">
                    <div className="outter w-full h-full relative">
                        <div className="inner h-full w-full">
                            <img src="/images/road-forest.webp" className="w-full h-full object-cover" alt="" />
                        </div>
                        
                        <div className="absolute top-1/2 left-1/2 -translate-1/2 w-full flex gap-5 px-10 max-w-200">
                            <div className="w-px h-35 bg-neutral-50/50 absolute left-1/2 -translate-x-1/2 step-2-line origin-top">

                            </div>
                            <div className="w-full flex-1 flex items-end flex-col gap-5">
                                <div className="h-15 w-2/3 border border-dashed step-2-box origin-right relative">
                                    <div className="absolute rounded-full bg-lime-300 top-1/2 -translate-1/2 text-xs text-neutral-950 py-1 px-2">
                                        <span className="step-2-number opacity-0">
                                            40%
                                        </span>
                                    </div>
                                    <p className="absolute top-1/2 right-1 -translate-y-1/2 text-xs md:text-sm lg:text-lg overflow-hidden">
                                        <span className="step-2-text translate-y-full inline-block">
                                            Lorem
                                        </span>
                                    </p>
                                </div>
                                <div className="h-15 w-6/7 border border-dashed step-2-box origin-right relative">
                                    <div className="absolute rounded-full bg-lime-300 top-1/2 -translate-1/2 text-xs text-neutral-950 py-1 px-2">
                                        <span className="step-2-number opacity-0">
                                            60%
                                        </span>
                                    </div>
                                    <p className="absolute top-1/2 right-1 -translate-y-1/2 text-xs md:text-sm lg:text-lg overflow-hidden">
                                        <span className="step-2-text translate-y-full inline-block">
                                            Ipsum
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className="w-full flex-1 flex flex-col gap-5">
                                <div className="h-15 w-2/3 border step-2-box origin-left relative">
                                    <div className="absolute rounded-full bg-lime-300 top-1/2 -translate-y-1/2 translate-x-1/2 right-0 text-xs text-neutral-950 py-1 px-2">
                                        <span className="step-2-number opacity-0">
                                            70%
                                        </span>
                                    </div>
                                    <p className="absolute top-1/2 left-1 -translate-y-1/2 text-xs md:text-sm lg:text-lg overflow-hidden">
                                        <span className="step-2-text translate-y-full inline-block">
                                            Dolor
                                        </span>
                                    </p>
                                </div>
                                <div className="h-15 w-full border step-2-box origin-left relative">
                                    <div className="absolute rounded-full bg-lime-300 top-1/2 -translate-y-1/2 translate-x-1/2 right-0 text-xs text-neutral-950 py-1 px-2">
                                        <span className="step-2-number opacity-0">
                                            90%
                                        </span>
                                    </div>
                                    <p className="absolute top-1/2 left-1 -translate-y-1/2 text-xs md:text-sm lg:text-lg overflow-hidden">
                                        <span className="step-2-text translate-y-full inline-block">
                                            Elit
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute bottom-5 left-0 p-5 flex flex-col gap-5 lg:p-10 items-center w-full">
                            <p className="flex flex-col text-xl lg:text-2xl font-serif text-center max-w-100 gap-1">
                                <span className="justify-center flex gap-1.5 flex-wrap leading-[125%] step-2-paragraph">
                                    Consequatur tenetur nam deleniti explicabo, ab quas sunt corporis.
                                </span>
                                <span className="justify-center flex gap-1.5 flex-wrap leading-[125%] step-2-paragraph">
                                    Alias dolorum delectus nesciunt error enim aperiam ad tenetur.
                                </span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* step 1 */}
                <div className="container-step-1 overflow-hidden absolute top-0 left-0 w-full h-full">
                    <div className="outter w-full h-full relative">
                        <div className="inner h-full w-full">
                            <img src="/images/forest.webp" className="w-full h-full object-cover" alt="" />
                        </div>
                        <div className="absolute w-full h-full top-0 left-0 flex items-center justify-center">
                            <div className="absolute p-2 rounded-full w-10 h-10 flex items-center justify-center bg-lime-300 top-1/2 left-1/2 -translate-1/2 step-1-dot scale-0">
                                <span className="text-neutral-950 text-xs">
                                    {step1pourcentage}%
                                </span>
                            </div>
                            <div className="circle-container relative">
                                <svg
                                    role="progress"
                                    aria-label="Progression"
                                    aria-valuenow={75}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    viewBox={`0 0 ${size} ${size}`}
                                    className="w-40 h-40 -rotate-90"
                                >
                                    {/* Cercle sombre */}
                                    <circle
                                        className="circle"
                                        cx={center}
                                        cy={center}
                                        r={radius}
                                        fill="none"
                                        stroke="#fafafa25"
                                        strokeWidth={stroke}
                                        strokeDasharray={circumference}
                                        strokeDashoffset={circumference}
                                    />

                                    {/* Cercle clair */}
                                    <circle
                                        className="progress-circle"
                                        cx={center}
                                        cy={center}
                                        r={radius}
                                        fill="none"
                                        stroke="#bbf451"
                                        strokeWidth={stroke}
                                        strokeDasharray={circumference}
                                        strokeDashoffset={circumference}
                                    />
                                </svg>
                            </div>
                        </div>                        
                        <div className="absolute bottom-5 left-0 p-5 flex flex-col gap-1.5 lg:p-10 items-center w-full">
                            <h3 className="text-[32px] overflow-hidden font-semibold">
                                <span className="inline-block container-step-1-title text-lime-300">
                                    {`${step1pourcentage}%`} <i>of</i> Lorem
                                </span>
                            </h3>
                            <p className="flex flex-col text-xl lg:text-2xl font-serif">
                                <span className="overflow-hidden justify-center flex gap-1.5 flex-wrap leading-[125%] step-1-paragraph text-center">
                                    Sit amet consectetur adipisicing elit.
                                </span>
                                <span className="overflow-hidden flex justify-center gap-x-1.5 flex-wrap leading-[125%] step-1-paragraph text-center">
                                    Similique quia reiciendis dignissimos rem eligendi.
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="text-container scale-0 h-full w-full absolute top-0 left-0 bg-neutral-50 origin-center overflow-hidden">

            </div>
            <div className="absolute top-0 w-full h-full left-0 flex items-center justify-center text-neutral-950">
                <h2 className="overflow-hidden text-2xl">
                    <span className="title translate-y-full inline-block">
                        Lorem ipsum
                    </span>
                </h2>
            </div>
        </section>
    )
}