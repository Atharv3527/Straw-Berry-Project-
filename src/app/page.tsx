"use client";

import { useState, useEffect } from "react";
import Preloader from "@/components/Preloader";
import Particles from "@/components/Particles";
import ScrollCanvas from "@/components/ScrollCanvas";
import StorySection from "@/components/StorySection";
import IngredientsSection from "@/components/IngredientsSection";
import CTASection from "@/components/CTASection";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";

export default function Home() {
  const [loadProgress, setLoadProgress] = useState(0);

  useEffect(() => {
    if (loadProgress < 100) {
      document.body.style.overflow = "hidden";
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = "";
    }
  }, [loadProgress]);

  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main className="relative w-full bg-[#050505]">
        <Preloader progress={loadProgress} />
        <Particles />

        {/* 
          BLOCK 1: GSAP Isolated Canvas Pin 
          ScrollCanvas internally handles pinning for 3000px, 
          scrubs the frames to 75% completion, and animates the Hero text. 
        */}
        <ScrollCanvas onLoadProgress={setLoadProgress} />

        {/* 
          BLOCK 2: Native Scroll Content
          Once GSAP releases the pin from Block 1, the user smoothly scrolls down 
          into this dark-background container, with no canvas overlapping in the background.
        */}
        <div className="relative z-10 flex flex-col items-center w-full bg-background overflow-hidden">
          <div className="w-full relative">
            <StorySection />
          </div>
          <div className="w-full relative">
            <IngredientsSection />
          </div>
          <div className="w-full relative">
            <CTASection />
          </div>
        </div>
      </main>
    </SmoothScroll>
  );
}
