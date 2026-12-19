import { useEffect, useRef } from "react";

/**
 * Cursor spotlight that follows the pointer with a soft radial glow.
 * Rendered as a fixed overlay; pointer-events none so it never blocks UI.
 */
const Spotlight = () => {
  const ref = useRef(null);
  const pos = useRef({ x: -500, y: -500, tx: -500, ty: -500 });
  const raf = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    if (reduce.matches || coarse.matches) return;

    const el = ref.current;
    if (!el) return;

    const onMove = (e) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
      if (!el.style.opacity || el.style.opacity === "0") el.style.opacity = "1";
    };

    const onLeave = () => {
      el.style.opacity = "0";
    };

    const tick = () => {
      // ease toward target for a smooth trailing feel
      pos.current.x += (pos.current.tx - pos.current.x) * 0.12;
      pos.current.y += (pos.current.ty - pos.current.y) * 0.12;
      el.style.background = `radial-gradient(900px circle at ${pos.current.x}px ${pos.current.y}px, rgba(185, 240, 64, 0.22), rgba(185, 240, 64, 0.08) 30%, rgba(185, 240, 64, 0.02) 55%, transparent 70%)`;
      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    raf.current = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[20] opacity-0 transition-opacity duration-500"
      style={{ willChange: "background" }}
    />
  );
};

export default Spotlight;

