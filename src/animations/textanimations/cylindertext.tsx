import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger)

type CylinderTextProps = {
    readonly WORDS: string[];
}

export default function CylinderText({ WORDS }: CylinderTextProps){
    const cylinderSectionRef = useRef<HTMLElement>(null);
    const list = useRef<HTMLUListElement>(null);

    useGSAP(() => {
        if (!cylinderSectionRef.current) return

        const items = gsap.utils.toArray<HTMLLIElement>("li", list.current);

        const place = () => {
            const radius = Math.min(window.innerWidth, window.innerHeight) * 0.3;
            const step = 180 / items.length;
            items.forEach((item, i) => {
                const rad = gsap.utils.clamp(0, Math.PI, (i * step * Math.PI) / 180);
                gsap.set(item, {
                    xPercent: -50,
                    yPercent: -50,
                    y: Math.sin(rad) * radius,
                    z: Math.cos(rad) * radius,
                    rotationX: -i * step,
                });
            });
        };

        place();
        
        ScrollTrigger.addEventListener("refreshInit", place); // au resize

        gsap.fromTo(
            list.current,
            { rotationX: -80 },
            {
            rotationX: 270,
            ease: "none",
            scrollTrigger: {
                trigger: cylinderSectionRef.current,
                start: "top top",
                end: "+=500%",
                pin: true,
                scrub: 2,
            },
            },
        );

        return () => ScrollTrigger.removeEventListener("refreshInit", place);
        },
        { scope: cylinderSectionRef },
    );

    return(
        <section ref={cylinderSectionRef} className="relative h-svh w-full overflow-hidden perspective-[400px] md:perspective-[70vw]">
            <ul ref={list} className="leading-[100%] absolute inset-0 transform-3d text-2xl md:text-[5vw] uppercase font-black tracking-tight text-center">
                {WORDS.map((word) => (
                    <li key={word} className="absolute left-1/2 top-1/2 w-full backface-hidden font-[bricolage_grotesque]">
                        {word}
                    </li>
                ))}
            </ul>
        </section>
    )
}