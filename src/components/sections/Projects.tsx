import React from "react";
import { projects, Project } from "../../data/projects";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import { ArrowUpRight } from "lucide-react";
import { useTilt } from "../../hooks/useTilt";

const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const { ref, style, glowStyle, handlers } = useTilt(project.featured ? 6 : 8);

  return (
    <RevealOnScroll
      delay={index * 0.08}
      className={project.featured ? "md:col-span-2" : ""}
    >
      <div
        ref={ref}
        style={style}
        {...handlers}
        onClick={() => {
          if (project.link && project.link !== "#") {
            window.open(project.link, "_blank", "noopener,noreferrer");
          }
        }}
        className="tilt-card block cursor-pointer h-full relative overflow-hidden group"
      >
        {/* Tilt glow overlay — signature element */}
        <div
          style={glowStyle}
          className="absolute inset-0 pointer-events-none z-0 rounded-2xl"
        />

        <div className={`relative z-10 p-7 md:p-8 ${project.featured ? "md:flex md:gap-10 md:items-start" : ""}`}>
          <div className={`flex-1 space-y-4 ${project.featured ? "md:space-y-5" : ""}`}>
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-accent/60">
                  {project.subtitle}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-slate-100 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-shrink-0 mt-2"
                aria-label={`View ${project.title}`}
              >
                <ArrowUpRight
                  size={16}
                  className="text-slate-700 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                />
              </a>
            </div>

            {/* Problem → Solution flow */}
            <div className="space-y-3">
              <p className="text-[13px] text-slate-600 leading-relaxed">
                {project.problem}
              </p>
              <p className="text-[15px] text-slate-400 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Impact — visually highlighted */}
            <div className="flex items-center gap-2">
              <span className="text-accent-warm text-sm font-bold">↗</span>
              <span className="text-sm font-semibold text-slate-300">
                {project.impact}
              </span>
            </div>

            {/* Tech */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section-container">
      <SectionHeading
        label="Projects"
        title="Things I've shipped."
        subtitle="Not demos. Not tutorials. Products that solve real problems."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
