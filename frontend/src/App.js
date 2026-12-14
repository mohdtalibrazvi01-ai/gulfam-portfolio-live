import React, { useEffect, useState } from "react";
import "@/App.css";
import { ReactLenis } from "lenis/react";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import CaseStudies from "@/components/CaseStudies";
import Contact from "@/components/Contact";
import { Cursor, Loader } from "@/components/Shared";
import {
  About, Services, Highlights, Process, SkillsWhy,
  EditorialMarquee, Footer, LogoDesign,
} from "@/components/Sections";

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const finish = () => setLoaded(true);
    const t1 = setTimeout(finish, 1600);
    const events = ["pointerdown", "wheel", "keydown", "touchstart", "mousemove", "scroll"];
    events.forEach((e) => window.addEventListener(e, finish, { once: true, passive: true }));
    window.addEventListener("load", finish, { once: true });
    return () => {
      clearTimeout(t1);
      window.removeEventListener("load", finish);
      events.forEach((e) => window.removeEventListener(e, finish));
    };
  }, []);

  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true }}>
      <div className="App grain">
        <Cursor />
        {!loaded && <Loader />}
        <Toaster theme="dark" position="bottom-right" richColors />

        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <LogoDesign />
          <Highlights />
          <EditorialMarquee />
          <Process />
          <CaseStudies />
          <Portfolio />
          <SkillsWhy />
          <Contact />
        </main>
        <Footer />
      </div>
    </ReactLenis>
  );
}

export default App;
