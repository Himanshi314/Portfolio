import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";

const Hero = () => {
  const blobRef = useRef<HTMLDivElement>(null);

  // Subtle mouse-following gradient — not a cursor, just ambient responsiveness
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!blobRef.current) return;
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      blobRef.current.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(139,92,246,0.06) 0%, transparent 50%)`;
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden"
    >
      {/* Mouse-reactive ambient */}
      <div ref={blobRef} className="absolute inset-0 pointer-events-none transition-none" />

      {/* Static ambient blobs */}
      <div className="ambient-blob w-[500px] h-[500px] bg-accent top-1/4 -left-40" />
      <div className="ambient-blob w-[400px] h-[400px] bg-accent-warm bottom-1/4 -right-40" />

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-8 h-px bg-accent" />
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent">
            Himanshi Pal
          </span>
        </motion.div>

        {/* Main headline — opinionated, not a label */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold tracking-tight text-slate-100 leading-[1.1] max-w-3xl"
        >
          I turn Ideas into{" "}
          <span className="text-accent">products people actually use.</span>
        </motion.h1>

        {/* Supporting line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-6 text-lg md:text-xl text-slate-500 max-w-xl leading-relaxed"
        >
          Full-stack developer with a focus on building scalable web applications and practical ML-driven solutions.{" "}
          <span className="text-slate-400">Currently building ORIVO.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex items-center gap-4 mt-10"
        >
          <Button href="#projects">See my work</Button>
          <Button variant="ghost" href="#contact">
            Get in touch →
          </Button>
        </motion.div>

        {/* Social proof / one-liner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-16 flex items-center gap-6 text-[13px] text-slate-600"
        >
          <span>Full Stack Developer</span>
          <span className="w-1 h-1 rounded-full bg-slate-700" />
          <span>Building ORIVO</span>
          <span className="w-1 h-1 rounded-full bg-slate-700" />
          <span>ML + Web</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-4 h-7 border border-slate-700/50 rounded-full flex justify-center pt-1.5"
        >
          <div className="w-0.5 h-1 bg-slate-600 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;