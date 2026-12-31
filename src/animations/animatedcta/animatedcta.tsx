import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useEffect, useRef, useState } from "react"
import data from '../../data/photo.json'
import Lenis from "lenis"
import SectionBefore from "../../components/sectionbefore/sectionbefore"
import SectionAfter from "../../components/sectionafter/sectionafter"

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function AnimatedCta(){
    const sectionRef = useRef<HTMLElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const imagesContainerRef = useRef<HTMLDivElement>(null)
    const [isDesktop, ] = useState(window.innerWidth > 1024)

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
        if (!sectionRef.current || !containerRef.current || !imagesContainerRef.current) return

        const images = gsap.utils.toArray<HTMLDivElement>(".image")

        gsap.set('.sticky-container', {
            scaleX: 0.75
        })

        gsap.set(images, {
            clipPath: "inset(50% 50% 50% 50%)"
        })

        const paragraph = SplitText.create(".paragraph", {
            type: "lines",
            mask: "lines"
        })

        gsap.set(paragraph.lines, {
            yPercent: 100
        })

        gsap.set(imagesContainerRef.current, {
            y: "100dvh",
        })

        const reveal = () => {
            images.forEach((image) => {
                const { top, height } = image.getBoundingClientRect()
                const ligne = window.innerHeight * 0.9

                const progress = gsap.utils.clamp(0, 1, (ligne - top) / height)

                image.style.clipPath = `inset(${50 * (1 - progress)}%)`
            })
        }
        
        const tl = gsap.timeline({
            onUpdate: reveal,
            scrollTrigger:{
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        })

        tl.to('.sticky-container', {
            scaleX: 1
        })

        tl.to(imagesContainerRef.current, {
            y: -imagesContainerRef.current.scrollHeight,
            duration: isDesktop? 5 : 2,
            ease: "none"
        })

        tl.to(paragraph.lines, {
            yPercent: 0,
            stagger: 0.05
        }, isDesktop ? "<25%" : "<75%")

        tl.to(paragraph.lines, {
            yPercent: -100,
            stagger: 0.05
        }, isDesktop ? "-=1" : "+=2")

        tl.to('.sticky-container', {
            scaleX: 0.5
        })
    }, { scope: sectionRef, dependencies: [isDesktop] })

    return(
        <div className="">
            <SectionBefore />
            <section className="relative w-full h-[600dvh]" ref={sectionRef}>
                <div className="sticky top-0 left-0 h-dvh w-full bg-neutral-900 overflow-hidden lg:flex sticky-container">
                    <div className="w-full h-full p-10 flex flex-col gap-5 justify-center lg:flex-1 text-center lg:text-left lg:items-center" ref={containerRef}>
                        <div className="lg:max-w-[70%]">
                            <p className="font-serif text-lg paragraph leading-[170%] lg:text-[21px]">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam velit vitae cum corrupti ex, nesciunt modi inventore vero? Animi quasi illo molestias harum repellendus magnam, nam cumque placeat. Error, quam.
                            </p>
                        </div>
                        <div className="flex flex-col gap-2.5 lg:max-w-[70%]">
                            <div className="flex flex-col items-center lg:items-start">
                                <h3 className="font-semibold uppercase overflow-hidden">
                                    <span className="paragraph inline-block">
                                        Lorem Ipsum
                                    </span>
                                </h3>
                                <p className="text-sm font-serif text-[#999999] leading-[180%] paragraph">
                                    Eligendi placeat officia animi non cupiditate? Sapiente magnam, possimus sit aperiam.
                                </p>
                            </div>
                            <div className="flex flex-col items-center lg:items-start">
                                <h3 className="font-semibold uppercase overflow-hidden">
                                    <span className="paragraph inline-block">
                                        Lorem Ipsum
                                    </span>
                                </h3>
                                <p className="text-sm font-serif text-[#999999] leading-[180%] paragraph">
                                    Molestiae perspiciatis quaerat nostrum.
                                </p>
                            </div>
                            <div className="flex flex-col items-center lg:items-start">
                                <h3 className="font-semibold uppercase overflow-hidden">
                                    <span className="paragraph inline-block">
                                        Lorem Ipsum
                                    </span>
                                </h3>
                                <p className="text-sm font-serif text-[#999999] leading-[180%] paragraph">
                                    Voluptatum tempore excepturi vitae quae reprehenderit.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="absolute top-0 left-0 flex justify-center w-full lg:flex-1 lg:flex lg:justify-center lg:relative" ref={imagesContainerRef}>
                        <div className="flex flex-col gap-10">
                            {data.slice(0, 5).map((item, index) => (
                                <div className="h-40 w-30 lg:h-60 lg:w-45 image" key={item.id}>
                                    <img src={item.img} className="h-full w-full object-cover" alt="" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            <SectionAfter />
        </div>
    )
}