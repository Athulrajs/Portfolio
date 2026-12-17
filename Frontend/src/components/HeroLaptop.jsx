import { useEffect, useRef, useState } from "react";
import { VscVscode } from "react-icons/vsc";
import {
  SiDjango,
  SiDocker,
  SiPython,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import { FaRedo, FaSyncAlt } from "react-icons/fa";
import LogoMark from "./LogoMark";

const TOOLS = [
  {
    id: "vscode",
    name: "VS Code",
    Icon: VscVscode,
    color: "#38bdf8",
    lightColor: "#0284c7",
    glow: "rgba(56, 189, 248, 0.28)",
  },
  {
    id: "react",
    name: "React JS",
    Icon: SiReact,
    color: "#22d3ee",
    lightColor: "#0891b2",
    glow: "rgba(34, 211, 238, 0.28)",
    spin: true,
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    Icon: SiTailwindcss,
    color: "#38bdf8",
    lightColor: "#0284c7",
    glow: "rgba(56, 189, 248, 0.26)",
  },
  {
    id: "docker",
    name: "Docker",
    Icon: SiDocker,
    color: "#60a5fa",
    lightColor: "#2563eb",
    glow: "rgba(96, 165, 250, 0.28)",
  },
  {
    id: "django",
    name: "Django",
    Icon: SiDjango,
    color: "#b1ff52",
    lightColor: "#4d7c0f",
    glow: "rgba(177, 255, 82, 0.28)",
  },
  {
    id: "python",
    name: "Python",
    Icon: SiPython,
    color: "#facc15",
    lightColor: "#ca8a04",
    glow: "rgba(250, 204, 21, 0.26)",
  },
];

const KEYBOARD_KEYS = Array.from({ length: 30 }, (_, index) => index);
const DEFAULT_ROTATION = { x: -10, y: -18 };

export default function HeroLaptop() {
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const laptopRef = useRef(null);
  const rotationRef = useRef({ ...DEFAULT_ROTATION });
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    baseX: DEFAULT_ROTATION.x,
    baseY: DEFAULT_ROTATION.y,
  });

  const applyRotation = (x, y) => {
    rotationRef.current = { x, y };
    if (laptopRef.current) {
      laptopRef.current.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TOOLS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!autoRotate || isDragging) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frameId;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      const nextX = DEFAULT_ROTATION.x + Math.sin(now / 1600) * 3.5;
      const nextY = rotationRef.current.y + dt * 16;
      applyRotation(nextX, nextY);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [autoRotate, isDragging]);

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      baseX: rotationRef.current.x,
      baseY: rotationRef.current.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (!dragRef.current.moved && Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
      setAutoRotate(false);
    }
    const nextX = Math.max(-35, Math.min(25, dragRef.current.baseX - dy * 0.35));
    const nextY = dragRef.current.baseY + dx * 0.45;
    applyRotation(nextX, nextY);
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const handleReset = () => {
    applyRotation(DEFAULT_ROTATION.x, DEFAULT_ROTATION.y);
    setAutoRotate(true);
  };

  return (
    <div className="flex flex-col items-center select-none">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        role="region"
        aria-label="Interactive 3D laptop displaying developer tools"
        className={`relative flex h-[320px] w-full max-w-[440px] touch-none items-center justify-center sm:h-[370px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ perspective: "1200px" }}
      >
        <div className="laptop-float" style={{ transformStyle: "preserve-3d" }}>
          <div
            ref={laptopRef}
            className="relative h-[205px] w-[290px] sm:h-[235px] sm:w-[350px]"
            style={{
              transformStyle: "preserve-3d",
              willChange: "transform",
              transform: `rotateX(${DEFAULT_ROTATION.x}deg) rotateY(${DEFAULT_ROTATION.y}deg)`,
            }}
          >
            {/* Laptop Screen Lid */}
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                transformStyle: "preserve-3d",
                transformOrigin: "bottom center",
                transform: "translateY(-24px) rotateX(8deg)",
              }}
            >
              {/* Front Screen Frame */}
              <div
                className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-zinc-700/80 bg-[#121614] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-3"
                style={{ backfaceVisibility: "hidden" }}
              >
                {/* Webcam */}
                <div className="mb-1.5 flex items-center justify-center">
                  <span className="size-1.5 rounded-full bg-zinc-700 ring-1 ring-zinc-500/40" />
                </div>

                {/* Tool Display */}
                <div className="flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-zinc-800 bg-[#0b0e0d] p-2.5 sm:p-3">
                  {/* Main Tools Grid */}
                  <div className="grid w-full grid-cols-3 gap-1.5 sm:gap-2">
                    {TOOLS.map((tool, index) => {
                      const isActive = index === activeIndex;
                      const Icon = tool.Icon;
                      return (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={() => {
                            if (!dragRef.current.moved) setActiveIndex(index);
                          }}
                          className={`laptop-tool-card group flex flex-col items-center justify-center rounded-lg border px-1.5 py-2 text-center transition-all duration-300 sm:py-2.5 ${
                            isActive
                              ? "is-active -translate-y-0.5 border-lime-300/70 bg-zinc-800/80"
                              : "border-zinc-800/90 bg-zinc-900/60 hover:border-zinc-600 hover:bg-zinc-800/60"
                          }`}
                          style={{
                            "--tool-color-dark": tool.color,
                            "--tool-color-light": tool.lightColor,
                            ...(isActive ? { boxShadow: `0 0 16px ${tool.glow}` } : {}),
                          }}
                        >
                          <Icon
                            className={`laptop-tool-icon text-lg transition-transform duration-300 sm:text-xl ${
                              tool.spin ? "laptop-spin" : ""
                            } ${isActive ? "scale-110" : "group-hover:scale-105"}`}
                            aria-hidden="true"
                          />
                          <span className="laptop-tool-name mt-1 text-[10px] font-semibold leading-tight text-zinc-100 sm:text-[11px]">
                            {tool.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Back of Laptop Lid (visible when rotated 180deg) */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-zinc-700/80 bg-gradient-to-br from-[#232825] via-[#151917] to-[#0f1210] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg) translateZ(3px)",
                }}
              >
                <div className="grid size-12 place-items-center rounded-2xl bg-lime-300 shadow-[0_0_24px_rgba(177,255,82,0.35)]">
                  <LogoMark className="size-8" />
                </div>
                <span className="mt-2.5 text-xs font-semibold tracking-widest text-zinc-400">
                  ATHUL.DEV
                </span>
              </div>
            </div>

            {/* Laptop Keyboard Base */}
            <div
              className="absolute top-full left-0 right-0 h-[150px] rounded-2xl border border-zinc-700/80 bg-gradient-to-b from-[#232825] via-[#181c1a] to-[#111412] p-3 shadow-[0_25px_50px_rgba(0,0,0,0.4)] sm:h-[175px]"
              style={{
                transformStyle: "preserve-3d",
                transformOrigin: "top center",
                transform: "translateY(-24px) rotateX(78deg)",
              }}
            >
              {/* Hinge bar */}
              <div className="mx-auto mb-2 h-1.5 w-2/3 rounded-full bg-black/60" />

              {/* Keyboard grid */}
              <div className="mx-auto grid max-w-[92%] grid-cols-10 gap-1 rounded-lg bg-black/40 p-2">
                {KEYBOARD_KEYS.map((key) => (
                  <span
                    key={key}
                    className="h-2.5 rounded-[2px] bg-zinc-600/45 sm:h-3"
                  />
                ))}
                <span className="col-span-2 h-2.5 rounded-[2px] bg-zinc-600/45 sm:h-3" />
                <span className="col-span-6 h-2.5 rounded-[2px] bg-lime-300/35 sm:h-3" />
                <span className="col-span-2 h-2.5 rounded-[2px] bg-zinc-600/45 sm:h-3" />
              </div>

              {/* Trackpad */}
              <div className="mx-auto mt-2.5 h-8 w-20 rounded-md border border-zinc-700/70 bg-zinc-800/50 sm:h-9 sm:w-24" />
            </div>
          </div>
        </div>
      </div>

      {/* Controls & Hint */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-muted">
        <span className="rounded-full border border-line bg-surface px-3 py-1">
          Drag to rotate 3D
        </span>
        <button
          type="button"
          onClick={() => setAutoRotate((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 transition-colors ${
            autoRotate
              ? "border-lime-300/40 bg-lime-300/15 text-lime-500"
              : "border-line bg-surface text-muted hover:text-primary"
          }`}
        >
          <FaSyncAlt className={autoRotate ? "laptop-spin" : ""} size={10} aria-hidden="true" />
          {autoRotate ? "Auto spin" : "Paused"}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-muted transition-colors hover:text-primary"
          aria-label="Reset laptop rotation"
        >
          <FaRedo size={10} aria-hidden="true" />
          Reset
        </button>
      </div>
    </div>
  );
}
