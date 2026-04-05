"use client";

import MagneticButton from "./MagneticButton";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-24 w-full flex items-center justify-center relative px-6 overflow-hidden">
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10 mix-blend-screen pointer-events-none"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1, transition: { duration: 2, ease: "easeOut" } }}
      />
      
      <div className="text-center flex flex-col items-center">
        <MagneticButton>
          <motion.button 
             className="relative group rounded-full font-bold tracking-wide text-white px-12 py-4 bg-gradient-to-r from-[#FF1744] to-[#FF4B7D] shadow-[0_0_40px_rgba(255,23,68,0.4)]"
             whileHover={{ scale: 1.05, boxShadow: "0 0 60px rgba(255,23,68,0.7)" }}
             initial={{ y: 50, opacity: 0 }}
             whileInView={{ y: 0, opacity: 1, transition: { delay: 0.2, type: "spring" } }}
          >
            <span className="relative z-10 flex items-center gap-2 drop-shadow-md text-[17px] font-semibold text-white/95">
              Order Now
            </span>
          </motion.button>
        </MagneticButton>
        
        <motion.p 
          className="mt-8 text-[#666666] font-medium tracking-wide text-sm"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1, transition: { delay: 0.4, type: "spring" } }}
        >
          Free delivery on your first order
        </motion.p>
      </div>
    </section>
  );
}
