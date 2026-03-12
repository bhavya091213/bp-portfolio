import { useEffect, useRef } from "react";

interface Props {
  getBass: () => { bass: number; subBass: number };
}

export default function ParticleWave({ getBass }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let time = 0;
    let smoothBass = 0;
    let smoothSubBass = 0;

    // Adaptive
    let cols = 70;
    let rows = 20;
    let lastFrameTime = performance.now();
    let frameCount = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      frameCount++;
      const now = performance.now();
      if (now - lastFrameTime > 1000) {
        const fps = frameCount;
        frameCount = 0;
        lastFrameTime = now;
        if (fps < 35 && cols > 40) { cols -= 5; rows -= 2; }
        else if (fps > 55 && cols < 70) { cols += 5; rows += 2; }
      }

      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const audio = getBass();
      smoothBass += (audio.bass - smoothBass) * 0.18;
      smoothSubBass += (audio.subBass - smoothSubBass) * 0.14;

      const spacingX = w / cols;
      const spacingY = h / rows;
      const bassAmp = 1 + smoothBass * 4;
      const subAmp = 1 + smoothSubBass * 6;

      ctx.fillStyle = "white";

      for (let i = 0; i < cols; i++) {
        const nx = i / cols;
        const x = i * spacingX + spacingX / 2;

        for (let j = 0; j < rows; j++) {
          const baseY = j * spacingY + spacingY / 2;

          const wave1 = Math.sin(i * 0.1 + time * 0.7) * 8 * bassAmp;
          const wave2 = Math.cos(j * 0.2 + time * 0.5) * 4 * bassAmp;
          const wave3 = Math.sin((i + j) * 0.06 + time * 0.3) * 10 * subAmp;
          const y = baseY + wave1 + wave2 + wave3;

          const displacement = Math.abs(wave1 + wave2 + wave3);
          const size = Math.min(2.2, 0.3 + displacement * 0.015 + smoothBass * 1.2);
          if (size < 0.3) continue;

          const edgeFade = Math.min(nx * 5, (1 - nx) * 5, 1);
          const alpha = Math.min(0.6, edgeFade * (0.1 + displacement * 0.006 + smoothBass * 0.15));
          if (alpha < 0.02) continue;

          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, 6.283);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      time += 0.012;
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.5 }}
    />
  );
}
