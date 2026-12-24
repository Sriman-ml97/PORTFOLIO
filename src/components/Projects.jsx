import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROJECTS } from "../data/projects";
import FloatingProjectCard from "./FloatingProjectCard";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Projects() {
  const containerRef = useRef(null);
  const deckRef = useRef(null);
  const masterTriggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activePhase, setActivePhase] = useState("frame"); // "frame" | "story"

  const jumpToProject = (index) => {
    const st = masterTriggerRef.current;
    if (!st) return;
    // Land inside the reading hold so both image and caption are fully visible
    const totalDuration = PROJECTS.length + 0.12;
    const targetProgress = Math.min(0.99, (index + 0.72) / totalDuration);
    const y = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const deck = deckRef.current;
      const slides = gsap.utils.toArray(".work-project-slide", containerRef.current);
      const total = slides.length;
      if (!deck || !total) return;

      // DESKTOP: ONE pinned viewport stage for ALL projects.
      // Every project replaces the previous one IN THE EXACT SAME PLACE:
      // 1) Image appears FIRST dead-center (unclip + grayscale -> color)
      // 2) Image glides RIGHT (even) or LEFT (odd) with counter-parallax
      // 3) Explanation panel slides into the opposite side (LEFT for even, RIGHT for odd)
      // 4) Hold to read -> fades/lifts out in place as the next project enters at center
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const stageInner = deck.querySelector(".work-stage-inner");
        const progressFill = deck.querySelector(".work-progress-fill");
        if (!stageInner) return;

        // Helper: exact pixel X offset that puts a slide's image frame dead-center inside stageInner
        const centerOffsetFor = (frame) => {
          const stageCenter = stageInner.clientWidth / 2;
          const frameCenter = frame.offsetLeft + frame.offsetWidth / 2;
          return stageCenter - frameCenter;
        };

        // Initial states for every stacked slide before timeline scrubs
        slides.forEach((slide, index) => {
          const imageOnRight = index % 2 === 0;
          const frame = slide.querySelector(".project-frame-wrapper");
          const clip = slide.querySelector(".project-image-clip");
          const img = slide.querySelector(".project-scrub-img");
          const details = slide.querySelector(".project-details-panel");
          const detailItems = slide.querySelectorAll(".detail-reveal");
          const ghostNum = slide.querySelector(".project-ghost-num");
          const glow = slide.querySelector(".project-stage-glow");

          gsap.set(slide, {
            autoAlpha: index === 0 ? 1 : 0,
            y: 0
          });

          if (frame) {
            gsap.set(frame, {
              x: () => centerOffsetFor(frame),
              y: index === 0 ? 40 : 48,
              scale: 1.07,
              force3D: true
            });
          }

          if (clip) {
            gsap.set(clip, { clipPath: "inset(7% 5% 7% 5%)" });
          }

          if (img) {
            gsap.set(img, {
              scale: 1.12,
              xPercent: imageOnRight ? -2.5 : 2.5,
              yPercent: 4,
              filter: "grayscale(100%) contrast(1.12) brightness(0.92)"
            });
          }

          if (details) {
            gsap.set(details, {
              autoAlpha: 0,
              x: imageOnRight ? -52 : 52,
              y: 0,
              force3D: true
            });
          }

          if (detailItems.length) {
            gsap.set(detailItems, {
              autoAlpha: 0,
              y: 22,
              force3D: true
            });
          }

          if (ghostNum) {
            gsap.set(ghostNum, {
              x: imageOnRight ? -36 : 36,
              y: 48,
              autoAlpha: 0.35
            });
          }

          if (glow) {
            gsap.set(glow, {
              x: imageOnRight ? -80 : 80,
              y: 32,
              scale: 0.9
            });
          }
        });

        // Master scrubbed timeline (each project spans 1.0 unit of timeline time)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: deck,
            start: "top top",
            end: () => `+=${total * 135}%`,
            pin: true,
            pinSpacing: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const raw = Math.min(total - 0.001, self.progress * (total + 0.12));
              const idx = Math.min(total - 1, Math.floor(raw));
              const local = raw - idx;
              const phase = local >= 0.34 ? "story" : "frame";
              setActiveIndex((prev) => (prev === idx ? prev : idx));
              setActivePhase((prev) => (prev === phase ? prev : phase));
            }
          }
        });

        masterTriggerRef.current = tl.scrollTrigger;

        // Global progress rail fill across all works
        if (progressFill) {
          tl.fromTo(
            progressFill,
            { scaleX: 0 },
            { scaleX: 1, ease: "none", duration: total },
            0
          );
        }

        slides.forEach((slide, index) => {
          const base = index;
          const isFirst = index === 0;
          const isLast = index === total - 1;
          const imageOnRight = index % 2 === 0;

          const frame = slide.querySelector(".project-frame-wrapper");
          const clip = slide.querySelector(".project-image-clip");
          const img = slide.querySelector(".project-scrub-img");
          const details = slide.querySelector(".project-details-panel");
          const detailItems = slide.querySelectorAll(".detail-reveal");
          const ghostNum = slide.querySelector(".project-ghost-num");
          const glow = slide.querySelector(".project-stage-glow");

          // PHASE 1: IMAGE APPEARS FIRST IN DEAD CENTER (right in the same place as the previous image)
          if (!isFirst) {
            tl.to(
              slide,
              {
                autoAlpha: 1,
                duration: 0.14,
                ease: "power2.out"
              },
              base - 0.04
            );
          }

          if (frame) {
            tl.to(
              frame,
              {
                y: 0,
                scale: 1.03,
                duration: 0.24,
                ease: "power2.out"
              },
              base
            );
          }

          if (clip) {
            tl.to(
              clip,
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.24,
                ease: "power2.out"
              },
              base
            );
          }

          if (img) {
            tl.to(
              img,
              {
                filter: "grayscale(0%) contrast(1) brightness(1)",
                yPercent: 0,
                duration: 0.26,
                ease: "power2.out"
              },
              base
            );
          }

          // Subtle background depth drift spanning this project's window
          if (glow) {
            tl.to(
              glow,
              {
                x: imageOnRight ? 24 : -24,
                y: -28,
                scale: 1.06,
                ease: "none",
                duration: 0.95
              },
              base
            );
          }

          if (ghostNum) {
            tl.to(
              ghostNum,
              {
                x: imageOnRight ? 26 : -26,
                y: -44,
                autoAlpha: 1,
                ease: "none",
                duration: 0.95
              },
              base
            );
          }

          // PHASE 2A: IMAGE PARALLAX-GLIDES RIGHT (even) OR LEFT (odd)
          if (frame) {
            tl.fromTo(
              frame,
              { x: () => centerOffsetFor(frame) },
              {
                x: 0,
                duration: 0.32,
                ease: "power3.inOut",
                immediateRender: false
              },
              base + 0.26
            );

            tl.to(
              frame,
              {
                scale: 1,
                duration: 0.32,
                ease: "power3.inOut"
              },
              base + 0.26
            );
          }

          // Inner image counter-parallax for optical depth
          if (img) {
            tl.to(
              img,
              {
                xPercent: 0,
                scale: 1,
                duration: 0.32,
                ease: "power3.inOut"
              },
              base + 0.26
            );
          }

          // PHASE 2B: CAPTION / EXPLANATION APPEARS LEFT (even) OR RIGHT (odd)
          if (details) {
            tl.to(
              details,
              {
                autoAlpha: 1,
                x: 0,
                duration: 0.22,
                ease: "power3.out"
              },
              base + 0.34
            );
          }

          if (detailItems.length) {
            tl.to(
              detailItems,
              {
                autoAlpha: 1,
                y: 0,
                stagger: 0.038,
                duration: 0.16,
                ease: "power2.out"
              },
              base + 0.36
            );
          }

          // PHASE 3: READING HOLD (~0.68 -> 0.86)

          // PHASE 4: IN-PLACE EXIT (except final project, which stays crisp until unpinning)
          if (!isLast) {
            if (frame) {
              tl.to(
                frame,
                {
                  y: -36,
                  scale: 0.96,
                  duration: 0.16,
                  ease: "power2.in"
                },
                base + 0.84
              );
            }

            if (details) {
              tl.to(
                details,
                {
                  y: -24,
                  duration: 0.16,
                  ease: "power2.in"
                },
                base + 0.84
              );
            }

            tl.to(
              slide,
              {
                autoAlpha: 0,
                duration: 0.16,
                ease: "power2.inOut"
              },
              base + 0.84
            );
          }
        });

        // Subtle final breathing pad at the very end so Project 03 holds cleanly before release
        tl.to({}, { duration: 0.12 });

        return () => {
          masterTriggerRef.current = null;
        };
      });

      // MOBILE / TABLET: Clean unpinned stacked parallax (image first, details below)
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        slides.forEach((slide) => {
          const frame = slide.querySelector(".project-frame-wrapper");
          const clip = slide.querySelector(".project-image-clip");
          const img = slide.querySelector(".project-scrub-img");
          const detailItems = slide.querySelectorAll(".detail-reveal");

          if (frame) {
            gsap.fromTo(
              frame,
              { y: 40, scale: 0.97 },
              {
                y: -16,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: slide,
                  start: "top 92%",
                  end: "bottom 20%",
                  scrub: 0.8
                }
              }
            );
          }

          if (clip && img) {
            gsap.fromTo(
              clip,
              { clipPath: "inset(6% 4% 6% 4%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                ease: "power2.out",
                scrollTrigger: {
                  trigger: frame,
                  start: "top 88%",
                  end: "top 48%",
                  scrub: 0.7
                }
              }
            );

            gsap.fromTo(
              img,
              { filter: "grayscale(100%) contrast(1.1)", scale: 1.08 },
              {
                filter: "grayscale(0%) contrast(1)",
                scale: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: frame,
                  start: "top 88%",
                  end: "top 45%",
                  scrub: 0.7
                }
              }
            );
          }

          if (detailItems.length) {
            gsap.fromTo(
              detailItems,
              { y: 24, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                stagger: 0.08,
                duration: 0.65,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: frame,
                  start: "center 68%",
                  once: true
                }
              }
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const activeNum = String(activeIndex + 1).padStart(2, "0");
  const totalStr = String(PROJECTS.length).padStart(2, "0");
  const nextLabel =
    activeIndex < PROJECTS.length - 1
      ? `Next → ${PROJECTS[activeIndex + 1].title}`
      : "Next → Robotics";

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative w-full pt-28 sm:pt-32 pb-12 lg:pb-0 bg-[#010302] text-[#F4F6F5] border-b border-white/10 overflow-x-clip"
    >
      {/* Hero Emerald-Black-Crimson Diagonal Gradient */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(0,74,43,0.45)_0%,rgba(3,40,22,0.52)_26%,rgba(1,3,2,0.9)_52%,rgba(87,1,0,0.48)_78%,rgba(171,1,1,0.38)_100%)]" />
      {/* Glowing Emerald & Crimson Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(0,168,107,0.22)_0%,rgba(3,40,22,0.14)_48%,transparent_72%)] blur-3xl animate-glow-float"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 -left-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(171,1,1,0.2)_0%,rgba(87,1,0,0.14)_48%,transparent_74%)] blur-3xl animate-glow-float-slow"
      />

      {/* Section Intro Header */}
      <div className="relative z-10 editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
          <div>
            <div className="editorial-kicker text-[#AB0101] mb-3">02 // SELECTED WORKS</div>
            <h2 className="font-sans font-black tracking-tight uppercase text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.92] text-white">
              THINGS I'VE BUILT.
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-mono text-xs sm:text-sm text-[#9DB2A8] mb-2">
              Scroll to cycle every build inside one pinned stage — frame first, story beside it, alternating sides.
            </p>
            <span className="font-mono text-[11px] text-[#00A86B] uppercase tracking-wider">
              {totalStr} Featured Builds · In-Place Parallax Deck
            </span>
          </div>
        </div>
      </div>

      {/* SINGLE PINNED DECK (All projects transition in this exact viewport spot on desktop) */}
      <div
        ref={deckRef}
        className="work-pinned-deck relative z-10 w-full lg:h-screen lg:min-h-[640px] flex items-center lg:pt-20 lg:pb-8"
      >
        <div className="editorial-container w-full">
          {/* Shared Stage Area — slides stack in-place on desktop, flow vertically on mobile */}
          <div className="work-stage-inner relative w-full flex flex-col lg:block lg:h-[min(68vh,580px)]">
            {PROJECTS.map((project, index) => (
              <FloatingProjectCard
                key={project.id}
                project={project}
                index={index}
                total={PROJECTS.length}
              />
            ))}
          </div>

          {/* Shared Desktop Progress Rail & Project Switcher */}
          <div className="hidden lg:flex items-center justify-between gap-6 mt-6 pt-3 border-t border-white/12 font-mono text-[10px] tracking-widest uppercase text-[#9DB2A8]">
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-white font-semibold">
                {activeNum} / {totalStr}
              </span>
              <span className="text-white/25">—</span>
              <span className={activePhase === "frame" ? "text-[#00A86B] font-semibold" : ""}>
                01 · Frame
              </span>
              <span className="text-white/25">/</span>
              <span className={activePhase === "story" ? "text-[#00A86B] font-semibold" : ""}>
                02 · Story
              </span>
            </div>

            {/* Continuous scrubbed progress rail */}
            <div className="relative flex-1 max-w-sm h-[2px] bg-white/12 overflow-hidden rounded-full">
              <div className="work-progress-fill absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#00A86B] to-[#AB0101] origin-left scale-x-0" />
            </div>

            {/* Interactive project jump buttons */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-1.5">
                {PROJECTS.map((project, i) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => jumpToProject(i)}
                    data-cursor-hover="true"
                    data-cursor-label={project.title}
                    aria-label={`Jump to ${project.title}`}
                    className={`px-2 py-0.5 rounded-xs border transition-colors ${
                      activeIndex === i
                        ? "bg-[#AB0101] text-white border-[#AB0101] font-semibold"
                        : "bg-transparent text-[#9DB2A8] border-white/15 hover:border-[#00A86B] hover:text-white"
                    }`}
                  >
                    {project.number}
                  </button>
                ))}
              </div>
              <span className="hidden xl:inline text-[#9DB2A8] min-w-[140px] text-right">
                {nextLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
