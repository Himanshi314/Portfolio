import React from "react";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";

interface ToolItem {
  name: string;
  level: "daily" | "frequent" | "explored";
}

const toolset: { category: string; tools: ToolItem[] }[] = [
  {
    category: "Languages & Frameworks",
    tools: [
      { name: "Python", level: "daily" },
      { name: "TypeScript", level: "daily" },
      { name: "React", level: "daily" },
      { name: "FastAPI", level: "frequent" },
      { name: "Node.js", level: "frequent" },
      { name: "C++", level: "explored" },
      { name: "Flutter", level: "explored" },
    ],
  },
  {
    category: "AI / ML",
    tools: [
      { name: "TensorFlow", level: "daily" },
      { name: "PyTorch", level: "frequent" },
      { name: "OpenCV", level: "frequent" },
      { name: "Scikit-learn", level: "daily" },
      { name: "YOLO", level: "frequent" },
      { name: "Whisper", level: "explored" },
    ],
  },
  {
    category: "Infrastructure",
    tools: [
      { name: "PostgreSQL", level: "daily" },
      { name: "Firebase", level: "frequent" },
      { name: "MongoDB", level: "frequent" },
      { name: "Docker", level: "explored" },
      { name: "Git", level: "daily" },
    ],
  },
];

const levelColor: Record<string, string> = {
  daily: "bg-accent/80",
  frequent: "bg-accent/40",
  explored: "bg-slate-700",
};

const levelLabel: Record<string, string> = {
  daily: "Daily driver",
  frequent: "Use frequently",
  explored: "Explored",
};

const Skills = () => {
  return (
    <section id="skills" className="section-container">
      <SectionHeading
        label="Toolkit"
        title="What I work with."

      />

      {/* Legend */}
      <RevealOnScroll>
        <div className="flex items-center gap-6 mb-12 text-[11px] text-slate-600">
          {Object.entries(levelLabel).map(([key, label]) => (
            <div key={key} className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${levelColor[key]}`} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
        {toolset.map((group, gi) => (
          <RevealOnScroll key={group.category} delay={gi * 0.1}>
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-accent/60 mb-5">
                {group.category}
              </h3>
              <div className="space-y-2.5">
                {group.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex items-center gap-3 py-1.5 hover:pl-2 transition-all duration-200"
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-transform duration-200 group-hover:scale-150 ${levelColor[tool.level]}`}
                    />
                    <span className="text-[15px] text-slate-400 group-hover:text-slate-200 transition-colors duration-200">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
};

export default Skills;
