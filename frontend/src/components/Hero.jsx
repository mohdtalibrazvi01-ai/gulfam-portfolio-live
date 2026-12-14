import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDownRight } from "lucide-react";

const Hero = () => {
  const go = (href) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="top" data-testid="hero" className="relative min-h-[88vh] overflow-hidden border-b border-white/10 pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-orange-400"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-orange-400" aria-hidden="true" />
          Mohammad Gulfam — Brand & Graphic Designer
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="max-w-[1200px] font-display text-[13vw] font-semibold leading-[0.94] tracking-tight sm:text-[11vw] lg:text-[8vw]"
        >
          Good design.
          <span className="mt-2 block text-orange-400">No magic tricks.</span>
        </motion.h1>

        <div className="mt-10 grid items-end gap-9 border-t border-white/15 pt-8 md:mt-14 md:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-zinc-300 md:text-xl">
              I build visual identities, packaging and retail experiences that help good ideas look as good as they deserve.
            </p>
            <p className="mt-4 text-sm text-zinc-500">
              Strategy first. Details matter. And yes, the kerning gets checked twice.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              data-testid="hero-portfolio-btn"
              onClick={() => go("#case-studies")}
              className="group inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 font-medium text-black transition-colors hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
            >
              See the work
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              data-testid="hero-hire-btn"
              onClick={() => go("#contact")}
              className="group inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 font-medium transition-colors hover:border-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Work with me
              <ArrowDownRight size={18} className="transition-transform group-hover:translate-y-1" />
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-xs font-medium uppercase tracking-[0.16em] text-zinc-500 md:mt-24" aria-label="Design specialties">
          <span>Brand Identity</span>
          <span aria-hidden="true" className="text-orange-500">/</span>
          <span>Packaging</span>
          <span aria-hidden="true" className="text-orange-500">/</span>
          <span>Graphic Design</span>
          <span aria-hidden="true" className="text-orange-500">/</span>
          <span>3D Retail Displays</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
