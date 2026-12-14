import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO, CATEGORIES } from "../data";
import { Kicker, Reveal } from "./Shared";

const slug = (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const Portfolio = () => {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered = active === "All" ? PORTFOLIO : PORTFOLIO.filter((p) => p.cat === active);

  const openAt = (i) => setLightbox(i);
  const close = () => setLightbox(null);
  const prev = () => setLightbox((i) => (i - 1 + filtered.length) % filtered.length);
  const next = () => setLightbox((i) => (i + 1) % filtered.length);

  const changeFilter = (c) => { setActive(c); setLightbox(null); };

  return (
    <section id="work" data-testid="portfolio" className="relative py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Kicker>Selected Work</Kicker>
            <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight mt-4">
              Portfolio Gallery
            </h2>
          </div>
          <p className="text-zinc-400 max-w-sm">
            A curated selection of retail displays, packaging and brand activation projects
            crafted for leading brands.
          </p>
        </Reveal>

        {/* Filter tabs */}
        <Reveal className="flex flex-wrap gap-3 mb-12" delay={0.1}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              data-testid={`filter-${slug(c)}`}
              onClick={() => changeFilter(c)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === c
                  ? "bg-orange-500 text-black"
                  : "glass text-zinc-400 hover:text-white hover:border-white/30"
              }`}
            >
              {c}
            </button>
          ))}
        </Reveal>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.button
                layout
                key={p.title}
                data-testid={`work-card-${i}`}
                onClick={() => openAt(i)}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-3xl glass text-left ${
                  i % 5 === 0 ? "sm:col-span-2 sm:row-span-1" : ""
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-white">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-orange-500">{p.cat}</span>
                    <h3 className="font-display text-xl font-medium mt-1">{p.title}</h3>
                  </div>
                  <span className="w-11 h-11 rounded-full bg-orange-500 text-black flex items-center justify-center shrink-0">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p data-testid="portfolio-empty" className="text-zinc-500 text-center py-16">No projects in this category yet.</p>
        )}
      </div>

      {/* Lightbox (no exit animation → reliable dismiss) */}
      {lightbox !== null && filtered[lightbox] && (
        <div
          data-testid="lightbox"
          className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10 animate-[fadeIn_0.3s_ease]"
          onClick={close}
        >
          <button data-testid="lightbox-close" onClick={(e) => { e.stopPropagation(); close(); }} className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-orange-500 hover:text-black transition-colors">
            <X size={22} />
          </button>
          <button data-testid="lightbox-prev" onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 md:left-10 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-orange-500 hover:text-black transition-colors">
            <ChevronLeft size={24} />
          </button>
          <button data-testid="lightbox-next" onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 md:right-10 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-orange-500 hover:text-black transition-colors">
            <ChevronRight size={24} />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="rounded-2xl overflow-hidden bg-white">
              <img src={filtered[lightbox].img} alt={filtered[lightbox].title} className="w-full max-h-[75vh] object-contain" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-orange-500">{filtered[lightbox].cat}</span>
                <h3 className="font-display text-2xl font-medium">{filtered[lightbox].title}</h3>
              </div>
              <span className="text-zinc-500 text-sm">{lightbox + 1} / {filtered.length}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
