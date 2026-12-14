import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Marquee from "react-fast-marquee";
import * as Icons from "lucide-react";
import { Kicker, Reveal, Counter } from "./Shared";
import {
  SERVICES, HIGHLIGHTS, PROCESS, SKILLS, WHY, STATS, TESTIMONIALS, DESIGNER, LOGO_CASES,
} from "../data";

/* ---------------- ABOUT ---------------- */
export const About = () => (
  <section id="about" data-testid="about" className="relative py-24 md:py-32">
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-10 items-center">
      <Reveal className="lg:col-span-7">
        <Kicker>About Me</Kicker>
        <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight mt-5 leading-[1.05]">
          Professional graphic designer specialising in{" "}
          <span className="text-orange-500">branding & visual communication.</span>
        </h2>
        <p className="text-zinc-400 mt-6 text-lg leading-relaxed max-w-2xl">
          I&apos;m {DESIGNER.name} — I create premium visual identities and 3D retail experiences
          that help startups, businesses and creators stand out from the competition. From logos to
          full point-of-purchase systems, I turn strategy into designs that sell.
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          {["Graphic Design", "Brand Identity", "Social Media Marketing", "Creative Strategy"].map((t) => (
            <span key={t} className="glass px-5 py-2.5 rounded-full text-sm text-zinc-300">{t}</span>
          ))}
        </div>
      </Reveal>
      <Reveal className="lg:col-span-5" delay={0.15}>
        <div className="grid grid-cols-2 gap-4">
          {[
            { img: `${process.env.PUBLIC_URL || ""}/works/w48.jpg`, cls: "col-span-2 aspect-[16/10]" },
            { img: `${process.env.PUBLIC_URL || ""}/works/w1.jpg`, cls: "aspect-square" },
            { img: `${process.env.PUBLIC_URL || ""}/works/w109.jpg`, cls: "aspect-square" },
          ].map((c, i) => (
            <div key={i} className={`overflow-hidden rounded-2xl bg-white ${c.cls}`}>
              <img src={c.img} alt="work" loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

/* ---------------- SERVICES ---------------- */
export const Services = () => (
  <section id="services" data-testid="services" className="relative py-24 md:py-32 border-t border-white/5">
    <div className="max-w-[1400px] mx-auto px-6 md:px-12">
      <Reveal className="max-w-2xl mb-14">
        <Kicker>What I Do</Kicker>
        <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight mt-4">
          Services built to make brands unforgettable.
        </h2>
      </Reveal>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {SERVICES.map((s, i) => (
          <Reveal key={s} delay={(i % 8) * 0.03} y={20}>
            <div
              data-testid={`service-${i}`}
              className="group glass rounded-2xl p-5 md:p-6 h-full hover:border-orange-500/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:text-black transition-colors">
                <Icons.Sparkles size={18} />
              </div>
              <p className="font-medium text-sm md:text-base">{s}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ---------------- HIGHLIGHTS ---------------- */
export const Highlights = () => (
  <section data-testid="highlights" className="relative py-24 md:py-32">
    <div className="max-w-[1400px] mx-auto px-6 md:px-12">
      <Reveal className="mb-14 flex items-end justify-between flex-wrap gap-6">
        <div>
          <Kicker>Specialities</Kicker>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight mt-4">Highlights</h2>
        </div>
        <Icons.Star className="text-orange-500 fill-orange-500" size={40} />
      </Reveal>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {HIGHLIGHTS.map((h, i) => (
          <Reveal key={h.n} delay={(i % 3) * 0.08}>
            <div
              data-testid={`highlight-${i}`}
              className="group relative glass rounded-3xl p-8 h-full overflow-hidden hover:border-orange-500/50 transition-colors"
            >
              <div className="absolute -top-6 -right-2 font-display text-8xl font-semibold text-white/[0.04] group-hover:text-orange-500/10 transition-colors">
                {h.n}
              </div>
              <h3 className="font-display text-2xl font-medium relative z-10">{h.title}</h3>
              <p className="text-zinc-400 mt-3 relative z-10">{h.desc}</p>
              <div className="mt-6 w-0 group-hover:w-full h-[2px] bg-orange-500 transition-all duration-500" />
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ---------------- LOGO & BRAND IDENTITY ---------------- */
export const LogoDesign = () => (
  <section id="logo" data-testid="logo-design" className="relative py-24 md:py-32 border-t border-white/5">
    <div className="max-w-[1400px] mx-auto px-6 md:px-12">
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <Kicker>Logo &amp; Brand Identity</Kicker>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight mt-4">
            Logo Design
          </h2>
        </div>
        <p className="text-zinc-400 max-w-sm">
          Complete brand identity case studies — from primary logo and variations to 3D mockups,
          stationery and social templates.
        </p>
      </Reveal>

      <div className="space-y-16">
        {LOGO_CASES.map((c, ci) => (
          <div key={c.brand} data-testid={`logo-case-${ci}`} className="grid lg:grid-cols-12 gap-5">
            {/* Featured */}
            <Reveal className={`lg:col-span-7 ${ci % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="group relative overflow-hidden rounded-3xl glass h-full">
                <div className="aspect-[16/11] overflow-hidden bg-[#0a0a0a]">
                  <img src={c.featured} alt={c.brand} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
                </div>
                <div className="p-7 md:p-9 flex items-end justify-between gap-4">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-orange-500">{c.industry}</span>
                    <h3 className="font-display text-2xl md:text-3xl font-medium mt-2">{c.brand}</h3>
                    <p className="text-orange-400/80 text-sm italic mt-1">{c.tagline}</p>
                    <p className="text-zinc-400 mt-3 max-w-md">{c.blurb}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {c.tools.map((t) => (
                        <span key={t} className="text-[11px] uppercase tracking-wider glass px-3 py-1 rounded-full text-zinc-300">{t}</span>
                      ))}
                    </div>
                  </div>
                  <Icons.PenTool className="text-orange-500 shrink-0 hidden md:block" size={32} />
                </div>
              </div>
            </Reveal>

            {/* Supporting grid */}
            <div className={`lg:col-span-5 grid grid-cols-2 gap-5 ${ci % 2 === 1 ? "lg:order-1" : ""}`}>
              {c.items.map((l, i) => (
                <Reveal key={l.title} delay={i * 0.06}>
                  <div data-testid={`logo-item-${ci}-${i}`} className="group relative overflow-hidden rounded-2xl glass h-full">
                    <div className="aspect-square overflow-hidden bg-[#0a0a0a]">
                      <img src={l.img} alt={l.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-orange-500">{l.tag}</span>
                      <h4 className="font-display text-base font-medium">{l.title}</h4>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------------- PROCESS ---------------- */
export const Process = () => (
  <section id="process" data-testid="process" className="relative py-24 md:py-32 border-y border-white/5">
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-4">
        <Reveal className="lg:sticky lg:top-32">
          <Kicker>How I Work</Kicker>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight mt-4 leading-[0.95]">
            My<br />Process
          </h2>
          <p className="text-zinc-400 mt-6 max-w-xs">
            A proven five-step method that turns raw ideas into award-worthy brand assets.
          </p>
        </Reveal>
      </div>
      <div className="lg:col-span-8 space-y-4">
        {PROCESS.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.06}>
            <div
              data-testid={`process-${i}`}
              className="group glass rounded-2xl p-7 md:p-8 flex gap-6 md:gap-10 items-start hover:border-orange-500/50 transition-colors"
            >
              <span className="font-display text-3xl md:text-5xl font-semibold text-orange-500 shrink-0">{p.n}</span>
              <div>
                <h3 className="font-display text-xl md:text-2xl font-medium">{p.title}</h3>
                <p className="text-zinc-400 mt-2">{p.desc}</p>
              </div>
              <Icons.ArrowRight className="ml-auto text-zinc-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all shrink-0" />
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ---------------- SKILLS + WHY ---------------- */
export const SkillsWhy = () => (
  <section id="skills" data-testid="skills" className="relative py-24 md:py-32">
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-14">
      <Reveal>
        <Kicker>Toolkit</Kicker>
        <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight mt-4">Skills</h2>
        <div className="flex flex-wrap gap-3 mt-8">
          {SKILLS.map((s, i) => (
            <span
              key={s}
              data-testid={`skill-${i}`}
              className="glass px-4 py-2.5 rounded-full text-sm text-zinc-300 hover:border-orange-500/50 hover:text-white transition-colors"
            >
              {s}
            </span>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <Kicker>Why Choose Me</Kicker>
        <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight mt-4">The Advantage</h2>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {WHY.map((wq, i) => (
            <div key={wq} data-testid={`why-${i}`} className="flex items-center gap-3 glass rounded-xl px-4 py-3.5">
              <Icons.Check size={18} className="text-orange-500 shrink-0" />
              <span className="text-sm">{wq}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

/* ---------------- TESTIMONIALS ---------------- */
export const Testimonials = () => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(id);
  }, []);
  const t = TESTIMONIALS[idx];
  return (
    <section data-testid="testimonials" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="max-w-[1000px] mx-auto px-6 md:px-12 text-center">
        <Reveal>
          <Kicker>Client Reviews</Kicker>
        </Reveal>
        <div className="mt-10 min-h-[240px] flex flex-col items-center justify-center">
          <div className="flex gap-1 mb-8">
            {Array.from({ length: 5 }).map((_, i) => (
              <Icons.Star key={i} size={20} className="text-orange-500 fill-orange-500" />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={idx}
              data-testid={`testimonial-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="font-display text-2xl md:text-4xl font-medium leading-tight"
            >
              &ldquo;{t.quote}&rdquo;
              <footer className="mt-8 text-base font-normal text-zinc-400 font-sans">
                <span className="text-white">{t.author}</span> — {t.role}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              data-testid={`testimonial-dot-${i}`}
              onClick={() => setIdx(i)}
              className={`h-2 rounded-full transition-all ${i === idx ? "w-8 bg-orange-500" : "w-2 bg-white/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------------- STATS ---------------- */
export const Stats = () => (
  <section data-testid="stats" className="relative py-20">
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
      {STATS.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08}>
          <div data-testid={`stat-${i}`} className="glass rounded-3xl p-8 text-center hover:border-orange-500/50 transition-colors">
            <div className="font-display text-5xl md:text-6xl font-semibold text-orange-500">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <p className="text-zinc-400 mt-3 text-sm uppercase tracking-wider">{s.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

/* ---------------- MARQUEE STRIP ---------------- */
export const EditorialMarquee = () => (
  <div data-testid="editorial-marquee" className="py-10 border-y border-white/5 overflow-hidden">
    <Marquee gradient={false} speed={40} className="fade-x">
      {["Award-Winning Design", "Brand Identity", "3D Retail Displays", "Packaging", "Creative Direction", "Point of Purchase"].map((t, i) => (
        <span key={i} className="mx-10 font-display text-4xl md:text-6xl font-semibold text-transparent flex items-center gap-10" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.18)" }}>
          {t}<Icons.Asterisk className="text-orange-500" size={40} />
        </span>
      ))}
    </Marquee>
  </div>
);

/* ---------------- FOOTER ---------------- */
export const Footer = () => {
  const go = (href) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  return (
    <footer data-testid="footer" className="relative pt-24 pb-10 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <button data-testid="footer-cta" onClick={() => go("#contact")} className="block w-full text-left group">
          <span className="font-display text-[16vw] md:text-[13vw] font-semibold leading-[0.85] tracking-tight text-transparent group-hover:text-orange-500 transition-colors duration-500" style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.9)" }}>
            LET&apos;S TALK
          </span>
        </button>
        <div className="mt-16 grid md:grid-cols-2 gap-8 items-center border-t border-white/10 pt-8">
          <div>
            <p className="font-display text-xl font-semibold">{DESIGNER.name}</p>
            <p className="text-zinc-400 mt-2 text-sm">
              Professional Graphic Designer · Brand Identity Expert · Logo Specialist · Social Media Designer
            </p>
          </div>
          <div className="md:text-right text-zinc-500 text-sm">
            <p>+91 {DESIGNER.phone} · {DESIGNER.email}</p>
            <p className="mt-2">© 2026 {DESIGNER.name}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
