import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  centered = false,
}) => {
  return (
    <div className={`mb-16 ${centered ? "text-center" : ""}`}>
      {label && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-accent/70 mb-4"
        >
          {label}
        </motion.span>
      )}

      {/* Reveal Line — Signature */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 48 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        className={`h-px bg-gradient-to-r from-accent to-accent/30 mb-6 ${
          centered ? "mx-auto" : ""
        }`}
      />

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold tracking-tight text-slate-100"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`mt-3 text-base text-slate-500 ${
            centered ? "mx-auto" : ""
          } max-w-xl`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeading;
