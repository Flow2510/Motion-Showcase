
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useLayoutEffect, useRef, useState } from "react";
import data from "../../data/photo.json";

gsap.registerPlugin(Flip);

export default function Bento() {
    const sectionRef = useRef<HTMLElement>(null);
    const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null);

    const [gridDisplay, setGridDisplay] = useState("vertical");

    // Animation des images à l'intérieur des Bento
    useGSAP(() => {
        if (!sectionRef.current) return;

        const createBentoTimeline = (
            selector: string,
            startX: number,
            startY: number,
            steps: { x: number; y: number }[],
            delay: number = 0
        ) => {
            gsap.set(selector, {
                xPercent: startX,
                yPercent: startY,
            });

            const tl = gsap.timeline({
                repeat: -1,
                repeatDelay: 2,
                delay,
            });

            steps.forEach(({ x, y }) => {
                tl.to(
                    selector,
                    {
                        xPercent: x,
                        yPercent: y,
                        stagger: 0.2,
                        duration: 1,
                        ease: "power2.inOut",
                    },
                    "+=2.5"
                );
            });

            return tl;
        };

        createBentoTimeline(
            ".bento-container",
            0,
            0,
            [
                { x: -100, y: 0 },
                { x: -100, y: -100 },
                { x: 0, y: -100 },
                { x: 0, y: 0 },
            ],
            0
        );

        createBentoTimeline(
            ".bento-container-2",
            0,
            0,
            [
                { x: 0, y: -100 },
                { x: -100, y: -100 },
                { x: -100, y: 0 },
                { x: 0, y: 0 },
            ],
            0.2
        );

        createBentoTimeline(
            ".bento-container-3",
            -100,
            -100,
            [
                { x: 0, y: -100 },
                { x: 0, y: 0 },
                { x: -100, y: 0 },
                { x: -100, y: -100 },
            ],
            0.4
        );

        createBentoTimeline(
            ".bento-container-4",
            -100,
            -100,
            [
                { x: -100, y: 0 },
                { x: 0, y: 0 },
                { x: 0, y: -100 },
                { x: -100, y: -100 },
            ],
            0.6
        );
    }, { scope: sectionRef });

    // Anime les panels après le changement de layout React
    useLayoutEffect(() => {
        if (!flipState.current) return;

        Flip.from(flipState.current, {
            duration: 1,
            ease: "power3.inOut",
            absolute: true,
            stagger: 0.08,
        });

        flipState.current = null;
    }, [gridDisplay]);

    // Capture la position actuelle AVANT le changement
    const changeLayout = (layout: string) => {
        if (layout === gridDisplay) return;

        const panels = sectionRef.current?.querySelectorAll(".bento-panel");

        if (panels) {
            flipState.current = Flip.getState(panels);
        }

        setGridDisplay(layout);
    };

    const positions = [
        "top-0 left-0",
        "top-0 left-full",
        "top-full left-0",
        "top-full left-full",
    ];

    const panels = [
        {
            id: "main",
            area: "main",
            animation: "bento-container",
            images: data.slice(4, 8),
        },
        {
            id: "second",
            area: "second",
            animation: "bento-container-2",
            images: data.slice(0, 4),
        },
        {
            id: "third",
            area: "third",
            animation: "bento-container-3",
            images: data.slice(2, 6),
        },
        {
            id: "fourth",
            area: "fourth",
            animation: "bento-container-4",
            images: data.slice(5, 9),
        },
    ];

    const gridStyle: React.CSSProperties = {
        display: "grid",
        width: "100%",
        height: "100%",
        gap: "10px",
        padding: "10px",
        gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
        gridTemplateRows:
            gridDisplay === "vertical"
                ? "repeat(3, minmax(0, 1fr))"
                : "2fr 1fr 1fr",
        gridTemplateAreas:
            gridDisplay === "vertical"
                ? `
                    "main second"
                    "main third"
                    "main fourth"
                  `
                : `
                    "main main"
                    "second third"
                    "second fourth"
                  `,
    };

    return (
        <section
            ref={sectionRef}
            className="w-full h-dvh overflow-hidden"
        >
            <div style={gridStyle}>
                {panels.map((panel) => (
                    <div
                        key={panel.id}
                        className="bento-panel relative min-h-0 min-w-0 overflow-hidden"
                        style={{ gridArea: panel.area }}
                    >
                        <div
                            className={`relative w-full h-full ${panel.animation}`}
                        >
                            {panel.images.map((item, index) => (
                                <div
                                    key={item.id}
                                    className={`absolute w-full h-full ${positions[index]}`}
                                >
                                    <img
                                        src={item.img}
                                        alt={item.alt}
                                        className="w-full h-full inline-block object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Boutons de changement de layout */}
            <div className="fixed bottom-5 left-5 flex gap-5">
                <button
                    className="h-8 w-8 flex gap-1 relative cursor-pointer duration-200"
                    aria-label="Switch Grid display"
                    type="button"
                    onClick={() => changeLayout("vertical")}
                    style={{
                        opacity: gridDisplay === "vertical" ? 0.5 : 1,
                    }}
                >
                    <div className="w-full h-full bg-neutral-950" />

                    <div className="w-full h-full flex flex-col gap-1">
                        <div className="w-full h-full bg-neutral-950" />
                        <div className="w-full h-full bg-neutral-950" />
                        <div className="w-full h-full bg-neutral-950" />
                    </div>
                </button>

                <button
                    className="flex flex-col h-8 w-8 gap-1 cursor-pointer duration-200"
                    aria-label="Switch Grid display"
                    type="button"
                    onClick={() => changeLayout("horizontal")}
                    style={{
                        opacity: gridDisplay === "horizontal" ? 0.5 : 1,
                    }}
                >
                    <div className="w-full h-full bg-neutral-950" />

                    <div className="w-full h-full flex gap-1">
                        <div className="h-full w-full bg-neutral-950" />

                        <div className="flex flex-col gap-1 h-full w-full">
                            <div className="h-full w-full bg-neutral-950" />
                            <div className="h-full w-full bg-neutral-950" />
                        </div>
                    </div>
                </button>
            </div>
        </section>
    );
}
