import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

type MobileCardTypes = {
    readonly animation: {
        name: string;
        id: number;
        scrollIcon: boolean;
        drag: boolean;
        title: string;
        category: string;
        video: string;
        image: string;
        sourcePath: string;
        alt: string;
    };
    readonly navigateWithTransition: (path: string) => void
}

export default function MobileCard({ animation, navigateWithTransition} : MobileCardTypes){
    const buttonRef = useRef<HTMLButtonElement>(null)

    useGSAP(() => {
        if (!buttonRef.current) return

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: buttonRef.current,
                start: "top 80%",
                once: true,
            }
        })

        tl.fromTo(buttonRef.current, 
            { 
                opacity: 0,
                y: 50
            },
            { 
                opacity: 1,  
                y: 0,
                duration: 0.5,
            }
        )
    })

    return(
        <button
            ref={buttonRef}
            onClick={() => navigateWithTransition(`/animations/${animation.name}`)}            
            className='w-full slider-item flex flex-col items-start cursor-pointer mobile-card'
        >
            <div className='w-full aspect-1.5/1'>
                <img src={animation.image} className='w-full h-full object-cover' alt="" />
            </div>
            <div className='lg:hidden'>
                <h3 className='py-2.5 md:py-5 font-semibold'>
                    {animation.title}
                </h3>
            </div>
        </button>
    )
}