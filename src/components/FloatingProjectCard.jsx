import React from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

export default function FloatingProjectCard({ project, index, total }) {
  const isEven = index % 2 === 0;
  // Even (01, 03): image appears centered, glides RIGHT -> caption appears LEFT
  // Odd  (02, 04): image appears centered, glides LEFT  -> caption appears RIGHT
  const imageOnRight = isEven;
  const isActualScreenshot = project.imageType === "personal_actual";

  return (
    <article
      data-project-id={project.id}
      data-project-index={index}
      data-project-layout={imageOnRight ? "image-right" : "image-left"}
      style={{ zIndex: index + 1 }}
      className="work-project-slide relative w-full py-14 sm:py-20 lg:py-0 lg:absolute lg:inset-0 flex flex-col lg:block"
    >
      {/* Parallax Ambient Glow behind the active project */}
      <div
        aria-hidden="true"
        className={`project-stage-glow pointer-events-none hidden lg:block absolute top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-65 ${
          imageOnRight
            ? "right-[6%] bg-[radial-gradient(circle,rgba(16,185,129,0.22)_0%,rgba(14,165,233,0.1)_45%,transparent_72%)]"
            : "left-[6%] bg-[radial-gradient(circle,rgba(171,1,1,0.16)_0%,rgba(245,158,11,0.1)_48%,transparent_72%)]"
        }`}
      />

      {/* Oversized Background Ghost Numeral for Depth Parallax */}
      <div
        aria-hidden="true"
        className={`project-ghost-num pointer-events-none select-none hidden lg:block absolute -top-4 font-sans font-black text-[clamp(8rem,14vw,13rem)] leading-none tracking-tighter text-[#010302]/[0.05] z-0 ${
          imageOnRight ? "left-0" : "right-0"
        }`}
      >
        {project.number}
      </div>

      {/* 1. PROJECT IMAGE (Enters FIRST in dead center, then glides to its side) */}
      <div
        className={`project-frame-wrapper relative w-full order-1 lg:absolute lg:inset-y-0 lg:flex lg:items-center lg:w-[58%] z-20 ${
          imageOnRight ? "lg:right-0" : "lg:left-0"
        }`}
      >
        <div className="w-full relative">
          {/* Minimal Floating Label Row (no white/black matte box around image) */}
          <div className="flex items-center justify-between gap-3 px-0.5 pb-2.5 font-mono text-[10px] tracking-wider uppercase text-[#2B4237]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="hidden sm:inline text-[#010302]/25">|</span>
              <span className="hidden sm:inline truncate">{project.category}</span>
            </div>
            <span className="shrink-0 text-[9px] text-[#5C7368]">
              {isActualScreenshot ? "ACTUAL UI" : "CONCEPT VISUAL"}
            </span>
          </div>

          {/* Frameless Image Viewport — No white background, hover zoom, or dark hover curtain */}
          <div
            data-cursor-label={project.title}
            className={`cursor-target project-image-clip relative aspect-[16/9] overflow-hidden rounded-xs shadow-[0_24px_55px_-20px_rgba(1,3,2,0.38)] ${
              isActualScreenshot ? "bg-[#050605]" : "bg-transparent"
            }`}
          >
            <img
              src={project.image}
              alt={`${project.title} Preview`}
              data-cursor-label={project.title}
              loading="eager"
              decoding="async"
              className={`project-scrub-img w-full h-full will-change-transform ${
                isActualScreenshot ? "object-contain bg-[#050605]" : "object-cover"
              }`}
            />
          </div>
        </div>
      </div>

      {/* 2. PROJECT EXPLANATION (Reveals LEFT of image for even works, RIGHT for odd works) */}
      <div
        className={`project-details-panel relative w-full order-2 mt-8 lg:mt-0 lg:absolute lg:inset-y-0 lg:flex lg:items-center lg:w-[36.5%] z-10 ${
          imageOnRight ? "lg:left-0" : "lg:right-0"
        }`}
      >
        <div className="w-full flex flex-col gap-4 sm:gap-5">
          {/* Index / Category / Year */}
          <div className="detail-reveal flex items-center justify-between gap-2 font-mono text-[11px] sm:text-xs text-[#2B4237] border-b border-[#010302]/15 pb-3">
            <span className="text-[#AB0101] font-semibold tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#AB0101]" />
              PROJECT {project.number}
            </span>
            <span className="uppercase truncate">{project.category}</span>
            <span className="shrink-0">{project.year}</span>
          </div>

          {/* Title & Explanation */}
          <div className="detail-reveal">
            <h3 className="font-sans font-black text-3xl sm:text-4xl lg:text-[clamp(2rem,3.3vw,3.1rem)] leading-[0.98] text-[#010302] tracking-tight mb-3">
              {project.title}
            </h3>
            <p className="font-body text-[#2B4237] text-sm sm:text-[15px] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Metric / Highlight Line */}
          {project.metrics && (
            <div className="detail-reveal font-mono text-[11px] text-[#010302]/80 bg-[#F4F6F5]/80 border-l-2 border-[#AB0101] px-3 py-2 rounded-r-xs">
              {project.metrics}
            </div>
          )}

          {/* Technology Tags */}
          <div className="detail-reveal flex flex-wrap gap-1.5 sm:gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-[10px] sm:text-[11px] font-mono tracking-wide bg-[#F4F6F5] border border-[#010302]/15 rounded-xs text-[#010302]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Project Links / Actions */}
          <div className="detail-reveal flex items-center gap-5 pt-3 border-t border-[#010302]/15">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover="true"
                data-cursor-label="GitHub"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#010302] hover:text-[#AB0101] transition-colors group/link"
              >
                <GithubIcon size={16} />
                <span>Source Code</span>
                <ArrowUpRight
                  size={14}
                  className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                />
              </a>
            )}

            {project.liveDemo ? (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover="true"
                data-cursor-label="Live"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#AB0101] hover:underline"
              >
                <ExternalLink size={15} />
                <span>Live Deployment</span>
              </a>
            ) : (
              <span className="font-mono text-[11px] text-[#5C7368] italic">
                Internal Deployment
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Subtle divider between unpinned mobile cards */}
      {index < total - 1 && (
        <div
          aria-hidden="true"
          className="lg:hidden order-3 mt-14 h-px w-full bg-[#010302]/12"
        />
      )}
    </article>
  );
}
