import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useEffect, useRef, useState } from "react"
import data from '../../data/photo.json'
import Lenis from "lenis"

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
            <section className="h-dvh w-full flex items-center justify-center relative">
                <div className="h-dvh w-full fixed top-0 left-0">
                    <div className='h-full w-px bg-neutral-400/25 absolute left-5 top-0'>

                    </div>
                    <div className='h-full w-px bg-neutral-400/25 absolute right-5 top-0'>

                    </div>
                    <div className='h-full w-px bg-neutral-400/25 absolute left-[25%] top-0'>

                    </div>
                    <div className='h-full w-px bg-neutral-400/25 absolute left-[35%] top-0'>

                    </div>
                    <div className='h-full w-px bg-neutral-400/25 absolute right-[25%] top-0'>

                    </div>
                    <div className='h-full w-px bg-neutral-400/25 absolute right-[35%] top-0'>

                    </div>
                    <div className='h-px w-full bg-neutral-400/25 absolute left-0 top-15'>

                    </div>
                    <div className='h-px w-full bg-neutral-400/25 absolute left-0 bottom-17.5'>

                    </div>
                </div>
                <div className='flex flex-col gap-10 p-5 lg:pt-0 items-center text-neutral-950'>
                    <div className='flex flex-col gap-5 items-center'>
                        <h2 className='flex flex-col text-4xl md:text-5xl lg:text-7xl font-extrabold uppercase text-center font-[inter] items-center leading-[115%]'>
                            <span className="hero-title flex flex-nowrap">
                                Scroll to 
                            </span>
                            <span className="hero-title flex flex-nowrap">
                                see the motion        
                            </span>            
                        </h2>
                    <p className='max-w-100 tracking-tight leading-5 text text-center flex flex-col opacity-70'>
                        <span>
                            Explore fluid animations and interactive experiences.
                        </span>
                        <span>
                            Just scroll down.
                        </span>
                    </p>
                    </div>
                    {/* <div className="flex flex-col items-center gap-2.5">
                        <span className="text-xs tracking-widest">
                            SCROLL
                        </span>
                        <div className="flex flex-col gap-1 items-center">
                            <div className="h-20 w-px relative">
                                <span className="h-full w-full bg-neutral-950 inline-block">

                                </span>                            
                            </div>
                        </div>
                    </div> */}
                </div>
            </section>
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
            <section className="h-dvh w-full flex items-center justify-center text-neutral-950 relative">
                <div className='flex flex-col gap-10 pt-20 lg:pt-0 items-center'>
                    <div className='flex flex-col gap-2.5 pt-20 lg:pt-0 items-center'>
                        <p className="uppercase tracking-tight font-light text-xs">
                            You've reached the end
                        </p>
                        <h2 className='flex flex-col text-4xl md:text-5xl lg:text-7xl font-extrabold uppercase font-[inter] items-center leading-[100%]'>
                            <span className="hero-title flex flex-nowrap">
                                That's all
                            </span>
                            <span className="hero-title flex flex-nowrap">
                                For now     
                            </span>            
                        </h2>
                        <p className='max-w-100 tracking-tight leading-5 text text-center flex flex-col'>
                            <span>Thanks for scrolling through.</span>
                            <span>Let's create something in motion.</span>
                        </p>
                    </div>
                    <button 
                        type="button" 
                        onClick={() => 
                            window.scrollTo({
                                top: 0,
                                left: 0,
                                behavior: "smooth",
                            })    
                        }
                        className="uppercase z-200 w-fit text-xs font-semibold group relative overflow-hidden cursor-pointer border"
                    >
                        <span className="relative flex gap-2 items-center group-hover:-translate-y-full duration-300 px-5 py-2.5">
                            <span className="inline-block duration-300">Back to Top</span>
                            <img src="/icons/arrow-down-long-solid.png" className="h-2.5 w-2.5 -rotate-180" alt="" />
                        </span>
                        <span className="absolute top-full left-0 flex gap-2 items-center group-hover:-translate-y-full duration-300 px-5 py-2.5">
                            <span className="inline-block duration-300">Back to Top</span>
                            <img src="/icons/arrow-down-long-solid.png" className="h-2.5 w-2.5 -rotate-180" alt="" />
                        </span>
                    </button>
                </div>
                <div className="absolute bottom-5 left-5 hidden gap-5 lg:flex z-10">
                    <a href="https://www.florian-sendra.dev/" target="_blank" className="group">
                        <div className="w-8 h-8 shrink-0 bg-neutral-800 rounded-[3px] flex items-center justify-center group-hover:rotate-y-180 duration-300">
                            <img 
                                src="/icons/logo-fs.png" 
                                className="w-6.5 h-6.5 rounded-[3px] brightness-15 invert-100 grayscale-100 object-contain" 
                                alt="Logo FS"
                                aria-label="Go to my website"
                            />
                        </div>
                    </a>
                    <a href="https://github.com/Flow2510" target="_blank" className="group">
                        <img src="/icons/square-github-brands-solid.png" className="w-8 h-8 group-hover:rotate-y-180 duration-300" alt="Logo Github" aria-label="Go to my Github profil"/>
                    </a>
                    <a href="https://www.linkedin.com/in/florian-sendra-3270961a1/" className="group" target="_blank">
                        <img src="/icons/square-linkedin-brands-solid.png" className="w-8 h-8 group-hover:rotate-y-180 duration-300" alt="Logo Linkedin" aria-label="Go to my Linkedin profil"/>
                    </a>
                </div>
            </section>
        </div>
    )
}