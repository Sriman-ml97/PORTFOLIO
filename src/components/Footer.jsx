import React from "react";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./SocialIcons";
import { PERSONAL_INFO } from "../data/projects";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#010302] bg-[linear-gradient(135deg,rgba(0,74,43,0.38)_0%,rgba(1,3,2,0.95)_52%,rgba(87,1,0,0.38)_100%)] text-white/60 py-12 border-t border-white/10 font-mono text-xs">
      <div className="editorial-container flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Monogram & Studio Identity */}
        <div className="flex items-center gap-3">
          <span className="px-2 py-0.5 rounded-xs bg-[#AB0101] text-white font-bold text-[11px]">
            SB
          </span>
          <span className="font-sans font-bold text-sm text-white">
            {PERSONAL_INFO.name}
          </span>
          <span className="text-white/30">/</span>
          <span className="text-white/60">Creative Studio</span>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-5">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            data-cursor-hover="true"
            className="text-white/60 hover:text-white transition-colors"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            data-cursor-hover="true"
            className="text-white/60 hover:text-white transition-colors"
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href={PERSONAL_INFO.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            data-cursor-hover="true"
            className="text-white/60 hover:text-white transition-colors"
          >
            <InstagramIcon size={16} />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            data-cursor-hover="true"
            className="text-white/60 hover:text-white transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>

        {/* Studio Specs */}
        <div className="text-center md:text-right text-[11px] text-white/40">
          <div>© {currentYear} SRIMAN B. ALL RIGHTS RESERVED.</div>
          <div className="mt-1 text-white/50">
            Coimbatore, India · {PERSONAL_INFO.email}
          </div>
        </div>
      </div>
    </footer>
  );
}
