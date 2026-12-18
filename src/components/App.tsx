"use client";

import React from "react";
import { ScrollProvider } from "@/lib/scroll";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { Certifications } from "@/components/sections/Certifications";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

export function App() {
  return (
    <ScrollProvider>
      <RevealObserver />
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Work />
        <Certifications />
        <Experience />
      </main>
      <Contact />
    </ScrollProvider>
  );
}
