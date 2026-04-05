import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experiences } from "../../data/experience";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";

const ExperienceItem = ({ exp, index }: { exp: any; index: number }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <RevealOnScroll delay={index * 0.08}>
      <div
        onClick={() => setExpanded(!expanded)}
        className="group relative cursor-pointer"
      >
        {/* Left accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-800 group-hover:bg-accent/40 transition-colors duration-500" />

        <div className="pl-8 py-6">
          {/* Top row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-accent/60">
                {exp.type}
              </span>
              <span className="text-[10px] text-slate-700">•</span>
              <span className="text-[12px] text-slate-600 font-medium">
                {exp.period}
              </span>
            </div>
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-slate-700 text-xs hidden sm:block"
            >
              ▼
            </motion.span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold text-slate-200 group-hover:text-white transition-colors">
            {exp.role}
            <span className="text-slate-600 font-normal"> at </span>
            <span className="text-slate-300">{exp.company}</span>
          </h3>

          {/* Expandable detail */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="overflow-hidden"
              >
                <p className="text-slate-500 text-sm leading-relaxed mt-3 max-w-2xl">
                  {exp.description}
                </p>
                {exp.impact && (
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent/[0.06] border border-accent/10">
                    <span className="text-accent-warm text-sm font-bold">
                      {exp.impact}
                    </span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Peek text when collapsed */}
          {!expanded && (
            <p className="text-slate-600 text-sm mt-1 line-clamp-1">
              {exp.description}
            </p>
          )}
        </div>
      </div>
    </RevealOnScroll>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="section-container">
      <SectionHeading label="Experience" title="Where I’ve made an impact." />

      <div className="space-y-0">
        {experiences.map((exp, index) => (
          <ExperienceItem key={exp.company + exp.role} exp={exp} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Experience;
