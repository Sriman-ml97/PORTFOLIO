import React, { useState, useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import TargetCursor from "./components/TargetCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Robotics from "./components/Robotics";
import VisualStories from "./components/VisualStories";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import VideoModal from "./components/VideoModal";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function App() {
  const mainRef = useRef(null);
  const [modalVideo, setModalVideo] = useState({ isOpen: false, data: null });

  // Smooth global scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  const handleOpenVideo = (videoData) => {
    setModalVideo({ isOpen: true, data: videoData });
  };

  const handleCloseVideo = () => {
    setModalVideo({ isOpen: false, data: null });
  };

  // GSAP ScrollTrigger Global Enhancements
  useGSAP(() => {
    // Avoid running heavy animations if user prefers reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Smooth subtle section separator & heading reveals
    const sections = gsap.utils.toArray("section");
    sections.forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec,
        start: "top 85%",
        onEnter: () => sec.classList.add("section-entered"),
        once: true
      });

      const headings = sec.querySelectorAll("h2, .editorial-kicker");
      if (headings.length && sec.id !== "hero") {
        gsap.fromTo(
          headings,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sec,
              start: "top 82%",
              once: true
            }
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, { scope: mainRef });

  return (
    <div ref={mainRef} className="relative min-h-screen bg-[#F4F6F5] text-[#010302] selection:bg-[#AB0101] selection:text-[#F4F6F5]">
      {/* Glowing Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-gradient-to-r from-[#00A86B] via-[#D4AF37] to-[#AB0101] shadow-[0_0_12px_rgba(0,168,107,0.65)] pointer-events-none"
      />
      {/* Film Grain Subtle Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Target Reticle Cursor */}
      <TargetCursor
        targetSelector="a, button, input, textarea, img, [data-cursor-hover='true'], .cursor-target"
        spinDuration={2}
        hoverDuration={0.2}
        size={36}
        cornerSize={12}
        thickness={3}
        padding={4}
        dotSize={4}
        cursorColor="#ffffff"
        cursorColorOnTarget="#ffffff"
        blendMode="difference"
        parallaxOn
        matchRadius
        showLabel
        clickEffect
        hideDefaultCursor
      />

      {/* Global Minimal Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        {/* Cinematic Hero */}
        <Hero onOpenReel={handleOpenVideo} />

        {/* Editorial About */}
        <About />

        {/* Full-Stack Projects */}
        <Projects />

        {/* Autonomous Guide Robot Showcase */}
        <Robotics />

        {/* Visual Stories & Cinematography Gallery */}
        <VisualStories onOpenVideo={handleOpenVideo} />

        {/* Contact & Transmission Form */}
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer />

      {/* Video Playback Modal Overlay */}
      <VideoModal
        isOpen={modalVideo.isOpen}
        onClose={handleCloseVideo}
        videoData={modalVideo.data}
      />
    </div>
  );
}
