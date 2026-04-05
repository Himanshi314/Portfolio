import React from "react";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";

const About = () => {
  return (
    <section id="about" className="section-container">
      <SectionHeading
        label="About"
        title="Ideas, Executed."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        {/* Bio — takes 7 cols */}
        <RevealOnScroll className="md:col-span-7">
          <div className="space-y-5">
            <p className="text-slate-300 leading-relaxed text-[17px]">
              I don't just train models — I ship them. Every project I take on
              starts with a real problem and ends with something people can
              actually use.
            </p>
            <p className="text-slate-500 leading-relaxed">
              I founded{" "}
              <span className="text-slate-300 font-medium">ORIVO</span> to
              connect students, startups, and investors through a platform that
              understands the ecosystem. Previously shipped ML systems for
              financial analysis, computer vision, and NLP.
            </p>
            <p className="text-slate-500 leading-relaxed">
              Beyond development, I’ve led teams, conducted technical workshops, and actively participated in hackathons and research-oriented work, continuously improving my problem-solving and technical skills.
            </p>
          </div>
        </RevealOnScroll>

        {/* Highlight card — takes 5 cols, dominant */}
        <RevealOnScroll delay={0.15} className="md:col-span-5">
          <div className="space-y-4">
            {/* Primary — ORIVO is the main thing */}
            <div className="card p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-[60px] group-hover:bg-accent/20 transition-colors duration-500" />
              <div className="relative z-10">
                <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-accent mb-2 block">
                  Current Focus
                </span>
                <h3 className="text-2xl font-bold text-slate-100 mb-1">
                  ORIVO
                </h3>
                <p className="text-sm text-slate-500">
                  Startup networking platform connecting builders with investors

                  Currently in development
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-accent-warm text-sm font-bold">Currently in development</span>

                </div>
              </div>
            </div>

            {/* Supporting stats — smaller, secondary */}
            <div className="grid grid-cols-2 gap-4">
              <div className="card p-4">
                <span className="text-xl font-bold text-slate-200 block">300+</span>
                <span className="text-[11px] text-slate-600">Students mentored</span>
              </div>
              <div className="card p-4">
                <span className="text-xl font-bold text-slate-200 block">3+</span>
                <span className="text-[11px] text-slate-600">ML systems built</span>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-slate-400">
                Open to collaborations & opportunities
              </span>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default About;
