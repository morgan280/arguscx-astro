import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface AnimatedTechBackgroundProps {
  className?: string;
  /** Opacity of the grid/lines (0–1). Default 0.4 */
  opacity?: number;
  /** Base color for lines (CSS color). Default theme primary. */
  lineColor?: string;
}

/**
 * Animated tech-style background: moving grid, floating nodes, and subtle gradient.
 * Use as a full-bleed background behind page content (e.g. on the Technology page).
 */
export function AnimatedTechBackground({
  className,
  opacity = 0.4,
  lineColor = "rgba(99, 102, 241, 0.6)",
}: AnimatedTechBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;
    const nodes: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const nodeCount = 24;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      // Re-seed nodes on resize
      nodes.length = 0;
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          r: 1 + Math.random() * 1.5,
        });
      }
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      ctx.clearRect(0, 0, w, h);
      time += 0.012;

      // Subtle gradient overlay (dark to transparent)
      const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.8);
      grad.addColorStop(0, "rgba(15, 23, 42, 0.15)");
      grad.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Moving grid
      const gridSpacing = 48;
      const offsetX = (Math.sin(time * 0.5) * 20 + time * 8) % gridSpacing;
      const offsetY = (Math.cos(time * 0.3) * 15 + time * 5) % gridSpacing;
      ctx.strokeStyle = lineColor.replace("0.6", String(opacity * 0.5));
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      for (let x = -offsetX; x < w + gridSpacing; x += gridSpacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = -offsetY; y < h + gridSpacing; y += gridSpacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      // Floating nodes
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > w) node.vx *= -1;
        if (node.y < 0 || node.y > h) node.vy *= -1;
        node.x = Math.max(0, Math.min(w, node.x));
        node.y = Math.max(0, Math.min(h, node.y));

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = lineColor.replace("0.6", String(opacity * 0.8));
        ctx.fill();
      }

      // Slow-moving diagonal lines (tech feel)
      ctx.strokeStyle = lineColor.replace("0.6", String(opacity * 0.25));
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 6; i++) {
        const t = (time * 30 + i * 120) % (w + h);
        ctx.beginPath();
        ctx.moveTo(-100 + t, -100);
        ctx.lineTo(-100 + t + h, -100 + h);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, [opacity, lineColor]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("absolute inset-0 w-full h-full pointer-events-none", className)}
      aria-hidden
    />
  );
}
