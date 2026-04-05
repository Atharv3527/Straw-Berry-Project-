"use client";

import { motion, Variants } from "framer-motion";
import { Sprout, Droplets, Leaf } from "lucide-react";

const ingredients = [
  { title: "Fresh Strawberries", desc: "Hand-picked at peak ripeness for maximum flavor.", Icon: Sprout },
  { title: "Pure Spring Water", desc: "Sourced from pristine mountain springs.", Icon: Droplets },
  { title: "Natural Sweetness", desc: "No added sugars. Just pure fruit goodness.", Icon: Leaf }
];

export default function IngredientsSection() {
  const cardVariant: Variants = {
    hidden: { y: 150, opacity: 0, rotateY: 30 },
    visible: (i: number) => ({
       y: 0, 
       opacity: 1, 
       rotateY: 0,
       transition: { 
         delay: i * 0.15, 
         type: "spring", 
         stiffness: 100, 
         damping: 15 
       }
    })
  };

  return (
    <section className="py-20 w-full flex items-center justify-center px-6" style={{ perspective: '1200px' }}>
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-6xl justify-center">
        {ingredients.map((item, index) => {
          const Icon = item.Icon;
          return (
            <motion.div 
              custom={index}
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-150px" }}
              whileHover={{ y: -10, scale: 1.02, transition: { type: "spring", stiffness: 300 } }}
              key={index} 
              className="w-full md:w-1/3 bg-[#131313] p-10 py-14 rounded-[32px] flex flex-col items-center justify-center text-center group cursor-pointer border border-[#222] hover:border-primary/50 relative overflow-hidden h-full shadow-2xl"
            >
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
              
              <div className="w-20 h-20 bg-[#1A1A1A] rounded-2xl flex items-center justify-center mb-8 relative group-hover:shadow-[0_0_20px_rgba(255,23,68,0.2)] transition-shadow duration-500">
                <Icon className="w-8 h-8 text-primary opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" strokeWidth={1.5} />
              </div>

              <h3 className="text-[22px] font-bold text-white/95 mb-4 tracking-wide">{item.title}</h3>
              
              <p className="text-[#888888] text-[15px] leading-relaxed max-w-[220px]">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
