"use client";

import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav 
      className="fixed top-0 left-0 w-full z-50 px-8 py-8 flex justify-between items-center pointer-events-none"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
    >
      <div className="flex items-center gap-3 text-white font-bold tracking-[0.2em] text-[13px] pointer-events-auto cursor-pointer group">
        <div className="w-[8px] h-[8px] bg-white rounded-full transition-transform group-hover:scale-150"></div>
        PURE
      </div>

      <div className="flex items-center gap-8 pointer-events-auto">
        <div className="hidden md:flex gap-8 text-[#A0A0A0] text-[11px] font-semibold tracking-widest uppercase">
          <a href="#" className="hover:text-white transition-colors tracking-[0.2em]">Story</a>
          <a href="#" className="hover:text-white transition-colors tracking-[0.2em]">Shop</a>
        </div>
        <button className="w-11 h-11 border border-white/20 rounded-full flex items-center justify-center hover:bg-white transition-colors group">
          <ShoppingBag className="w-4 h-4 text-white group-hover:text-black transition-colors" />
        </button>
      </div>
    </motion.nav>
  );
}
