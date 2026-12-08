import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";

export interface GooeyCursorProps {
  /** Taille minimale des formes (px) */
  minSize?: number;
  /** Taille maximale des formes (px) */
  maxSize?: number;
  /** Distance (px) à parcourir avant de créer une nouvelle forme */
  spawnDistance?: number;
  /** Durée de vie d'une forme (secondes) */
  lifetime?: number;
  /** Taille de la tête du curseur (px) */
  headSize?: number;
  /** Masque le curseur système */
  hideNativeCursor?: boolean;
  /** Coupe l'effet si l'OS demande de réduire les animations */
  respectReducedMotion?: boolean;
  /** Logs dans la console */
  debug?: boolean;
}

const POOL_SIZE = 350;
const MAX_STEPS = 100; // formes max créées par événement souris (mouvement rapide)
const FILTER_ID = "gooey-cursor-filter";

const rand = (min: number, max: number): number => gsap.utils.random(min, max);

// border-radius organique aléatoire : cercle, galet, goutte, quasi-carré...
const randomRadius = (): string => {
  const r = () => `${Math.round(rand(25, 75))}%`;
  return `${r()} ${r()} ${r()} ${r()} / ${r()} ${r()} ${r()} ${r()}`;
};

export default function FluidCursor({
  minSize = 28,
  maxSize = 90,
  spawnDistance = 24,
  lifetime = 0.5,
  headSize = 36,
  hideNativeCursor = false,
  respectReducedMotion = false,
  debug = false,
}: GooeyCursorProps) {
  const [mounted, setMounted] = useState<boolean>(false);
  const headRef = useRef<HTMLDivElement | null>(null);
  const blobsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;

    const log = (...a: unknown[]) => {
      if (debug) console.log("[GooeyCursor]", ...a);
    };

    if (
      respectReducedMotion &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      log("désactivé : prefers-reduced-motion");
      return;
    }

    const head = headRef.current;
    const blobs = blobsRef.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    if (!head || !blobs.length) {
      log("refs introuvables");
      return;
    }
    const all = [head, ...blobs];
    log("actif, gsap", gsap.version, "-", blobs.length, "formes");

    if (hideNativeCursor) document.documentElement.style.cursor = "none";

    gsap.set(all, { xPercent: -50, yPercent: -50, autoAlpha: 0 });

    let index = 0;
    let last: { x: number; y: number } | null = null;
    let visible = false;

    const spawn = (x: number, y: number) => {
      const el = blobs[index++ % blobs.length];
      gsap.killTweensOf(el);

      const size = rand(minSize, maxSize);

      gsap.set(el, {
        x,
        y,
        width: size,
        height: size * rand(0.7, 1.3),
        borderRadius: randomRadius(),
        rotation: rand(0, 360),
        scale: 0,
        autoAlpha: 1,
      });

      gsap
        .timeline({ onComplete: () => {
            gsap.set(el, { autoAlpha: 0 });
          } })
        .to(el, { scale: 1, duration: 0.16, ease: "back.out(2)" })
        .to(
          el,
          {
            scale: 0,
            x: x + rand(-50, 50),
            y: y + rand(-50, 50),
            rotation: "+=" + rand(-120, 120),
            duration: lifetime,
            ease: "power2.in",
          },
          ">-0.05"
        );
    };

    let logged = false;
    const onMove = (e: PointerEvent | MouseEvent) => {
      if ((e as PointerEvent).pointerType === "touch") return;
      const x = e.clientX;
      const y = e.clientY;

      if (!logged) {
        logged = true;
        log("premier mouvement reçu", x, y);
      }

      if (!visible) {
        visible = true;
        gsap.set(head, { x, y });
        gsap.to(head, { autoAlpha: 1, duration: 0.3 });
      }

      gsap.to(head, {
        x,
        y,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });

      if (!last) last = { x, y };
      const dx = x - last.x;
      const dy = y - last.y;
      const dist = Math.hypot(dx, dy);

      if (dist >= spawnDistance) {
        // Mouvement rapide : on comble le trajet avec des formes interpolées
        // pour garder une traînée continue qui fusionne.
        const steps = Math.min(MAX_STEPS, Math.max(1, Math.round(dist / spawnDistance)));
        for (let k = 1; k <= steps; k++) {
          const t = k / steps;
          spawn(last.x + dx * t, last.y + dy * t);
        }
        last = { x, y };
      }
    };

    const onLeave = () => {
      visible = false;
      last = null;
      gsap.to(head, { autoAlpha: 0, duration: 0.3 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      gsap.killTweensOf(all);
      gsap.set(all, { autoAlpha: 0 });
      document.documentElement.style.cursor = "";
    };
  }, [
    mounted,
    minSize,
    maxSize,
    spawnDistance,
    lifetime,
    hideNativeCursor,
    respectReducedMotion,
    debug,
  ]);

  if (!mounted) return null;

  // Portal dans <body> : évite qu'un parent (transform, isolation, overflow)
  // casse le mix-blend-mode ou le position: fixed.
  return createPortal(
    <>
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <defs>
          <filter id={FILTER_ID} colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
            />
          </filter>
        </defs>
      </svg>

      {/* Styles critiques en inline : l'effet ne dépend pas de Tailwind */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-2000 mix-blend-difference"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 2147483647,
          pointerEvents: "none",
          mixBlendMode: "difference",
        }}
      >
        <div
          style={{ position: "absolute", inset: 0, filter: `url(#${FILTER_ID})` }}
        >
          <div
            ref={headRef}
            className="rounded-full bg-white will-change-transform"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: headSize,
              height: headSize,
              borderRadius: "50%",
              background: "#fff",
              visibility: "hidden",
            }}
          />
          {Array.from({ length: POOL_SIZE }).map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                blobsRef.current[i] = el;
              }}
              className="bg-white will-change-transform"
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                background: "#fff",
                visibility: "hidden",
              }}
            />
          ))}
        </div>
      </div>
    </>,
    document.body
  );
}