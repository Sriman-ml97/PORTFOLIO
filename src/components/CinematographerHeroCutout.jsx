import React, { useRef } from "react";
import { motion, useTransform, useSpring, useMotionValue } from "motion/react";

export default function CinematographerHeroCutout({ scrollProgress }) {
  const containerRef = useRef(null);

  // Mouse tilt tracking for subtle interactive depth
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 160 };
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e) => {
    if (!containerRef.current || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Scroll parallax effect
  const fallbackProgress = useMotionValue(0);
  const rawProgress = scrollProgress || fallbackProgress;
  const yParallax = useTransform(rawProgress, [0, 1], ["0%", "22%"]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-md mx-auto h-[360px] sm:h-[420px] lg:h-[clamp(360px,56vh,540px)] flex items-end justify-center select-none perspective-[1200px]"
    >
      {/* 3D Preserved Layered Space */}
      <motion.div
        style={{
          y: yParallax,
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: "preserve-3d"
        }}
        className="relative w-full h-full flex items-end justify-center"
      >
        {/* ========================================================= */}
        {/* BACKGROUND LAYER: EDITORIAL VIEWFINDER FRAME (Z: -60px)   */}
        {/* ========================================================= */}
        {/* ========================================================= */}
        {/* AMBIENT LIGHTING / SOFT RIM GLOW BACKDROP                 */}
        {/* ========================================================= */}
        <div className="absolute bottom-6 w-3/4 h-3/4 rounded-full bg-[radial-gradient(circle,rgba(0,74,43,0.32)_0%,rgba(171,1,1,0.18)_50%,transparent_72%)] blur-2xl pointer-events-none" />

        {/* ========================================================= */}
        {/* HERO PORTRAIT (NO FRAME)                                  */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 70,
            damping: 18,
            delay: 0.35
          }}
          className="relative z-10 w-full h-[94%] flex items-end justify-center"
        >
          {/* Subtle Ambient Breathing / Floating Movement */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 5.5,
              ease: "easeInOut"
            }}
            className="relative w-full h-full flex items-end justify-center"
          >
            <img
              src="/images/sriman-portrait.jpg"
              alt="Sriman B. — Cinematographer & Creative Technologist"
              loading="eager"
              style={{
                WebkitMaskImage: "radial-gradient(ellipse 72% 84% at 50% 48%, black 55%, transparent 100%)",
                maskImage: "radial-gradient(ellipse 72% 84% at 50% 48%, black 55%, transparent 100%)"
              }}
              className="max-w-full max-h-full object-contain filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)] transition-all duration-300"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
