import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  type: "crescent" | "star" | "dot";
  color: string;
  opacity: number;
  angle: number;
  speed: number;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);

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

    // Initialise particles
    const COUNT = 40;
    particlesRef.current = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -(Math.random() * 0.3 + 0.15),
      size: Math.random() * 12 + 5,
      type: i % 3 === 0 ? "crescent" : i % 3 === 1 ? "star" : "dot",
      color: i % 2 === 0 ? "rgba(201,168,76," : "rgba(27,107,58,",
      opacity: Math.random() * 0.18 + 0.05,
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.5 + 0.2,
    }));

    function drawCrescent(
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      r: number,
      opacity: number,
      isGold: boolean,
    ) {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = isGold
        ? `rgba(201,168,76,${opacity})`
        : `rgba(27,107,58,${opacity})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x + r * 0.4, y - r * 0.1, r * 0.75, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();
    }

    function drawStar(
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      r: number,
      opacity: number,
      isGold: boolean,
    ) {
      const spikes = 5;
      const outerR = r;
      const innerR = r * 0.45;
      let rot = (Math.PI / 2) * 3;
      const step = Math.PI / spikes;

      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = isGold
        ? `rgba(201,168,76,${opacity})`
        : `rgba(27,107,58,${opacity})`;
      ctx.beginPath();
      ctx.moveTo(x, y - outerR);
      for (let i = 0; i < spikes; i++) {
        ctx.lineTo(x + Math.cos(rot) * outerR, y + Math.sin(rot) * outerR);
        rot += step;
        ctx.lineTo(x + Math.cos(rot) * innerR, y + Math.sin(rot) * innerR);
        rot += step;
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function draw() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particlesRef.current) {
        // Move
        p.y += p.vy * p.speed;
        p.x += p.vx;
        p.angle += 0.01;

        // Wrap vertically
        if (p.y < -p.size * 2) {
          p.y = canvas.height + p.size;
          p.x = Math.random() * canvas.width;
        }
        // Wrap horizontally
        if (p.x < -p.size) p.x = canvas.width + p.size;
        if (p.x > canvas.width + p.size) p.x = -p.size;

        const isGold = p.color.includes("201");

        if (p.type === "crescent") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          drawCrescent(ctx, 0, 0, p.size, p.opacity, isGold);
          ctx.restore();
        } else if (p.type === "star") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          drawStar(ctx, 0, 0, p.size * 0.8, p.opacity, isGold);
          ctx.restore();
        } else {
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = isGold
            ? "rgba(201,168,76,0.6)"
            : "rgba(27,107,58,0.6)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
