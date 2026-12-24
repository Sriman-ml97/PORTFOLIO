import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Layers, Cpu, Sparkles, Compass } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { PROJECT_HIGHLIGHTS } from "../data/projects";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

function ProjectHighlightCard({ item, index }) {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 22, stiffness: 180 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const isActual = item.imageType === "personal_actual";

  return (
    <article
      ref={cardRef}
      data-highlight-card={item.id}
      data-odd={index % 2 !== 0 ? "true" : "false"}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="highlight-scroll-card perspective-[1200px]"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative flex flex-col bg-[#02351E]/75 backdrop-blur-md border border-[#004A2B]/60 rounded-xs p-4 sm:p-5 hover:border-[#AB0101]/65 transition-all duration-300 shadow-lg hover:shadow-[0_22px_50px_rgba(0,168,107,0.18),0_0_24px_rgba(171,1,1,0.16)]"
      >
        {/* Image Frame with Scroll-Scrubbed Parallax & Color Reveal */}
        <div
          data-cursor-label={item.projectRef}
          className="cursor-target relative aspect-[16/9] overflow-hidden bg-[#050605] rounded-xs mb-5"
        >
          <img
            src={item.image}
            alt={`${item.projectRef} — ${item.title}`}
            loading="lazy"
            className={`highlight-scrub-img w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 ${
              isActual ? "object-contain bg-[#050605]" : "object-cover"
            }`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 pointer-events-none" />

          {/* Top Metadata Badges */}
          <div
            style={{ transform: "translateZ(26px)" }}
            className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 text-[10px] font-mono text-white/90 pointer-events-none"
          >
            <span className="px-2.5 py-1 rounded-xs bg-black/70 backdrop-blur-xs border border-white/15 flex items-center gap-2">
              <span className="text-[#AB0101] font-bold">ARCH // {item.index}</span>
              <span className="text-white/40">|</span>
              <span className="uppercase">{item.projectRef}</span>
            </span>
            <span className="px-2.5 py-1 rounded-xs bg-[#032816]/90 border border-[#00A86B]/40 text-white font-medium">
              {item.year}
            </span>
          </div>

          {/* Bottom Metric Pill */}
          <div
            style={{ transform: "translateZ(26px)" }}
            className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-mono text-white/90 pointer-events-none"
          >
            <span className="px-2.5 py-1 rounded-xs bg-black/70 backdrop-blur-xs border border-white/10 truncate">
              {item.highlightMetric}
            </span>
            <span className="shrink-0 px-2 py-0.5 rounded-xs bg-[#AB0101] text-white text-[9px] uppercase tracking-wider">
              {isActual ? "ACTUAL UI" : "CONCEPT"}
            </span>
          </div>
        </div>

        {/* Content & Architecture Breakdown */}
        <div className="flex flex-col gap-3.5 px-1">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#9DB2A8]">
            <span className="uppercase tracking-wider">{item.category}</span>
            <span className="text-[#00A86B] font-semibold">{item.projectRef}</span>
          </div>

          <h3 className="font-sans font-bold text-2xl text-white group-hover:text-[#00A86B] transition-colors leading-tight">
            {item.title}
          </h3>

          <p className="font-body text-[#9DB2A8] text-sm leading-relaxed">
            {item.summary}
          </p>

          {/* Scroll-Staggered Architecture Points */}
          <ul className="flex flex-col gap-2 py-3 border-y border-white/10">
            {item.architecturePoints.map((point, idx) => (
              <li
                key={idx}
                className="highlight-bullet flex items-start gap-2.5 text-xs font-body text-white/85"
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#AB0101] shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Tags & Repo Link */}
          <div className="flex items-center justify-between gap-3 pt-1 flex-wrap">
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[10px] font-mono bg-[#032816] border border-[#004A2B]/65 rounded-xs text-white/90"
                >
                  {tag}
                </span>
              ))}
            </div>

            {item.github && (
              <a
                href={item.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover="true"
                data-cursor-label="GitHub"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-white hover:text-[#00A86B] transition-colors group/link"
              >
                <GithubIcon size={14} />
                <span>Repo</span>
                <ArrowUpRight
                  size={13}
                  className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </article>
  );
}

export default function ProjectHighlights() {
  const sectionRef = useRef(null);

  const engineeringPillars = [
    { title: "AI Agent Safety", icon: Sparkles, detail: "YAML policy enforcement, allow/block gates, and human-in-the-loop approvals." },
    { title: "3D Orbital Tech", icon: Compass, detail: "CesiumJS satellite visualization and orbital conjunction analysis." },
    { title: "ROS 2 Autonomy", icon: Cpu, detail: "MVSIM physics, LIDAR navigation, and OpenAI-driven robot interaction." },
    { title: "Full-Stack Systems", icon: Layers, detail: "React, Next.js, TypeScript, FastAPI, PostgreSQL, and Docker." }
  ];

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // 1. Horizontal scroll-scrubbed architecture marquee
    const marqueeTrack = sectionRef.current?.querySelector(".highlight-marquee-track");
    if (marqueeTrack) {
      gsap.fromTo(
        marqueeTrack,
        { xPercent: 0 },
        {
          xPercent: -22,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        }
      );
    }

    // 2. Staggered card entrance + opposing column scroll parallax
    const cards = gsap.utils.toArray(".highlight-scroll-card", sectionRef.current);
    cards.forEach((card) => {
      const isOdd = card.getAttribute("data-odd") === "true";

      gsap.fromTo(
        card,
        {
          y: isOdd ? 75 : 40,
          opacity: 0,
          rotation: isOdd ? -1.2 : 1.2,
          scale: 0.96
        },
        {
          y: 0,
          opacity: 1,
          rotation: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            once: true
          }
        }
      );

      // Subtle continuous vertical parallax glide on desktop
      gsap.to(card, {
        y: isOdd ? -42 : -18,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1
        }
      });

      // Grayscale -> full-color scrub on image
      const img = card.querySelector(".highlight-scrub-img");
      if (img) {
        gsap.fromTo(
          img,
          { filter: "grayscale(100%) contrast(1.12)", scale: 1.08 },
          {
            filter: "grayscale(0%) contrast(1)",
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              end: "center 48%",
              scrub: 0.8
            }
          }
        );
      }

      // Staggered bullet reveal
      const bullets = card.querySelectorAll(".highlight-bullet");
      if (bullets.length) {
        gsap.fromTo(
          bullets,
          { x: -14, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 72%",
              once: true
            }
          }
        );
      }
    });

    // 3. Engineering pillars strip reveal
    const pillarCards = gsap.utils.toArray(".pillar-reveal-card", sectionRef.current);
    if (pillarCards.length) {
      gsap.fromTo(
        pillarCards,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".pillar-reveal-grid",
            start: "top 85%",
            once: true
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger && sectionRef.current?.contains(st.trigger)) {
          st.kill();
        }
      });
    };
  }, { scope: sectionRef });

  return (
    <section
      id="project-highlights"
      ref={sectionRef}
      className="relative w-full py-28 sm:py-36 bg-[#010302] text-[#F4F6F5] border-b border-white/10 overflow-hidden"
    >
      {/* Hero Emerald-Black-Crimson Diagonal Gradient */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(0,74,43,0.45)_0%,rgba(3,40,22,0.52)_26%,rgba(1,3,2,0.9)_52%,rgba(87,1,0,0.48)_78%,rgba(171,1,1,0.38)_100%)]" />
      {/* Ambient Emerald & Crimson Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-1/4 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(171,1,1,0.2)_0%,rgba(87,1,0,0.14)_48%,transparent_72%)] blur-3xl animate-glow-float"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-20 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(0,168,107,0.22)_0%,rgba(3,40,22,0.14)_48%,transparent_72%)] blur-3xl animate-glow-float-slow"
      />

      <div className="relative z-10 editorial-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8 mb-12">
          <div>
            <div className="editorial-kicker text-[#AB0101] mb-3">
              04 // SYSTEM ARCHITECTURE & HIGHLIGHTS
            </div>
            <h2 className="font-sans font-black tracking-tight uppercase text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.92] text-white">
              BUILT TO SHIP.
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-mono text-xs sm:text-sm text-[#9DB2A8] mb-2">
              Inside the architecture of each build—from AI agent policy engines and 3D orbital globes to ROS 2 autonomy.
            </p>
            <span className="font-mono text-[11px] text-[#00A86B]">
              SCROLL FOR PARALLAX DEEP DIVE · ARCHITECTURE NOTES
            </span>
          </div>
        </div>

        {/* Scroll-Scrubbed Engineering Marquee */}
        <div className="mb-14 overflow-hidden border-y border-[#004A2B]/60 py-3.5 bg-[#032816]/75 backdrop-blur-sm">
          <div className="highlight-marquee-track flex items-center gap-8 whitespace-nowrap font-mono text-xs tracking-widest uppercase text-[#9DB2A8] will-change-transform">
            {[
              "01 ACTION GUARDRAIL // FASTAPI + YAML",
              "02 ORBITALAI // CESIUMJS + NEXT.JS",
              "03 EXPENSER APP // WORKFLOW DESIGN",
              "04 GUIDE BOT // ROS 2 + MVSIM + OPENAI",
              "01 ACTION GUARDRAIL // FASTAPI + YAML",
              "02 ORBITALAI // CESIUMJS + NEXT.JS"
            ].map((label, i) => (
              <span key={i} className="inline-flex items-center gap-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#AB0101]" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Engineering Pillars Strip */}
        <div className="pillar-reveal-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {engineeringPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="pillar-reveal-card cursor-target p-5 bg-[#02351E]/75 backdrop-blur-md border border-[#004A2B]/60 hover:border-[#AB0101]/60 rounded-xs transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] text-[#AB0101] font-semibold">
                    0{idx + 1}
                  </span>
                  <Icon size={16} className="text-[#00A86B]" />
                </div>
                <h3 className="font-sans font-bold text-base text-white mb-1">
                  {pillar.title}
                </h3>
                <p className="font-body text-xs text-[#9DB2A8] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Staggered 2-Column Project Deep-Dive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-14 pt-2">
          {PROJECT_HIGHLIGHTS.map((item, index) => (
            <ProjectHighlightCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
