"use client";

import { useEffect, useRef, useState } from "react";

import { bonus } from "@/lib/data";

type Shape =
  | "brackets"
  | "hash"
  | "orbit"
  | "chevron"
  | "wave"
  | "text"
  | "prism"
  | "bolt"
  | "branch"
  | "hex"
  | "triangle";

type Tool = { label: string; color: string; ink: string; shape: Shape };

// One entry per item in lib/data.ts `tech`, in the same order.
const TOOLS: Tool[] = [
  { label: "HTML5", color: "#e34f26", ink: "#ffffff", shape: "brackets" },
  { label: "CSS3", color: "#2965f1", ink: "#ffffff", shape: "hash" },
  { label: "JS", color: "#f0db4f", ink: "#0b0e11", shape: "text" },
  { label: "TS", color: "#3178c6", ink: "#ffffff", shape: "text" },
  { label: "React", color: "#149eca", ink: "#0b0e11", shape: "orbit" },
  { label: "Next", color: "#111318", ink: "#f1f3ee", shape: "chevron" },
  { label: "TW", color: "#38bdf8", ink: "#0b0e11", shape: "wave" },
  { label: "Node", color: "#3c873a", ink: "#ffffff", shape: "hex" },
  { label: "EX", color: "#111318", ink: "#f1f3ee", shape: "text" },
  { label: "Prisma", color: "#5a67d8", ink: "#ffffff", shape: "prism" },
  { label: "PG", color: "#336791", ink: "#ffffff", shape: "text" },
  { label: "Neon", color: "#0b3d2e", ink: "#00e599", shape: "bolt" },
  { label: "Git", color: "#f05133", ink: "#ffffff", shape: "branch" },
  { label: "GH", color: "#111318", ink: "#f1f3ee", shape: "text" },
  { label: "CL", color: "#6c47ff", ink: "#ffffff", shape: "text" },
  { label: "$", color: "#635bff", ink: "#ffffff", shape: "text" },
  { label: "AI", color: "#10a37f", ink: "#ffffff", shape: "text" },
  { label: "Vercel", color: "#111318", ink: "#f1f3ee", shape: "triangle" },
  { label: "FG", color: "#a259ff", ink: "#ffffff", shape: "text" },
];

type Drop = { x: number; y: number; size: number; tool: Tool };

function getBest() {
  if (typeof window === "undefined") return 0;
  try {
    return Number(window.localStorage.getItem("bestScore") || 0);
  } catch {
    return 0;
  }
}
function saveBest(v: number) {
  try {
    window.localStorage.setItem("bestScore", String(v));
  } catch {
    // ignore write failures (private browsing, etc.)
  }
}

export function BonusGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rafRef = useRef<number | null>(null);

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [best, setBest] = useState(0);
  const [buttonLabel, setButtonLabel] = useState("Start");

  const runningRef = useRef(false);
  const player = useRef({ x: 0, w: 64, h: 18 });
  const drops = useRef<Drop[]>([]);
  const scoreRef = useRef(0);
  const livesRef = useRef(3);
  const speedRef = useRef(1.6);
  const spawnTimerRef = useRef(0);
  const bestRef = useRef(0);

  useEffect(() => {
    const initialBest = getBest();
    bestRef.current = initialBest;
    setBest(initialBest);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * devicePixelRatio;
      canvas.height = rect.height * devicePixelRatio;
      ctx?.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    }

    function reset() {
      if (!canvas) return;
      scoreRef.current = 0;
      livesRef.current = 3;
      speedRef.current = 1.6;
      drops.current = [];
      setScore(0);
      setLives(3);
      player.current.x = canvas.getBoundingClientRect().width / 2 - player.current.w / 2;
    }

    function spawn() {
      if (!canvas) return;
      const cw = canvas.getBoundingClientRect().width;
      const tool = TOOLS[Math.floor(Math.random() * TOOLS.length)];
      drops.current.push({ x: Math.random() * (cw - 34), y: -26, size: 32, tool });
    }

    function drawTool(context: CanvasRenderingContext2D, d: Drop) {
      const { x, y, size, tool } = d;
      const cx = x + size / 2;
      const cy = y + size / 2;
      context.save();
      context.fillStyle = tool.color;
      context.fillRect(x, y, size, size);
      context.strokeStyle = "rgba(255,255,255,0.15)";
      context.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);
      context.fillStyle = tool.ink;
      context.strokeStyle = tool.ink;
      context.lineWidth = 1.4;
      context.textAlign = "center";
      context.textBaseline = "middle";

      switch (tool.shape) {
        case "brackets":
          context.font = '10px "JetBrains Mono", monospace';
          context.fillText("</>", cx, cy);
          break;
        case "hash":
          context.font = 'bold 13px "JetBrains Mono", monospace';
          context.fillText("#", cx, cy);
          break;
        case "orbit":
          context.beginPath();
          context.ellipse(cx, cy, size * 0.32, size * 0.14, 0.5, 0, Math.PI * 2);
          context.stroke();
          context.beginPath();
          context.ellipse(cx, cy, size * 0.32, size * 0.14, -0.5, 0, Math.PI * 2);
          context.stroke();
          context.beginPath();
          context.arc(cx, cy, 2, 0, Math.PI * 2);
          context.fill();
          break;
        case "chevron":
          context.beginPath();
          context.moveTo(cx - 6, cy + 5);
          context.lineTo(cx, cy - 6);
          context.lineTo(cx + 6, cy + 5);
          context.stroke();
          break;
        case "wave":
          context.beginPath();
          context.moveTo(x + 3, cy);
          context.quadraticCurveTo(x + size * 0.33, cy - 6, x + size * 0.5, cy);
          context.quadraticCurveTo(x + size * 0.66, cy + 6, x + size - 3, cy);
          context.stroke();
          break;
        case "text":
          context.font = 'bold 10px "JetBrains Mono", monospace';
          context.fillText(tool.label, cx, cy);
          break;
        case "prism":
          context.beginPath();
          context.moveTo(cx, y + 4);
          context.lineTo(x + size - 4, y + size - 5);
          context.lineTo(x + 4, y + size - 5);
          context.closePath();
          context.stroke();
          break;
        case "bolt":
          context.beginPath();
          context.moveTo(cx + 2, y + 3);
          context.lineTo(cx - 4, cy + 1);
          context.lineTo(cx, cy + 1);
          context.lineTo(cx - 2, y + size - 3);
          context.lineTo(cx + 4, cy - 1);
          context.lineTo(cx, cy - 1);
          context.closePath();
          context.fill();
          break;
        case "branch":
          context.beginPath();
          context.arc(x + 6, y + 6, 2, 0, Math.PI * 2);
          context.fill();
          context.beginPath();
          context.arc(x + 6, y + size - 6, 2, 0, Math.PI * 2);
          context.fill();
          context.beginPath();
          context.arc(x + size - 6, y + size - 6, 2, 0, Math.PI * 2);
          context.fill();
          context.beginPath();
          context.moveTo(x + 6, y + 8);
          context.lineTo(x + 6, y + size - 8);
          context.stroke();
          context.beginPath();
          context.moveTo(x + 6, y + size - 6);
          context.lineTo(x + size - 6, y + size - 6);
          context.stroke();
          break;
        case "hex":
          context.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i - Math.PI / 6;
            const px = cx + Math.cos(a) * size * 0.32;
            const py = cy + Math.sin(a) * size * 0.32;
            i === 0 ? context.moveTo(px, py) : context.lineTo(px, py);
          }
          context.closePath();
          context.stroke();
          break;
        case "triangle":
          context.beginPath();
          context.moveTo(cx, y + 5);
          context.lineTo(x + size - 5, y + size - 5);
          context.lineTo(x + 5, y + size - 5);
          context.closePath();
          context.fill();
          break;
      }
      context.restore();
    }

    function drawGameOver(rect: DOMRect) {
      if (!ctx) return;
      ctx.fillStyle = "rgba(11,14,17,0.7)";
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = "#22d3c2";
      ctx.font = '14px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillText("GAME OVER — score " + scoreRef.current, rect.width / 2, rect.height / 2);
    }

    function loop() {
      if (!runningRef.current || !canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      ctx.strokeStyle = "rgba(255,255,255,0.03)";
      for (let gx = 0; gx < rect.width; gx += 24) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, rect.height);
        ctx.stroke();
      }

      spawnTimerRef.current++;
      if (spawnTimerRef.current > Math.max(22, 55 - speedRef.current * 6)) {
        spawn();
        spawnTimerRef.current = 0;
      }
      drops.current.forEach((d) => {
        d.y += speedRef.current;
      });

      const py = rect.height - 34;
      ctx.fillStyle = "#22d3c2";
      ctx.fillRect(player.current.x, py, player.current.w, player.current.h);
      ctx.fillStyle = "#0b0e11";
      ctx.fillRect(player.current.x + player.current.w / 2 - 9, py - 10, 18, 10);

      for (let i = drops.current.length - 1; i >= 0; i--) {
        const d = drops.current[i];
        drawTool(ctx, d);

        if (
          d.y + d.size >= py &&
          d.x + d.size > player.current.x &&
          d.x < player.current.x + player.current.w
        ) {
          drops.current.splice(i, 1);
          scoreRef.current++;
          setScore(scoreRef.current);
          if (scoreRef.current % 6 === 0) speedRef.current += 0.25;
          continue;
        }
        if (d.y > rect.height) {
          drops.current.splice(i, 1);
          livesRef.current--;
          setLives(livesRef.current);
          if (livesRef.current <= 0) {
            runningRef.current = false;
            if (scoreRef.current > bestRef.current) {
              bestRef.current = scoreRef.current;
              setBest(scoreRef.current);
              saveBest(scoreRef.current);
            }
            setButtonLabel("Play again");
            drawGameOver(rect);
            return;
          }
        }
      }
      rafRef.current = requestAnimationFrame(loop);
    }

    function moveToPointer(clientX: number) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left - player.current.w / 2;
      player.current.x = Math.max(0, Math.min(rect.width - player.current.w, x));
    }

    function handleKeydown(e: KeyboardEvent) {
      if (!runningRef.current || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (e.key === "ArrowLeft")
        player.current.x = Math.max(0, player.current.x - 34);
      if (e.key === "ArrowRight")
        player.current.x = Math.min(rect.width - player.current.w, player.current.x + 34);
    }
    function handleMouseMove(e: MouseEvent) {
      if (runningRef.current) moveToPointer(e.clientX);
    }
    function handleTouchMove(e: TouchEvent) {
      if (runningRef.current && e.touches[0]) moveToPointer(e.touches[0].clientX);
      e.preventDefault();
    }

    function start() {
      resize();
      reset();
      runningRef.current = true;
      setButtonLabel("Reset");
      rafRef.current = requestAnimationFrame(loop);
    }

    resize();
    reset();

    window.addEventListener("resize", resize);
    document.addEventListener("keydown", handleKeydown);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false });

    const button = buttonRef.current;
    button?.addEventListener("click", start);

    return () => {
      runningRef.current = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      document.removeEventListener("keydown", handleKeydown);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("touchmove", handleTouchMove);
      button?.removeEventListener("click", start);
    };
  }, []);

  return (
    <div className="bonus-wrap" id="bonus">
      <span className="bonus-tag pixel">{bonus.tag}</span>
      <div className="bonus-room">
        <div className="game-topbar">
          <span>{bonus.label}</span>
          <div className="game-stats">
            <span>
              SCORE <b>{score}</b>
            </span>
            <span>
              BEST <b>{best}</b>
            </span>
            <span>
              LIVES <b>{lives}</b>
            </span>
          </div>
        </div>
        <canvas id="gameCanvas" ref={canvasRef} />
        <div className="game-controls">
          <span className="hint">← → or drag / tap to move</span>
          <button id="gameBtn" ref={buttonRef}>
            {buttonLabel}
          </button>
        </div>
      </div>
      <p className="bonus-note">{bonus.note}</p>
    </div>
  );
}
