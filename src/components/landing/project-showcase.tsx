"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState, type CSSProperties } from "react";

export type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  tags: string[];
  href: string;
  logo: string;
  glow: string;
  preview?: string;
  previews?: string[];
  previewPosition?: string;
};

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <div className="landing-work-surface relative aspect-[16/10] overflow-hidden rounded-2xl" aria-hidden="true">
      {project.previews ? (
        <div className="landing-work-mobile-gallery absolute inset-0 flex items-start justify-center gap-4 overflow-hidden px-10 pt-6">
          {project.previews.map((preview) => (
            <div key={preview} className="landing-work-mobile-screen relative aspect-[9/16] h-[138%] shrink-0 overflow-hidden rounded-t-xl">
              <Image src={preview} alt="" fill sizes="220px" className="object-cover object-top" priority={priority} />
            </div>
          ))}
        </div>
      ) : project.preview ? (
        <Image
          src={project.preview}
          alt=""
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="landing-work-preview object-cover"
          style={{ objectPosition: project.previewPosition }}
          priority={priority}
        />
      ) : (
        <div className="landing-work-placeholder absolute inset-0 flex flex-col items-center justify-center gap-4">
          <Image src={project.logo} alt="" width={180} height={90} className="h-16 w-36 object-contain" />
          <span className="font-mono text-[0.65rem] text-white/30">Preview coming soon</span>
        </div>
      )}
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="flex min-w-0 flex-col">
      <p className="font-mono text-[0.7rem] text-white/35">{new URL(project.href).host}</p>
      <h3 className="mt-4 text-[clamp(2.7rem,4vw,4rem)] leading-[0.98] font-semibold tracking-[-0.05em] text-white [word-break:keep-all]">{project.name}</h3>
      <p className="mt-4 text-lg text-white/65">{project.category}</p>
      <p className="mt-7 max-w-md text-sm leading-[1.8] text-white/50">{project.description}</p>

      <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
        {project.features.slice(0, 2).map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-white/75">
            <span className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-white/35" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-5">
        <div className="flex flex-wrap gap-x-3 gap-y-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs text-white/40">#{tag}</span>
          ))}
        </div>
        <span className="landing-work-arrow flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white">
          <ArrowIcon className="size-5" />
        </span>
      </div>
    </div>
  );
}

function StaticProjects({ projects }: { projects: Project[] }) {
  return (
    <div className="mt-14 grid gap-x-5 gap-y-12 md:mt-20 lg:grid-cols-2">
      {projects.map((project) => (
        <a
          key={project.number}
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="landing-work-card group flex min-w-0 flex-col"
          style={{ "--work-glow": project.glow } as CSSProperties}
        >
          <div className="mb-3 flex items-center justify-between font-mono text-[0.7rem] text-white/35">
            <span>{project.number}</span>
            <span>{new URL(project.href).host}</span>
          </div>
          <ProjectVisual project={project} />
          <div className="mt-6 flex items-start justify-between gap-5">
            <div>
              <h3 className="text-[clamp(2rem,8vw,2.75rem)] leading-none font-semibold tracking-[-0.045em] text-white">{project.name}</h3>
              <p className="mt-2 text-base text-white/60">{project.category}</p>
            </div>
            <span className="landing-work-arrow flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white">
              <ArrowIcon className="size-5" />
            </span>
          </div>
          <p className="mt-5 text-sm leading-[1.75] text-white/50">{project.description}</p>
        </a>
      ))}
    </div>
  );
}

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextIndex = Math.min(projects.length - 1, Math.floor(progress * projects.length));
    setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
  });

  if (reduceMotion) return <StaticProjects projects={projects} />;

  return (
    <>
      <div ref={sectionRef} className="landing-project-scroll relative hidden lg:block" style={{ height: `${projects.length * 100}vh` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="mx-auto w-full max-w-7xl px-12">
            <div className="mb-10 flex items-end justify-between gap-10">
              <div>
                <p className="font-mono text-xs text-white/40">Our Work</p>
                <h2 className="landing-serif mt-4 text-[clamp(3.5rem,6vw,5.8rem)] leading-none tracking-[-0.02em]">Luma Products</h2>
              </div>
              <div className="flex w-[22rem] items-end justify-between gap-8 border-t border-white/10 pt-4">
                <p className="max-w-[16rem] text-sm leading-relaxed text-white/50">우리가 직접 기획하고, 만들고, 운영하는 서비스입니다.</p>
                <span className="shrink-0 font-mono text-[0.65rem] text-white/30">04 Projects</span>
              </div>
            </div>

            <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[0.7rem] text-white/35">
              <span>Selected projects</span>
              <span>{String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
            </div>

            <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)] items-center gap-14">
              <div className="landing-project-stage relative aspect-[16/10]">
                {projects.map((project, index) => {
                  const offset = index - activeIndex;
                  return (
                    <motion.a
                      key={project.number}
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-hidden={index !== activeIndex}
                      tabIndex={index === activeIndex ? 0 : -1}
                      className="landing-project-panel absolute inset-0 block"
                      style={{ "--work-glow": project.glow } as CSSProperties}
                      animate={{
                        opacity: offset === 0 ? 1 : 0,
                        x: offset === 0 ? 0 : offset < 0 ? -110 : 110,
                        rotateY: offset === 0 ? 0 : offset < 0 ? -16 : 16,
                        scale: offset === 0 ? 1 : 0.9,
                      }}
                      transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ProjectVisual project={project} priority={index === 0} />
                    </motion.a>
                  );
                })}
              </div>

              <div className="relative min-h-[31rem]">
                {projects.map((project, index) => {
                  const offset = index - activeIndex;
                  return (
                    <motion.div
                      key={project.number}
                      aria-hidden={index !== activeIndex}
                      className="absolute inset-0 flex flex-col justify-center"
                      animate={{ opacity: offset === 0 ? 1 : 0, y: offset === 0 ? 0 : offset < 0 ? -28 : 28 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <ProjectDetails project={project} />
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-4 gap-2" aria-hidden="true">
              {projects.map((project, index) => (
                <div key={project.number} className="h-px overflow-hidden bg-white/10">
                  <motion.div
                    className="h-full bg-white"
                    animate={{ scaleX: index <= activeIndex ? 1 : 0 }}
                    style={{ transformOrigin: "left" }}
                    transition={{ duration: 0.45 }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <StaticProjects projects={projects} />
      </div>
    </>
  );
}
