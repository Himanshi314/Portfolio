import React from "react";
import { achievements, Achievement } from "../../data/achievements";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import * as Icons from "lucide-react";

const AchievementCard = ({
  achievement,
  index,
}: {
  achievement: Achievement;
  index: number;
}) => {
  const IconComponent = (Icons as any)[achievement.iconName] || Icons.Award;

  return (
    <RevealOnScroll delay={index * 0.06}>
      <div className="card p-5 md:p-6 group h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="tag">{achievement.category}</span>
          <IconComponent
            size={16}
            className="text-slate-700 group-hover:text-accent transition-colors duration-300"
          />
        </div>

        {/* Title + Event */}
        <h3 className="text-base font-semibold text-slate-200 group-hover:text-white transition-colors mb-1">
          {achievement.title}
        </h3>
        <p className="text-[13px] text-accent/60 font-medium mb-3">
          {achievement.event}
        </p>

        {/* Description */}
        <p className="text-[13px] text-slate-600 leading-relaxed flex-1">
          {achievement.description}
        </p>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-white/[0.04] flex items-center justify-between">
          <span className="text-[13px] font-semibold text-slate-400">
            {achievement.result}
          </span>
          <span className="text-[11px] text-slate-700">{achievement.participants}</span>
        </div>

        {achievement.link && (
          <a
            href={achievement.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent/70 hover:text-accent transition-colors"
          >
            View Certificate
            <Icons.ExternalLink size={10} />
          </a>
        )}
      </div>
    </RevealOnScroll>
  );
};

const Achievements = () => {
  return (
    <section id="achievements" className="section-container">
      <SectionHeading
        label="Recognition"
        title="Proof of work."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((achievement, index) => (
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
            index={index}
          />
        ))}
      </div>
    </section>
  );
};

export default Achievements;
