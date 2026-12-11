
import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { animations } from "../../animations";

export default function VerticalLoop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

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

    const positions = [...initialPositions];

    let targetScroll = 0;
    let currentScroll = 0;
    let animationFrame = 0;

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
        }px)`;
      });
    };

    const animate = () => {
      const remaining = targetScroll - currentScroll;

      let delta = remaining * 0.05;

      if (Math.abs(remaining) < 0.1) {
        delta = remaining;
      }

      currentScroll += delta;

      positions.forEach((_, i) => {
        positions[i] -= delta;
      });

      // Recyclage vers le bas
      if (delta > 0) {
        while (true) {
          const firstIndex = positions.indexOf(
            Math.min(...positions)
          );

          if (
            positions[firstIndex] + heights[firstIndex] > 0
          ) {
            break;
          }

          const lastBottom = Math.max(
            ...positions.map(
              (position, i) => position + heights[i]
            )
          );

          positions[firstIndex] = lastBottom + gap;
        }
      }

      // Recyclage vers le haut
      if (delta < 0) {
        while (true) {
          const lastIndex = positions.indexOf(
            Math.max(...positions)
          );

          if (positions[lastIndex] < containerHeight) {
            break;
          }

          const firstTop = Math.min(...positions);

          positions[lastIndex] =
            firstTop - gap - heights[lastIndex];
        }
      }

      render();

      if (Math.abs(targetScroll - currentScroll) > 0.1) {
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
        <div className="h-full w-3/4">
          <div
            ref={containerRef}
            className="relative flex h-full w-full flex-col items-center overflow-hidden gap-15"
          >
            {animations.map((item) => (
              <div
                key={item.id}
                className="vertical-item flex aspect-video w-full shrink-0 items-center justify-center overflow-hidden bg-neutral-700"
              >
                <div className="h-full w-full overflow-hidden">
                  <NavLink
                    to={`/animations/${item.name}`}
                    draggable={false}
                    className="block h-full w-full"
                  >
                    <img
                      src={item.image}
                      alt="Screenshot of the animation"
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
