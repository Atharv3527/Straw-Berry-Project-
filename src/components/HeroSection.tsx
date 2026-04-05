"use client";

import { motion, Variants } from "framer-motion";

export default function HeroSection() {
  const container = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const item: Variants = {
    hidden: { y: 100, filter: "blur(20px)", opacity: 0 },
    visible: { y: 0, filter: "blur(0px)", opacity: 1, transition: { type: "spring", bounce: 0.4, duration: 1.5 } }
  };

  const splitText = (text: string) => {
    return text.split('').map((char, index) => (
      <motion.span key={index} variants={item} className="inline-block">
        {char}
      </motion.span>
    ));
  };

  // Pure is semi-transparent gray/white. Fresh is bright semi-transparent cyan matching image 2.
  return (
    <section className="h-screen w-full flex flex-col justify-center items-center pointer-events-none relative">
      <div className="flex flex-col items-center justify-center z-10 w-full h-full pb-8 pt-[30vh]">
        <motion.div 
          className="w-full text-center"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h1 className="text-[5rem] sm:text-[8rem] md:text-[14rem] font-bold tracking-tighter text-[#E0E0E0]/60 mix-blend-screen drop-shadow-2xl -mb-6 sm:-mb-14 px-4 leading-none flex justify-center backdrop-blur-[1px]">
            {splitText("Pure.")}
          </h1>
        </motion.div>
        
        <motion.div 
          className="w-full text-center"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h1 className="text-[5rem] sm:text-[8rem] md:text-[14rem] font-bold tracking-tighter text-[#00E5FF]/60 mix-blend-screen drop-shadow-2xl px-4 leading-none flex justify-center backdrop-blur-[1px]">
            {splitText("Fresh.")}
          </h1>
        </motion.div>
      </div>

      {/* Scroll to Explore */}
      <motion.div
        className="absolute bottom-10 flex flex-col items-center gap-2 z-20"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <motion.span
          className="text-xs uppercase tracking-[0.3em] text-white/40 font-medium"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          Scroll to Explore
        </motion.span>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Chevron arrow */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white/40"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
