"use client";

import { motion } from "framer-motion";

export default function StorySection() {
  const container = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 }
    }
  };

  const wordAnim = {
    hidden: { y: 40, opacity: 0, rotateX: 90 },
    visible: { y: 0, opacity: 1, rotateX: 0, transition: { type: "spring", stiffness: 100, damping: 10, mass: 1 } }
  };

  const words = "Every bottle is cold-pressed from the freshest strawberries, delivering pure nutrition without compromise. Nature's sweetness, captured in a bottle.".split(" ");

  return (
    <section className="py-24 sm:py-32 w-full flex flex-col items-center justify-center relative px-6" style={{ perspective: "1000px" }}>
      <div className="max-w-3xl text-center z-10">
        <motion.div
           initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
           whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h2 className="text-5xl sm:text-7xl font-bold mb-8 tracking-tight text-white drop-shadow-lg">
            Crafted with <span className="text-primary">Love</span>
          </h2>
        </motion.div>
        
        <motion.div 
          className="text-xl sm:text-2xl md:text-[28px] text-[#A0A0A0] font-light leading-relaxed drop-shadow-md flex flex-wrap justify-center gap-x-[8px] gap-y-2"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {words.map((word, i) => (
            <motion.span key={i} variants={wordAnim} className="inline-block" style={{ transformOrigin: "bottom" }}>
              {word}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
