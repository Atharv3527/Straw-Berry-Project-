"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const START_FRAME = 41;
const END_FRAME = 192;
const TOTAL_FRAMES = END_FRAME - START_FRAME + 1;
const HERO_PIN_SCROLL = 3000;

export default function ScrollCanvas({
  onLoadProgress,
}: {
  onLoadProgress: (p: number) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [showExploreButton, setShowExploreButton] = useState(true);

  useEffect(() => {
    let loaded = 0;
    const promises: Promise<HTMLImageElement>[] = [];

    const loadImages = async () => {
      for (let i = START_FRAME; i <= END_FRAME; i++) {
        const frameNum = i.toString().padStart(5, "0");
        const img = new Image();
        img.src = `/frames/${frameNum}.png`;

        const p = new Promise<HTMLImageElement>((resolve) => {
          img.onload = () => {
            loaded++;
            onLoadProgress(Math.floor((loaded / TOTAL_FRAMES) * 100));
            resolve(img);
          };
          img.onerror = () => {
            loaded++;
            onLoadProgress(Math.floor((loaded / TOTAL_FRAMES) * 100));
            resolve(img);
          };
        });
        promises.push(p);
      }

      const allImages = await Promise.all(promises);
      imagesRef.current = allImages;
      setImagesLoaded(true);
      renderFrame(0);
    };

    loadImages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const updateButtonVisibility = () => {
      const root = document.documentElement;
      const isAtBottom =
        window.scrollY + window.innerHeight >= root.scrollHeight - 2;

      setShowExploreButton(!isAtBottom);
    };

    updateButtonVisibility();
    window.addEventListener("scroll", updateButtonVisibility, {
      passive: true,
    });
    window.addEventListener("resize", updateButtonVisibility);

    return () => {
      window.removeEventListener("scroll", updateButtonVisibility);
      window.removeEventListener("resize", updateButtonVisibility);
    };
  }, []);

  const renderFrame = (frameIndex: number) => {
    if (!canvasRef.current || imagesRef.current.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    if (!img) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const scale = Math.max(
      canvas.width / img.width,
      canvas.height / img.height,
    );
    const x = canvas.width / 2 - (img.width / 2) * scale;
    const y = canvas.height / 2 - (img.height / 2) * scale;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  useGSAP(
    () => {
      if (!imagesLoaded || !containerRef.current || !canvasRef.current) return;

      // Flush old triggers to survive Next.js hot reloads gracefully
      ScrollTrigger.getAll().forEach((t) => t.kill());

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${HERO_PIN_SCROLL}`,
          pin: true,
          scrub: 0.5,
        },
      });

      // Let the canvas frame animation take the exact full length of the scrub.
      // The moment the last frame hits, the pin releases.
      const playhead = { frame: 0 };
      tl.to(
        playhead,
        {
          frame: TOTAL_FRAMES - 1,
          ease: "none",
          duration: 100,
          onUpdate: () => renderFrame(Math.floor(playhead.frame)),
        },
        0,
      );

      // Animate "Pure. Fresh." Text natively synced to the same timeline
      tl.fromTo(
        ".hero-pure",
        { opacity: 0, y: 80, filter: "blur(20px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 20 },
        30,
      ).fromTo(
        ".hero-fresh",
        { opacity: 0, y: 80, filter: "blur(20px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 20 },
        35,
      );

      // Fade out everything smoothly towards the end of the frame sequence
      tl.to(
        ".hero-pure, .hero-fresh",
        {
          y: -100,
          opacity: 0,
          filter: "blur(20px)",
          duration: 20,
        },
        80,
      );

      return () => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    },
    { dependencies: [imagesLoaded], scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="w-full h-screen bg-black relative overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-background/10 mix-blend-multiply pointer-events-none"></div>

      {/* GSAP Managed Hero Text */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center pointer-events-none pt-[30vh]">
        <div className="w-full text-center">
          <h1 className="hero-pure text-[5rem] sm:text-[8rem] md:text-[14rem] font-bold tracking-tighter text-[#E0E0E0]/60 mix-blend-screen drop-shadow-2xl -mb-6 sm:-mb-14 px-4 leading-none flex justify-center backdrop-blur-[1px]">
            Pure.
          </h1>
        </div>
        <div className="w-full text-center">
          <h1 className="hero-fresh text-[5rem] sm:text-[8rem] md:text-[14rem] font-bold tracking-tighter text-[#00E5FF]/60 mix-blend-screen drop-shadow-2xl px-4 leading-none flex justify-center backdrop-blur-[1px]">
            Fresh.
          </h1>
        </div>
      </div>

      <motion.button
        type="button"
        aria-label="Scroll to explore"
        onClick={() => {
          const targetScroll = Math.min(
            window.scrollY + HERO_PIN_SCROLL,
            document.documentElement.scrollHeight - window.innerHeight,
          );

          window.scrollTo({ top: targetScroll, behavior: "smooth" });
        }}
        className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.35em] text-white/70 transition-colors hover:text-white pointer-events-auto"
        initial={{ opacity: 0, y: 16 }}
        animate={
          showExploreButton ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
        }
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <span>Scroll to explore</span>
        <ChevronDown className="h-4 w-4 opacity-70" />
      </motion.button>
    </div>
  );
}
