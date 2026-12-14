import React, { useEffect, useState, useRef } from "react";
import { motion, useSpring } from "framer-motion";

// ---- Custom cursor (desktop only) ----
export const Cursor = () => {
  const dotX = useSpring(0, { stiffness: 900, damping: 40 });
  const dotY = useSpring(0, { stiffness: 900, damping: 40 });
  const ringX = useSpring(0, { stiffness: 180, damping: 22 });
  const ringY = useSpring(0, { stiffness: 180, damping: 22 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const move = (e) => {
      dotX.set(e.clientX - 4);
      dotY.set(e.clientY - 4);
      ringX.set(e.clientX - 20);
      ringY.set(e.clientY - 20);
      setVisible(true);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [dotX, dotY, ringX, ringY]);

  if (window.matchMedia && window.matchMedia("(hover: none)").matches) return null;

  return (
    <>
      <motion.div className="cursor-dot" style={{ x: dotX, y: dotY, opacity: visible ? 1 : 0 }} />
      <motion.div className="cursor-ring" style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }} />
    </>
  );
};

// ---- Loader ----
export const Loader = ({ done }) => {
  return (
    <div
      data-testid="loader"
      className="loader-root fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#050505]"
    >
      <div className="font-display text-[18vw] md:text-[10vw] font-semibold leading-none text-white/5 absolute select-none loader-count">
        &nbsp;
      </div>
      <div className="font-display text-sm uppercase tracking-[0.4em] text-orange-500 mb-6 z-10">
        Mohammad Gulfam
      </div>
      <div className="w-56 h-[2px] bg-white/10 overflow-hidden z-10">
        <div className="h-full bg-orange-500 loader-bar" />
      </div>
    </div>
  );
};

// ---- Scroll reveal wrapper ----
export const Reveal = ({ children, delay = 0, y = 40, className = "", ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    {...rest}
  >
    {children}
  </motion.div>
);

// ---- Section label (orange kicker) ----
export const Kicker = ({ children }) => (
  <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-orange-500">
    <span className="w-8 h-[1px] bg-orange-500" />
    {children}
  </span>
);

// ---- Animated counter ----
export const Counter = ({ to, suffix = "" }) => {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const dur = 1600;
          const t0 = performance.now();
          const tick = (t) => {
            const p = Math.min((t - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.floor(eased * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{val}{suffix}</span>;
};
