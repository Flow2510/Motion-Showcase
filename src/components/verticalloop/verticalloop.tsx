import { useEffect, useRef } from "react";
import { animations } from "../../animations";
import gsap from "gsap";

type VerticalLoopProps = {
    readonly navigateWithTransition: (path: string) => void
}

export default function VerticalLoop({ navigateWithTransition } : VerticalLoopProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    const container = containerRef.current;

    if (!page || !container) return;

    const cards = Array.from(
      container.querySelectorAll<HTMLElement>(".vertical-item")
    );

    const containerHeight = container.clientHeight;
    const gap = Number.parseFloat(
      getComputedStyle(container).rowGap
    ) || 0;

    const initialPositions = cards.map(
      (card) =>
        card.getBoundingClientRect().top -
        container.getBoundingClientRect().top
    );

    const heights = cards.map(
      (card) => card.getBoundingClientRect().height
    );

    const totalHeight = heights.reduce((a, b) => a + b, 0) + gap * heights.length;

    const positions = [...initialPositions];

    let targetScroll = 0;
    let currentScroll = 0;
    let animationFrame = 0;
    let currentSkew = 0;

    // Variables du drag
    let isDragging = false;
    let isMoving = false;
    let didDrag = false;
    let pointerStartY = 0;
    let lastPointerY = 0;

    const render = () => {
      cards.forEach((card, i) => {
        card.style.transform = `translateY(${
          positions[i] - initialPositions[i]
        }px) skewY(${currentSkew}deg)`;
      });
    };

    const ACTIVE_COLOR = "#171717";
    const INACTIVE_COLOR = "#17171750";

    const DOTS = [
      { selector: ".second-dot", threshold: 0.47 },
      { selector: ".third-dot", threshold: 0.95 },
    ];

    const dotStates = DOTS.map(() => false);

    const getMinIndex = () => positions.indexOf(Math.min(...positions));
    const getMaxIndex = () => positions.indexOf(Math.max(...positions));
    const getLastBottom = () =>
      Math.max(...positions.map((position, i) => position + heights[i]));

    // Recyclage vers le bas
    const recycleDown = () => {
      let first = getMinIndex();

      while (positions[first] + heights[first] <= 0) {
        positions[first] = getLastBottom() + gap;
        first = getMinIndex();
      }
    };

    // Recyclage vers le haut
    const recycleUp = () => {
      let last = getMaxIndex();

      while (positions[last] >= containerHeight) {
        positions[last] = Math.min(...positions) - gap - heights[last];
        last = getMaxIndex();
      }
    };

    const updateDots = (progress: number) => {
      DOTS.forEach(({ selector, threshold }, i) => {
        const active = progress > threshold;

        if (active === dotStates[i]) return;
        dotStates[i] = active;

        const color = active ? ACTIVE_COLOR : INACTIVE_COLOR;
        gsap.to(selector, { borderColor: color });
        gsap.to(`${selector} .dot`, { background: color });
      });
    };

    const updateProgress = () => {
      if (!progressRef.current) return;

      const loopProgress =
        (((currentScroll % totalHeight) + totalHeight) % totalHeight) /
        totalHeight;

      progressRef.current.style.transform = `scaleY(${loopProgress})`;
      updateDots(loopProgress);
    };

    const animate = () => {
      const remaining = targetScroll - currentScroll;
      const delta = Math.abs(remaining) < 0.1 ? remaining : remaining * 0.05;

      currentScroll += delta;
      positions.forEach((_, i) => {
        positions[i] -= delta;
      });

      if (delta > 0) recycleDown();
      else if (delta < 0) recycleUp();

      // skew selon la vitesse, limité entre -8 et 8 degrés
      const targetSkew = gsap.utils.clamp(-8, 8, delta * 0.3);
      // lissage pour éviter les à-coups
      currentSkew += (targetSkew - currentSkew) * 0.1;

      const isStillMoving =
        Math.abs(targetScroll - currentScroll) > 0.1 ||
        Math.abs(currentSkew) > 0.01;

      if (!isStillMoving) currentSkew = 0;

      updateProgress();
      render();

      if (isStillMoving) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        currentScroll = targetScroll;
        animationFrame = 0;
      }
    };

    const startAnimation = () => {
      if (!animationFrame) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    // Molette
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();

      targetScroll += event.deltaY;

      startAnimation();
    };

    // Début du drag
    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      isDragging = true;
      isMoving = false;
      didDrag = false;

      pointerStartY = event.clientY;
      lastPointerY = event.clientY;

      // Capture le pointeur sur l'élément cliqué
      if (event.target instanceof HTMLElement) {
        event.target.setPointerCapture(event.pointerId);
      }
    };

    // Déplacement pendant le drag
    const handlePointerMove = (event: PointerEvent) => {
      if (!isDragging) return;

      const deltaY = event.clientY - lastPointerY;

      if (
        Math.abs(event.clientY - pointerStartY) > 5
      ) {
        isMoving = true;
        didDrag = true;
      }

      if (!isMoving) return;

      event.preventDefault();

      targetScroll -= deltaY;
      lastPointerY = event.clientY;

      startAnimation();
    };

    // Fin du drag
    const handlePointerUp = () => {
      isDragging = false;
      isMoving = false;
    };

    // Empêcher le clic après un drag
    const handleClick = (event: MouseEvent) => {
      if (didDrag) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        didDrag = false;
      }
    };

    page.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    page.addEventListener("pointerdown", handlePointerDown);
    page.addEventListener("pointermove", handlePointerMove);
    page.addEventListener("pointerup", handlePointerUp);
    page.addEventListener("pointercancel", handlePointerUp);
    page.addEventListener("click", handleClick, true);

    return () => {
      page.removeEventListener("wheel", handleWheel);
      page.removeEventListener("pointerdown", handlePointerDown);
      page.removeEventListener("pointermove", handlePointerMove);
      page.removeEventListener("pointerup", handlePointerUp);
      page.removeEventListener("pointercancel", handlePointerUp);
      page.removeEventListener("click", handleClick, true);

      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }

      cards.forEach((card) => {
        card.style.transform = "";
      });
    };
  }, []);

  return (
    <div
      ref={pageRef}
      className="fixed top-0 left-0 h-dvh w-full p-8 text-white touch-none select-none cursor-grab active:cursor-grabbing"
    >
      <div className="absolute top-0 left-1/2 flex h-full w-1/2 items-center">
        <div className="h-full w-4/6">
          <div
            ref={containerRef}
            className="relative flex h-full w-full flex-col items-center gap-15"
          >
            {animations.map((item) => (
              <div
                key={item.id}
                className="vertical-item flex aspect-video w-full shrink-0 items-center justify-center overflow-hidden bg-neutral-700 rounded-lg shadow-2xl border border-neutral-300"
              >
                <div className="h-full w-full overflow-hidden">
                  <button
                    type="button"
                    onClick={() => navigateWithTransition(`/animations/${item.name}`)}
                    draggable={false}
                    className="block h-full w-full cursor-pointer group relative"
                  >
                    <img
                      src={item.image}
                      alt="Screenshot of the animation"
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 backdrop-blur-sm flex items-center gap-1 justify-center text-neutral-950 opacity-0 group-hover:opacity-100 duration-300">
                      <div className="flex gap-1 items-center border px-5 py-2.5">
                        <span className="">
                          {item.title}
                        </span>
                        <span>
                          <img src="/icons/arrow-down-long-solid.png" className="h-3.5 w-3.5 -rotate-135" alt="" />
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="fixed top-1/2 right-10 h-50 bg-neutral-950/50 w-0.5 -translate-y-1/2">
          <div 
            className="h-full w-full bg-neutral-950 origin-top"
            ref={progressRef}
            style={{ transform: 'scaleY(0)' }}
          >

          </div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 border border-neutral-950 h-2 w-2 bg-neutral-50 rounded-full flex items-center justify-center">
            <div className="rounded-full h-1 w-1 bg-neutral-950">

            </div>
          </div>
          <div className="second-dot absolute top-1/2 left-1/2 -translate-1/2 border border-neutral-950/50 h-2 w-2 bg-neutral-50 rounded-full flex items-center justify-center">
            <div className="rounded-full h-1 w-1 bg-neutral-950/50 dot">

            </div>
          </div>
          <div className="third-dot absolute bottom-0 left-1/2 -translate-x-1/2 border border-neutral-950/50 h-2 w-2 bg-neutral-50 rounded-full flex items-center justify-center">
            <div className="rounded-full h-1 w-1 bg-neutral-950/50 dot">

            </div>
          </div>
      </div>
    </div>
  );
}
