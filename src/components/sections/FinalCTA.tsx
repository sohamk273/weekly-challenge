"use client";

import { motion } from "framer-motion";

export function FinalCTA() {
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-background">
      {/* Background cinematic image/gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/20 via-background to-background z-0" />
      
      <div className="absolute bottom-0 w-full h-[50vh] bg-gradient-to-t from-black to-transparent z-10" />

      {/* Abstract King Piece visual representation using CSS */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-0 opacity-20 pointer-events-none">
        <div className="text-[30rem] leading-none text-gold drop-shadow-[0_0_100px_rgba(212,175,55,1)] filter blur-sm">
          ♔
        </div>
      </div>

      <div className="relative z-20 text-center px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 uppercase tracking-tighter"
        >
          Your Next Move <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-glow filter drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]">
            Starts Here.
          </span>
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <button className="group relative px-10 py-5 bg-gold rounded-full font-bold text-black text-xl overflow-hidden hover:scale-105 transition-transform">
            <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            <span className="relative flex items-center gap-3">
              <span className="text-2xl">♟️</span> Enter The Arena
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
