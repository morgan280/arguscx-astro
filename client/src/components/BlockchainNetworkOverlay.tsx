import { useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

const NODE_COLOR = "#00d4ff";
const NODE_RADIUS = 3;
const NODE_COUNT = 55;
const LINE_OPACITY = 0.3;
const NEAREST_K = 3;
const PACKET_SIZE = 4;
const PACKET_COUNT = 12;
const PULSE_MAX_R = 80;
const BLOCK_WIDTH = 20;
const BLOCK_HEIGHT = 12;
const BLOCK_STACK_COUNT = 8;

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  orbitCenterX: number;
  orbitCenterY: number;
  orbitRadius: number;
  orbitAngle: number;
  orbitSpeed: number;
  pulsePhase: number;
}

interface Packet {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Pulse {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

interface Block {
  x: number;
  y: number;
  stackIndex: number;
  grow: number;
}

export function BlockchainNetworkOverlay({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  const run = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = canvas.clientWidth;
    let h = canvas.clientHeight;
    if (!w || !h) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const nodes: Node[] = [];
    const cxs = [w * 0.25, w * 0.5, w * 0.75];
    const cys = [h * 0.35, h * 0.5, h * 0.65];
    for (let i = 0; i < NODE_COUNT; i++) {
      const center = Math.floor(Math.random() * 3);
      const orbitRadius = 40 + Math.random() * 120;
      const orbitAngle = Math.random() * Math.PI * 2;
      nodes.push({
        x: cxs[center] + Math.cos(orbitAngle) * orbitRadius,
        y: cys[center] + Math.sin(orbitAngle) * orbitRadius,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        orbitCenterX: cxs[center],
        orbitCenterY: cys[center],
        orbitRadius,
        orbitAngle,
        orbitSpeed: (Math.random() - 0.5) * 0.008,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    const packets: Packet[] = [];
    for (let i = 0; i < PACKET_COUNT; i++) {
      packets.push({
        x: Math.random() * (w + 100) - 50,
        y: Math.random() * (h + 100) - 50,
        vx: (Math.random() + 0.3) * (Math.random() > 0.5 ? 1 : -1),
        vy: (Math.random() + 0.3) * (Math.random() > 0.5 ? 1 : -1),
      });
    }

    const pulses: Pulse[] = [];
    const blocks: Block[] = [];
    let blockSpawnTimer = 0;
    const blockBaseX = w * 0.85;
    const blockBaseY = h * 0.75;
    let time = 0;

    function spawnPulse() {
      const node = nodes[Math.floor(Math.random() * nodes.length)];
      pulses.push({ x: node.x, y: node.y, r: 0, alpha: 0.8 });
    }

    function drawNode(n: Node, t: number) {
      const pulse = 0.7 + 0.3 * Math.sin(t * 2 + n.pulsePhase);
      ctx.beginPath();
      ctx.arc(n.x, n.y, NODE_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = NODE_COLOR;
      ctx.globalAlpha = pulse;
      ctx.shadowColor = NODE_COLOR;
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    }

    function drawLines(t: number) {
      const dashOffset = (t * 40) % 24;
      ctx.setLineDash([8, 16]);
      ctx.lineDashOffset = -dashOffset;
      ctx.strokeStyle = NODE_COLOR;
      ctx.globalAlpha = LINE_OPACITY + 0.1 * Math.sin(t * 1.5);
      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const dists: { j: number; d: number }[] = [];
        for (let j = 0; j < nodes.length; j++) {
          if (i === j) continue;
          const dx = nodes[j].x - a.x;
          const dy = nodes[j].y - a.y;
          dists.push({ j, d: dx * dx + dy * dy });
        }
        dists.sort((x, y) => x.d - y.d);
        for (let k = 0; k < NEAREST_K && k < dists.length; k++) {
          const b = nodes[dists[k].j];
          if (dists[k].d > 180 * 180) continue;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }

    function drawPackets() {
      ctx.fillStyle = NODE_COLOR;
      ctx.globalAlpha = 0.6;
      ctx.shadowColor = NODE_COLOR;
      ctx.shadowBlur = 6;
      for (const p of packets) {
        ctx.fillRect(p.x - PACKET_SIZE / 2, p.y - PACKET_SIZE / 2, PACKET_SIZE, PACKET_SIZE);
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    }

    function drawBlocks() {
      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        const y = blockBaseY - b.stackIndex * (BLOCK_HEIGHT - 2) - b.grow * (BLOCK_HEIGHT - 2);
        const x = blockBaseX + (b.stackIndex % 2) * 4;
        ctx.strokeStyle = NODE_COLOR;
        ctx.fillStyle = NODE_COLOR;
        ctx.globalAlpha = 0.25 + 0.15 * (1 - b.stackIndex / BLOCK_STACK_COUNT);
        ctx.strokeRect(x, y, BLOCK_WIDTH, BLOCK_HEIGHT);
        ctx.fillRect(x + 1, y + 1, BLOCK_WIDTH - 2, BLOCK_HEIGHT - 2);
      }
      ctx.globalAlpha = 1;
    }

    function drawPulses() {
      for (const p of pulses) {
        ctx.strokeStyle = NODE_COLOR;
        ctx.globalAlpha = p.alpha;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function tick() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      time += 0.016;
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        n.orbitAngle += n.orbitSpeed;
        const ox = n.orbitCenterX + Math.cos(n.orbitAngle) * n.orbitRadius;
        const oy = n.orbitCenterY + Math.sin(n.orbitAngle) * n.orbitRadius;
        n.x = n.x * 0.98 + ox * 0.02 + n.vx;
        n.y = n.y * 0.98 + oy * 0.02 + n.vy;
        n.x = Math.max(0, Math.min(w, n.x));
        n.y = Math.max(0, Math.min(h, n.y));
      }

      drawLines(time);
      for (const n of nodes) drawNode(n, time);

      for (const p of packets) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = w + 10;
        if (p.x > w + 20) p.x = -10;
        if (p.y < -20) p.y = h + 10;
        if (p.y > h + 20) p.y = -10;
      }
      drawPackets();

      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].r += 2.2;
        pulses[i].alpha -= 0.018;
        if (pulses[i].alpha <= 0) pulses.splice(i, 1);
      }
      if (Math.random() < 0.08) spawnPulse();
      drawPulses();

      blockSpawnTimer++;
      if (blockSpawnTimer >= 45 && blocks.length < BLOCK_STACK_COUNT) {
        blockSpawnTimer = 0;
        blocks.push({
          x: blockBaseX,
          y: blockBaseY,
          stackIndex: blocks.length,
          grow: 0,
        });
      }
      for (const b of blocks) {
        if (b.grow < 1) b.grow = Math.min(1, b.grow + 0.04);
      }
      if (blocks.length > BLOCK_STACK_COUNT) blocks.shift();
      drawBlocks();

      rafRef.current = requestAnimationFrame(tick);
    }

    tick();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => run());
    ro.observe(canvas);
    run();
    return () => ro.disconnect();
  }, [run]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("absolute inset-0 w-full h-full pointer-events-none", className)}
      style={{ width: "100%", height: "100%" }}
      aria-hidden
    />
  );
}
