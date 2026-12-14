import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV, DESIGNER } from "../data";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        data-testid="navbar"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled ? "py-3" : "py-6"
        }`}
      >
        <div className={`max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between ${
          scrolled ? "glass rounded-full py-3 px-6 md:mx-6" : ""
        } transition-all duration-500`}>
          <button data-testid="nav-logo" onClick={() => go("#top")} className="font-display text-base md:text-lg font-semibold tracking-tight whitespace-nowrap">
            Mohammad Gulfam<span className="text-orange-500">.</span>
          </button>

          <div className="hidden md:flex items-center gap-9">
            {NAV.map((n) => (
              <button
                key={n.href}
                data-testid={`nav-${n.label.toLowerCase()}`}
                onClick={() => go(n.href)}
                className="text-sm text-zinc-400 hover:text-white transition-colors relative group"
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-orange-500 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              data-testid="nav-cta"
              onClick={() => go("#contact")}
              className="hidden md:inline-flex items-center gap-2 text-sm font-medium bg-orange-500 hover:bg-orange-600 text-black px-5 py-2.5 rounded-full transition-colors"
            >
              Let&apos;s Talk
            </button>
            <button
              data-testid="nav-menu-toggle"
              onClick={() => setOpen((o) => !o)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full glass"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[99] md:hidden glass pt-28 px-8 flex flex-col gap-6"
          >
            {NAV.map((n) => (
              <button
                key={n.href}
                data-testid={`mobile-nav-${n.label.toLowerCase()}`}
                onClick={() => go(n.href)}
                className="font-display text-4xl font-semibold text-left"
              >
                {n.label}
              </button>
            ))}
            <button
              onClick={() => go("#contact")}
              className="mt-4 bg-orange-500 text-black py-4 rounded-full font-medium"
            >
              Let&apos;s Talk
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
