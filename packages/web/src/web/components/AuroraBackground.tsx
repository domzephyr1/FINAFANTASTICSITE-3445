import { useEffect, useRef } from "react";
import type { Theme } from "../lib/themes";

interface Props {
  theme: Theme;
  scrollY: number;
}

export default function AuroraBackground({ theme, scrollY }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = theme.auroraColors;

    const draw = (t: number) => {
      timeRef.current = t * 0.0005;
      const time = timeRef.current + scrollY * 0.0008;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Base dark bg
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, w, h);

      // Aurora blobs
      const blobs = [
        { x: 0.2 + Math.sin(time * 0.7) * 0.15, y: 0.3 + Math.cos(time * 0.5) * 0.2, r: 0.4, color: colors[0], alpha: 0.18 },
        { x: 0.7 + Math.cos(time * 0.6) * 0.15, y: 0.5 + Math.sin(time * 0.8) * 0.15, r: 0.35, color: colors[1], alpha: 0.14 },
        { x: 0.5 + Math.sin(time * 0.4) * 0.2, y: 0.7 + Math.cos(time * 0.9) * 0.1, r: 0.3, color: colors[2], alpha: 0.10 },
        { x: 0.1 + Math.cos(time * 0.9) * 0.1, y: 0.8 + Math.sin(time * 0.3) * 0.1, r: 0.25, color: colors[0], alpha: 0.08 },
      ];

      blobs.forEach((b) => {
        const gx = b.x * w;
        const gy = b.y * h;
        const gr = b.r * Math.max(w, h);
        const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        grad.addColorStop(0, hexToRgba(b.color, b.alpha));
        grad.addColorStop(1, hexToRgba(b.color, 0));
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [theme, scrollY]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

function hexToRgba(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
