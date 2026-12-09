import React, { useEffect, useRef } from "react";
import { motion, useTransform, useSpring, useMotionValue } from "motion/react";

export default function CinematographerHeroCutout({ scrollProgress }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  // Subtle mouse tilt for depth
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 26, stiffness: 140 };
  const shiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), springConfig);
  const shiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-10, 10]), springConfig);

  useEffect(() => {
    const handleMove = (e) => {
      if (window.matchMedia("(pointer: coarse)").matches) return;
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  // Lightweight glowing particle dispersion along the left dissolve edge
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width || 400;
      canvas.height = rect.height || 600;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = [
      "rgba(0, 168, 107, 0.85)",  // Emerald glow
      "rgba(0, 74, 43, 0.9)",     // Deep emerald
      "rgba(171, 1, 1, 0.8)",     // Crimson red
      "rgba(220, 255, 240, 0.7)"  // Crisp spark
    ];

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width * 0.55 + canvas.width * 0.08,
      y: Math.random() * canvas.height * 0.85 + canvas.height * 0.08,
      r: Math.random() * 2.2 + 0.6,
      vx: -(Math.random() * 0.45 + 0.12),
      vy: (Math.random() - 0.55) * 0.35,
      alpha: Math.random() * 0.8 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.003;

        if (p.alpha <= 0 || p.x < 0 || p.y < 0 || p.y > canvas.height) {
          p.x = Math.random() * canvas.width * 0.38 + canvas.width * 0.22;
          p.y = Math.random() * canvas.height * 0.78 + canvas.height * 0.12;
          p.alpha = Math.random() * 0.8 + 0.2;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      animId = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const fallbackProgress = useMotionValue(0);
  const rawProgress = scrollProgress || fallbackProgress;
  const yParallax = useTransform(rawProgress, [0, 1], ["0%", "14%"]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[380px] sm:h-[460px] lg:h-full flex items-end justify-center lg:justify-end select-none overflow-hidden pointer-events-none"
    >
      <motion.div
        style={{ y: yParallax, x: shiftX }}
        className="relative w-full h-full flex items-end justify-center lg:justify-end"
      >
        {/* Glowing Emerald & Crimson Rim-Light Sphere Behind Portrait */}
        <div
          className="absolute right-[8%] top-[14%] w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] lg:w-[520px] lg:h-[520px] rounded-full pointer-events-none blur-2xl opacity-80"
          style={{
            background:
              "radial-gradient(circle at 60% 45%, rgba(0,168,107,0.34) 0%, rgba(0,74,43,0.42) 32%, rgba(171,1,1,0.22) 62%, transparent 78%)"
          }}
        />

        {/* Subtle Futuristic Orbital Rings */}
        <motion.svg
          viewBox="0 0 600 600"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 70, ease: "linear" }}
          className="absolute right-[4%] top-[8%] w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] lg:w-[620px] lg:h-[620px] opacity-30 pointer-events-none"
        >
          <circle
            cx="300"
            cy="300"
            r="230"
            fill="none"
            stroke="url(#heroOrbGrad)"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <ellipse
            cx="300"
            cy="300"
            r="275"
            rx="275"
            ry="185"
            transform="rotate(-24 300 300)"
            fill="none"
            stroke="url(#heroOrbGrad2)"
            strokeWidth="0.9"
          />
          <defs>
            <linearGradient id="heroOrbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00A86B" />
              <stop offset="50%" stopColor="#010302" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#AB0101" />
            </linearGradient>
            <linearGradient id="heroOrbGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#004A2B" />
              <stop offset="100%" stopColor="#AB0101" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Seamless Frameless Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: shiftY }}
          className="relative z-10 h-full w-full flex items-end justify-center lg:justify-end"
        >
          <img
            src="/images/sriman-portrait.jpg"
            alt="Sriman B. — Creative Technologist"
            loading="eager"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, black 38%, black 88%, transparent 100%), linear-gradient(to top, rgba(0,0,0,0.92) 0%, black 18%, black 86%, transparent 100%)",
              WebkitMaskComposite: "source-in",
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, black 38%, black 88%, transparent 100%), linear-gradient(to top, rgba(0,0,0,0.92) 0%, black 18%, black 86%, transparent 100%)",
              maskComposite: "intersect"
            }}
            className="h-[96%] lg:h-[94%] w-auto max-w-none object-contain object-bottom filter contrast-[1.04] brightness-[0.98]"
          />
        </motion.div>

        {/* Left-Edge Glowing Particle Dissolve Overlay */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full z-20 pointer-events-none"
        />
      </motion.div>
    </div>
  );
}
