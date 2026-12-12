import React, { useRef } from "react";
import { motion } from "motion/react";
import { 
  ArrowUpRight
} from "lucide-react";
import { Project } from "../types";
import { IS_DESKTOP_POINTER } from "../utils/device";
import { 
  playKineticWhoosh, 
  playAirDisplacement, 
  playTactileLensClick 
} from "../utils/sound";
import projectBg from "../project-bg.webp";
import worksImg from "../works-title.webp";
import selectedProjectsImg from "../selected-projects.webp";
import farinaCoverImg from "../farina-card.webp";
import farinaVideo from "../farina-preview.mp4";
import lawCardImg from "../law-card.webp";
import lawSiteVid from "../law-preview.mp4";
import salletImg from "../sallet-card.webp";
import salletVideo from "../sallet-preview.mp4";

const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "FARINA & FUOCO",
    category: "Artisanal Pizzeria & Digital Experience",
    year: "2026",
    image: farinaCoverImg,
    video: farinaVideo,
    tags: ["BRAND IDENTITY", "REACT & FRAMER", "E-COMMERCE"],
    link: "https://farina-fuoco.ai.studio/"
  },
  {
    id: "proj-2",
    title: "CARTER LEGAL",
    category: "Corporate & Commercial Law Firm",
    year: "2026",
    image: lawCardImg,
    video: lawSiteVid,
    tags: ["LEGAL ARCHITECTURE", "EDITORIAL DESIGN", "WEB EXPERIENCE"],
    link: "https://carter-legals.vercel.app/"
  },
  {
    id: "proj-3",
    title: "SALLET AL SAYAD",
    category: "Culinary & Seafood Dining Experience",
    year: "2026",
    image: salletImg,
    video: salletVideo,
    tags: ["SEAFOOD CUISINE", "WEB EXPERIENCE", "INTERACTIVE MENU"],
    link: "https://navodith07-design.github.io/sallet-al-sayad-live/"
  }
];

interface ProjectCardProps {
  project: Project;
  idx: number;
  total: number;
}

const CinematicProjectCard: React.FC<ProjectCardProps> = React.memo(({ project, idx, total }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = React.useState(false);

  const handleMouseEnter = () => {
    if (!IS_DESKTOP_POINTER) return;
    setIsHovered(true);
    playKineticWhoosh('in', 0.22);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  };

  const handleMouseLeave = () => {
    if (!IS_DESKTOP_POINTER) return;
    setIsHovered(false);
    playKineticWhoosh('out', 0.12);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleClick = () => {
    playTactileLensClick(0.28);
  };

  return (
    <div
      style={{
        top: `calc(max(4.5rem, calc((100vh - 490px) / 2)) + ${idx * 22}px)`,
        zIndex: idx + 10,
      }}
      className="sticky w-full max-w-xl md:max-w-2xl lg:max-w-[700px] mx-auto mb-24 sm:mb-32 md:mb-40 last:mb-0"
    >
      <motion.a
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        href={project.link}
        target={project.link?.startsWith("http") ? "_blank" : undefined}
        rel={project.link?.startsWith("http") ? "noopener noreferrer" : undefined}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group relative flex flex-col rounded-2xl sm:rounded-3xl bg-neutral-900/85 hover:bg-neutral-900/95 backdrop-blur-2xl border border-white/20 hover:border-white/50 transition-all duration-300 ease-out shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_28px_70px_0_rgba(0,0,0,0.95),inset_0_1px_2px_0_rgba(255,255,255,0.45)] hover:scale-[1.01] overflow-hidden cursor-pointer transform-gpu"
      >
        {/* Specular Liquid Glass Top Rim Light & Prismatic Highlights */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none z-30" />
        <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-white/10 via-white/80 to-white/10 pointer-events-none z-30" />

        {/* Ambient Liquid Sheen Overlay with Refraction Angles */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.12] via-white/[0.03] to-transparent pointer-events-none z-20 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Subtle Liquid Prismatic Glow Flare */}
        <div className="absolute -top-24 -right-24 w-52 h-52 bg-white/15 rounded-full blur-3xl group-hover:scale-150 group-hover:bg-amber-300/15 transition-all duration-500 pointer-events-none" />

        {/* ========================================================================= */}
        {/* MEDIA FRAME (Layered Video + Cover Image + Glass Overlays)                */}
        {/* ========================================================================= */}
        <div className="relative w-[calc(100%-14px)] sm:w-[calc(100%-20px)] mx-auto mt-2 sm:mt-2.5 aspect-[16/9] max-h-[250px] sm:max-h-[290px] overflow-hidden rounded-xl sm:rounded-2xl bg-black/70 border border-white/10 shadow-inner z-10">
          
          {/* BOTTOM LAYER: Video Player (Instant Preload & Zero Latency Playback) */}
          {/* Hover preview videos are a desktop-only effect: on touch devices there is no hover,
              so the <video> is not rendered at all and its file is never downloaded. */}
          {project.video && IS_DESKTOP_POINTER ? (
            <video
              ref={videoRef}
              src={project.video}
              muted
              loop
              playsInline
              preload="metadata"
              className={`absolute inset-0 w-full h-full object-cover z-0 pointer-events-none transition-opacity duration-300 ${
                isHovered ? "opacity-100" : "opacity-0"
              }`}
            />
          ) : (
            <div className="absolute inset-0 bg-black/80 z-0" />
          )}

          {/* MIDDLE LAYER: Static Cover Image */}
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover z-10 transition-all duration-300 ease-out pointer-events-none select-none ${
              project.video && IS_DESKTOP_POINTER && isHovered ? "opacity-0 scale-105" : "opacity-100 scale-100"
            }`}
            referrerPolicy="no-referrer"
          />

          {/* Ambient Dark Gradient for Legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-300 z-15 pointer-events-none" />

          {/* TOP LAYER: Liquid Glass Index Badge */}
          <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 z-30 pointer-events-none">
            <span className="font-mono font-bold text-[9px] sm:text-[10px] text-amber-300 bg-black/60 backdrop-blur-md border border-white/25 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)]">
              0{idx + 1} / 0{total}
            </span>
          </div>

          {/* TOP LAYER: Liquid Glass Floating Action Button (Arrow) */}
          <div 
            onMouseEnter={(e) => {
              e.stopPropagation();
              playAirDisplacement(0.16);
            }}
            className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/35 text-white flex items-center justify-center font-bold text-xs sm:text-sm shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.3)] group-hover:bg-amber-400 group-hover:text-black group-hover:rotate-45 transition-all duration-300 z-30"
          >
            <ArrowUpRight size={15} />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TOP LAYER: Content UI Layer (Title, Category, Tags)                       */}
        {/* ========================================================================= */}
        <div className="p-4 sm:p-5 sm:px-6 flex flex-col gap-1.5 sm:gap-2 relative z-30">
          <div className="flex items-center justify-between text-white/55 font-mono text-[10px] sm:text-[11px]">
            <span className="uppercase tracking-wider truncate">{project.category}</span>
            <span className="shrink-0 text-white/40">{project.year}</span>
          </div>

          <h3 className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-white group-hover:text-amber-300 transition-colors tracking-tight">
            {project.title}
          </h3>

          {/* Frosted Glass Tag Pills */}
          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    playAirDisplacement(0.11);
                  }}
                  className="font-mono text-[9px] sm:text-[10px] bg-white/[0.08] hover:bg-white/[0.18] backdrop-blur-md border border-white/20 hover:border-white/40 text-white/90 hover:text-white px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-md shadow-[0_2px_8px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.15)] transition-all duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.a>
    </div>
  );
});

function ProjectsComponent() {
  return (
    <section id="projects-section" className="relative w-full z-10 bg-transparent overflow-x-clip">
      {/* Anchor for navigation links */}
      <div id="works" className="absolute -top-20 left-0 pointer-events-none" />

      {/* ========================================================================= */}
      {/* 1. THE PINNED BACKGROUND (Sticky to the screen)                           */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 w-full h-full -z-10">
        <div className="sticky top-0 w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]">
          
          {/* Layer 1: Textured Background Image */}
          <img
            src={projectBg}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-80 select-none pointer-events-none filter brightness-95 contrast-105"
          />

          {/* Atmospheric Radial Gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-transparent to-[#0a0a0a]/90 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.65)_100%)] pointer-events-none" />
          
          {/* Soft Red Atmosphere Glow */}
          <div className="absolute w-[60%] max-w-2xl h-[220px] bg-red-600/15 rounded-full blur-[90px] pointer-events-none" />

          {/* Graphic Typography: WORKS & Selected Projects with Cinematic Entry Motion */}
          <div className="relative w-full max-w-5xl px-4 sm:px-6 flex flex-col items-center justify-center my-auto">
            {/* WORKS large backdrop typography (Scales up & fades in) */}
            <motion.img
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              src={worksImg}
              alt="Works"
              className="relative z-10 w-[80vw] max-w-5xl select-none pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.95)]"
            />

            {/* Selected Projects red cursive text (Slides in with slight tilt) */}
            <motion.img
              initial={{ opacity: 0, scale: 0.85, y: 30, rotate: -3 }}
              whileInView={{ opacity: 1, scale: 1, y: 38, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.9,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              src={selectedProjectsImg}
              alt="Selected"
              className="absolute z-20 w-[40vw] max-w-xl select-none pointer-events-none drop-shadow-[0_6px_25px_rgba(249,43,43,0.5)]"
            />
          </div>

          {/* Bottom Hint */}
          <div className="absolute bottom-8 sm:bottom-12 flex flex-col items-center gap-1 pointer-events-none">
            <span className="font-mono text-[9px] sm:text-[10px] text-white/40 tracking-[0.2em] uppercase">
              SCROLL TO REVEAL WORKS
            </span>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. THE SCROLLING CARDS OVERLAY                                            */}
      {/* ========================================================================= */}
      <div className="relative z-20 w-full flex flex-col justify-end overflow-x-clip">
        {/* Spacer to reveal the pinned background first */}
        <div className="w-full h-screen bg-transparent pointer-events-none"></div>

        {/* Single-Column Sticky Stack Container */}
        <div className="w-full min-h-screen bg-transparent relative z-30 pt-12 pb-32 px-4 sm:px-8 md:px-12">
          <div className="max-w-4xl mx-auto">
            
            {/* Single Column Sticky Scroll Stack */}
            <div className="flex flex-col items-center w-full">
              {PROJECTS.map((project, idx) => (
                <CinematicProjectCard 
                  key={project.id} 
                  project={project} 
                  idx={idx} 
                  total={PROJECTS.length} 
                />
              ))}
            </div>

            {/* Simple Bottom Archive Note */}
            <div 
              className="flex items-center justify-between w-full pt-16 border-t border-white/10 font-mono text-[10px] text-white/35 hover:text-white/60 transition-colors uppercase tracking-widest mt-16 cursor-default"
            >
              <span>INDEX // 03 PROJECTS</span>
              <span>NAVODITH © 2026</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(ProjectsComponent);
