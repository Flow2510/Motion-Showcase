import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import CylinderText from "./cylindertext";
import CircleText from "./circletext";
import TubeText from "./tubetext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Cylinder() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [demo, setDemo] = useState('Cylinder Text')
    const lenisRef = useRef<Lenis | null>(null)

    const demoList = [
        "Cylinder Text",
        "Circle Text",
        "Tube Text"
    ]

    const WORDS = [
        "design",
        "development",
        "branding",
        "marketing",
        "copywriting",
        "content",
        "illustration",
        "video",
        "photography",
        "3d graphic",
        "scroll",
        "animation"
    ]

    useEffect(() => {
        const lenis = new Lenis()
        lenisRef.current = lenis

        lenis.on("scroll", ScrollTrigger.update)
        const raf = (time: number) => lenis.raf(time * 1000)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        return () => {
            gsap.ticker.remove(raf)
            lenis.destroy()
            lenisRef.current = null
        }
    }, [])

    useEffect(() => {
        lenisRef.current?.scrollTo(0, { immediate: true, force: true })
        ScrollTrigger.refresh()
    }, [demo])

    const getStyle = () => {
        if (demo === "Cylinder Text") {
            return { background: "#4b45af", color: "#fafafa" };
        } else if (demo === "Circle Text") {
            return { background: "#000000", color: "#c21010" };
        } else if (demo === "Tube Text") {
            return { background: "#151212", color: "#fafafa" };
        }

        return {};
    };

    return (
        <div 
            ref={containerRef} 
            className="relative overflow-hidden" 
            style={getStyle()}
        >        
            <section className="h-dvh w-full flex items-center justify-center">
                    <div className="flex flex-col items-center gap-15">
                        <h2 className="flex flex-col items-center text-4xl md:text-5xl lg:text-6xl font-semibold leading-[100%]">
                            <span>
                                {demo}
                            </span>
                            <span>
                                Scroll Animation
                            </span>
                        </h2>
                        <span>
                            Scroll
                        </span>
                    </div>
                </section>
            {demo === "Cylinder Text" &&
                <CylinderText 
                    WORDS={WORDS}
                />
            }
            {demo === "Circle Text" &&
                <CircleText 
                    WORDS={WORDS}
                />
            }
            {demo === "Tube Text" &&
                <TubeText 
                    WORDS={WORDS}
                />
            }

            <div className="fixed bottom-0 left-0 w-full flex gap-10 justify-center p-5">
                {demoList.map((d, index) => (
                    <button
                        key={d}
                        onClick={() => setDemo(d)}
                        style={{
                            color: d === demo ? "inherit" : "#ffffff95",
                            cursor: d === demo ? "initial" : "pointer",
                        }}
                        className={`${d !== demo? "hover:underline" : ""}`}
                    >
                        Demo {index + 1}
                    </button>
                ))}
            </div>
        </div>
    );
}