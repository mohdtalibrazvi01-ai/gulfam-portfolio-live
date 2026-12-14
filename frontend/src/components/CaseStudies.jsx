import React from "react";
import { FEATURED_CASE_STUDIES } from "../data";
import { Kicker, Reveal } from "./Shared";

export default function CaseStudies() {
  return (
    <section id="case-studies" aria-labelledby="case-studies-title" className="relative border-t border-white/10 py-24 md:py-32" data-testid="case-studies">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Reveal className="mb-14 max-w-3xl">
          <Kicker>Selected Case Studies</Kicker>
          <h2 id="case-studies-title" className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            The thinking behind the pictures.
          </h2>
          <p className="mt-5 max-w-2xl text-zinc-400">
            A closer look at the choices, not just the final pixels. Because a pretty mockup is only half the story.
          </p>
        </Reveal>
        <div className="space-y-12 md:space-y-20">
          {FEATURED_CASE_STUDIES.map((project, index) => (
            <Reveal key={project.id} className="grid items-center gap-7 border-t border-white/10 pt-8 lg:grid-cols-12 lg:gap-12">
              <figure className={`overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 lg:col-span-7 ${index % 2 ? "lg:order-2" : ""}`}>
                <img src={project.image} alt={project.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              </figure>
              <div className={`lg:col-span-5 ${index % 2 ? "lg:order-1" : ""}`}>
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.15em]">
                  <span className="text-orange-400">{project.discipline}</span>
                  <span className="rounded-full border border-white/20 px-3 py-1 text-zinc-400">{project.status}</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-semibold md:text-4xl">{project.title}</h3>
                <p className="mt-6 text-lg font-medium leading-relaxed text-white">{project.question}</p>
                <p className="mt-4 leading-relaxed text-zinc-400">{project.approach}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Design deliverables">
                  {project.details.map((detail) => (
                    <li key={detail} className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-zinc-300">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm text-zinc-500">
          These are portfolio concept presentations built from existing design assets, not claims of paid client commissions or measured business results.
        </p>
      </div>
    </section>
  );
}
