import { useEffect, useRef } from "react";

/**
 * Soft "water" particle field — tiny drifting dots and subtle ripple rings.
 * Uses the same midnight navy / cloud white / electric lime palette as the site.
 */
const WaterParticles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let raf = 0;
    let t = 0;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(90, Math.max(35, Math.floor((width * height) / 18000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.08 - Math.random() * 0.25,
        alpha: 0.15 + Math.random() * 0.5,
        lime: Math.random() > 0.78,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      t += 0.016;

      ctx.fillStyle = "#0B1120";
      ctx.fillRect(0, 0, width, height);

      // faint drifting water glows
      const g1 = ctx.createRadialGradient(
        width * 0.28 + Math.sin(t * 0.35) * 60,
        height * 0.68,
        0,
        width * 0.28,
        height * 0.68,
        Math.max(width, height) * 0.55
      );
      g1.addColorStop(0, "rgba(108, 140, 255, 0.10)");
      g1.addColorStop(1, "rgba(11, 17, 32, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.78,
        height * 0.3 + Math.cos(t * 0.3) * 50,
        0,
        width * 0.78,
        height * 0.3,
        Math.max(width, height) * 0.5
      );
      g2.addColorStop(0, "rgba(185, 240, 64, 0.07)");
      g2.addColorStop(1, "rgba(11, 17, 32, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // wave lines like gentle water surface
      ctx.lineWidth = 1;
      for (let row = 0; row < 4; row++) {
        ctx.beginPath();
        const baseY = height * (0.58 + row * 0.1);
        for (let x = 0; x <= width; x += 14) {
          const y = baseY + Math.sin(x * 0.012 + t * 0.9 + row) * (7 + row * 2);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = row === 1 ? "rgba(185,240,64,0.07)" : "rgba(201,210,224,0.055)";
        ctx.stroke();
      }

      // particles
      particles.forEach((p) => {
        if (!reduce) {
          p.x += p.vx + Math.sin(t * 0.7 + p.phase) * 0.12;
          p.y += p.vy;
          if (p.y < -10) p.y = height + 10;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.lime
          ? `rgba(185, 240, 64, ${p.alpha})`
          : `rgba(245, 247, 250, ${p.alpha * 0.55})`;
        ctx.fill();
      });

      // ripple rings
      for (let i = 0; i < 3; i++) {
        const progress = ((t * 0.28 + i / 3) % 1);
        const radius = 20 + progress * Math.min(width, height) * 0.55;
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.62, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(185, 240, 64, ${0.1 * (1 - progress)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
};

export default WaterParticles;
