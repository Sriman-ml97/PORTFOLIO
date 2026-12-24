import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ChevronDown, Play } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./SocialIcons";
import { PERSONAL_INFO } from "../data/projects";
import CinematographerHeroCutout from "./CinematographerHeroCutout";
import SplitFlapText from "./SplitFlapText";

export default function Hero({ onOpenReel }) {
  const containerRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Parallax scroll effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // Motion variants for staggered text reveals
  const titleContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2
      }
    }
  };

  const titleWordVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.7,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-[100dvh] lg:h-[100dvh] flex items-center justify-center overflow-hidden bg-[#010302] text-[#F4F6F5]"
    >
      {/* Background Video with Subtle Parallax */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 w-full h-[120%] -top-[10%] pointer-events-none z-0"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={PERSONAL_INFO.heroPoster}
          onLoadedData={() => setVideoLoaded(true)}
          onError={() => setVideoFailed(true)}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? "opacity-75" : "opacity-0"
          }`}
        >
          <source src={PERSONAL_INFO.heroVideo} type="video/mp4" />
        </video>

        {/* Video Poster Fallback if video is loading or unsupported */}
        {(!videoLoaded || videoFailed) && (
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center opacity-70"
            style={{ backgroundImage: `url(${PERSONAL_INFO.heroPoster})` }}
          />
        )}

        {/* Dark Cinematic Vignette & Emerald-Black-Crimson Diagonal Gradient */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,74,43,0.72)_0%,rgba(3,40,22,0.78)_26%,rgba(1,3,2,0.86)_52%,rgba(87,1,0,0.78)_78%,rgba(171,1,1,0.68)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(1,3,2,0.72)_88%)]" />

        {/* Subtle Anamorphic Light Leak Optical Texture */}
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-screen opacity-15 pointer-events-none"
          style={{ backgroundImage: "url('/images/textures/anamorphic-light-leak.jpg')" }}
        />
      </motion.div>

      {/* Full-Height Frameless Right-Side Portrait Layer (Desktop) */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[56%] z-10 pointer-events-none">
        <CinematographerHeroCutout scrollProgress={scrollYProgress} />
      </div>

      {/* Hero Content Overlay */}
      <motion.div
        style={{ y: yContent, opacity: opacityContent }}
        className="relative z-20 editorial-container w-full h-full pt-20 lg:pt-24 pb-6 lg:pb-8 flex flex-col justify-between min-h-[100dvh] lg:min-h-0"
      >
        {/* Top Header Label */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 border-b border-white/15 pb-3 lg:pb-4 lg:max-w-[54%]">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#AB0101]" />
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-white/85">
              {PERSONAL_INFO.role}
            </span>
          </div>

          <div className="font-mono text-[11px] text-white/50 tracking-widest uppercase flex items-center gap-4">
            <span>SRIMAN B. STUDIO // 2026</span>
            <span className="hidden md:inline text-white/20">|</span>
            <span className="hidden md:inline">{PERSONAL_INFO.location}</span>
          </div>
        </div>

        {/* Central Kinetic Typography & Mobile Portrait */}
        <div className="my-auto py-4 lg:py-2 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Column: Name, Tagline & Actions */}
            <div className="lg:col-span-7 flex flex-col justify-center z-20">
              {/* Main Name Header */}
              <motion.div
                variants={titleContainerVariants}
                initial="hidden"
                animate="visible"
                className="overflow-hidden mb-3"
              >
                <div className="overflow-hidden">
                  <motion.h1
                    variants={titleWordVariants}
                    className="font-sans font-black tracking-tighter text-white uppercase text-[clamp(2.5rem,6.2vw,5.75rem)] leading-[0.9] select-none drop-shadow-[0_0_28px_rgba(0,168,107,0.22)]"
                  >
                    {PERSONAL_INFO.name}
                  </motion.h1>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div aria-label={PERSONAL_INFO.tagline} className="max-w-full overflow-x-clip py-1">
                  <SplitFlapText
                    words={["IDEAS INTO", "EXPERIENCES."]}
                    flipDuration={0.08}
                    stagger={0.06}
                    cycleDelay={2400}
                    charset="alphanumeric"
                    flipsPerChar={8}
                    order="left"
                    align="left"
                    tileStyle="board"
                    tileColor="#111827"
                    textColor="#f8fafc"
                    glare={0}
                    depth={0.5}
                    tileRadius={8}
                    gap={6}
                    fontSize="clamp(20px, 3vw, 46px)"
                    loop
                    padTo={12}
                    intro
                  />
                </div>
                
                {/* Supporting Text: FULL STACK × AI × ROBOTICS × VISUAL STORYTELLING */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-4 flex items-center gap-2 flex-wrap"
                >
                  <span className="relative overflow-hidden inline-block px-3 py-1 text-[11px] font-mono tracking-widest bg-[#032816]/90 text-white/95 border border-[#00A86B]/45 rounded-xs shadow-[0_0_18px_rgba(0,168,107,0.22)]">
                    <span className="relative z-10">{PERSONAL_INFO.supportingText}</span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-hero-shimmer"
                    />
                  </span>
                </motion.div>

                {/* Reel Quick-Play Action */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-6">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onOpenReel({
                      title: "Sriman B. — Cinematic Showreel",
                      category: "SHOWREEL",
                      videoSrc: PERSONAL_INFO.heroVideo,
                      thumbnail: PERSONAL_INFO.heroPoster,
                      specs: "4K UHD · 24fps · Color Grading & Systems",
                      role: "Creative Technologist / Filmmaker"
                    })}
                    data-cursor-hover="true"
                    className="group relative overflow-hidden flex items-center gap-4 px-5 py-2.5 rounded-xs border border-[#00A86B]/55 bg-[#010302]/85 hover:bg-[#AB0101] hover:border-[#AB0101] transition-all duration-300 shadow-[0_0_25px_rgba(0,168,107,0.2)] hover:shadow-[0_0_30px_rgba(171,1,1,0.45)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-hero-shimmer"
                    />
                    <div className="relative z-10 w-8 h-8 rounded-full bg-white text-[#010302] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play size={14} className="ml-0.5 fill-current" />
                    </div>
                    <div className="relative z-10 text-left font-mono">
                      <div className="text-xs uppercase font-semibold text-white tracking-wider">
                        Watch Showreel
                      </div>
                      <div className="text-[10px] text-[#9DB2A8] group-hover:text-white/85">
                        Systems & Visual Narrative
                      </div>
                    </div>
                  </motion.button>
                </div>
              </motion.div>
            </div>

            {/* Mobile Portrait Fallback */}
            <div className="lg:hidden relative flex items-center justify-center">
              <CinematographerHeroCutout scrollProgress={scrollYProgress} />
            </div>
          </div>
        </div>

        {/* Bottom Hero Bar / Scroll Indicator */}
        <motion.div
          variants={subtitleVariants}
          initial="hidden"
          animate="visible"
          className="pt-4 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-white/70 lg:max-w-[54%]"
        >
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#AB0101] animate-pulse" />
              <span>NOW EXPLORING: ROS 2 + AI AGENTS &amp; VISUAL STORYTELLING</span>
            </div>
            <div className="flex items-center gap-3 sm:pl-4 sm:border-l border-white/15">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                data-cursor-hover="true"
                className="text-white/70 hover:text-white transition-colors"
              >
                <GithubIcon size={15} />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-cursor-hover="true"
                className="text-white/70 hover:text-white transition-colors"
              >
                <LinkedinIcon size={15} />
              </a>
              <a
                href={PERSONAL_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                data-cursor-hover="true"
                className="text-white/70 hover:text-white transition-colors"
              >
                <InstagramIcon size={15} />
              </a>
            </div>
          </div>

          <a
            href="#about"
            data-cursor-hover="true"
            className="inline-flex items-center gap-2 text-white/85 hover:text-white transition-colors group"
          >
            <span className="tracking-widest uppercase text-[11px]">SCROLL TO EXPLORE</span>
            <ChevronDown size={16} className="group-hover:translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
