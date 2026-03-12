import { useEffect, useRef } from "react";

interface Props {
  getBass: () => { bass: number; subBass: number };
}

export default function HalftoneHero({ getBass }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let time = 0;
    let smoothBass = 0;
    let smoothSubBass = 0;

    // Adaptive density
    let spacing = 7;
    let lastFrameTime = performance.now();
    let frameCount = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouse = (e: MouseEvent) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse, { passive: true });

    const draw = () => {
      frameCount++;
      const now = performance.now();
      if (now - lastFrameTime > 1000) {
        const fps = frameCount;
        frameCount = 0;
        lastFrameTime = now;
        if (fps < 40 && spacing < 14) spacing += 1;
        else if (fps > 50 && spacing > 7) spacing -= 1;
      }

      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const audio = getBass();
      smoothBass += (audio.bass - smoothBass) * 0.15;
      smoothSubBass += (audio.subBass - smoothSubBass) * 0.12;

      const cols = Math.ceil(w / spacing);
      const rows = Math.ceil(h / spacing);
      const bassAmp = 1 + smoothBass * 3.5;
      const halfSpacing = spacing / 2;

      ctx.fillStyle = "white";

      for (let i = 0; i < cols; i++) {
        const nx = i / cols;
        const x = i * spacing + halfSpacing;

        for (let j = 0; j < rows; j++) {
          const ny = j / rows;
          const y = j * spacing + halfSpacing;

          const cx = nx - 0.5;
          const cy = ny - 0.5;
          const centerDist2 = cx * cx + cy * cy;
          const clearThresh = 0.08 - smoothBass * 0.015;
          if (centerDist2 < clearThresh) continue;

          const edgeFactor = Math.min(1, (Math.sqrt(centerDist2) - 0.28 + smoothBass * 0.06) / 0.25);
          if (edgeFactor <= 0) continue;

          const wave1 = Math.sin(nx * 25 + time * bassAmp) * 2.5 * bassAmp;
          const wave2 = Math.cos(ny * 20 + time * 0.7 * bassAmp) * 1.5 * bassAmp;
          const wave3 = Math.sin((nx + ny) * 15 + time * 0.5) * 1.5;
          const wave4 = Math.sin(Math.sqrt(centerDist2) * 30 - time * 1.5) * smoothSubBass * 5;
          const totalWave = wave1 + wave2 + wave3 + wave4;
          const dotY = y + totalWave;

          const dx = nx - mouseX;
          const dy = ny - mouseY;
          const mouseDist2 = dx * dx + dy * dy;
          const mouseInf = mouseDist2 < 0.04 ? (1 - mouseDist2 / 0.04) * 0.3 : 0;

          const size = (edgeFactor * 0.3 + Math.abs(totalWave) * 0.015 + smoothBass * 0.5 + mouseInf) * spacing * 0.3;
          if (size < 0.3) continue;

          const alpha = Math.min(0.65, edgeFactor * (0.25 + smoothBass * 0.35) + mouseInf * 0.3);

          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(x, dotY, size, 0, 6.283);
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
      window.removeEventListener("mousemove", onMouse);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.3 }}
    />
  );
}
