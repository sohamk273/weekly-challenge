"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Trophy, Code2 } from "lucide-react";

const HeroScene = dynamic(() => import('@/components/3d/HeroScene').then(mod => mod.HeroScene), { ssr: false });

export function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <HeroScene />

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6 flex items-center gap-3 text-gold/80 tracking-widest text-sm md:text-base font-semibold uppercase"
        >
          <Code2 size={20} />
          <span>Code. Think. Conquer.</span>
          <Code2 size={20} />
        </motion.div>

        {/* Massive 3D Typography simulation using CSS */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-[10rem] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-[#FFF5C3] via-[#D4AF37] to-[#8A6D1C] drop-shadow-[0_10px_20px_rgba(212,175,55,0.3)] filter"
          style={{
            WebkitTextStroke: "1px rgba(255, 215, 0, 0.3)",
            textShadow: "0px 4px 0px #8A6D1C, 0px 8px 0px #5E4A10, 0px 15px 20px rgba(0,0,0,0.8)"
          }}
        >
          WEEKLY
          <br />
          CHALLENGES
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-8 text-xl md:text-2xl font-light text-white/90 max-w-2xl text-balance"
        >
          "Every Move Matters. Every Line Counts."
        </motion.p>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-4 text-base md:text-lg text-white/60 max-w-3xl text-balance"
        >
          An 8-week coding journey inspired by the strategy and discipline of chess.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-12 flex flex-col sm:flex-row gap-6 pointer-events-auto"
        >
          <a href="#arena" className="group relative px-8 py-4 bg-gradient-to-r from-gold to-gold-glow rounded-lg font-bold text-black overflow-hidden flex items-center justify-center gap-2 hover:scale-105 transition-transform">
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            <span className="relative text-xl">♟️</span>
            <span className="relative">Start Challenge</span>
          </a>
          
          <a href="#leaderboard" className="group px-8 py-4 bg-surface border border-white/10 rounded-lg font-bold text-white hover:border-gold/50 hover:bg-gold/10 transition-all flex items-center justify-center gap-2">
            <Trophy className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
            <span>View Leaderboard</span>
          </a>
        </motion.div>
      </div>

      {/* Floating UI Elements (like code snippets) */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        <motion.div 
          animate={{ y: [0, -20, 0] }} 
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute top-1/4 left-[10%] glass-card p-4 text-xs font-mono text-gold/80"
        >
          {`function solve() {`} <br/>
          &nbsp;&nbsp;{`let skills = improve();`} <br/>
          &nbsp;&nbsp;{`return success();`} <br/>
          {`}`}
        </motion.div>

        <motion.div 
          animate={{ y: [0, 20, 0] }} 
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/3 right-[10%] glass-card p-4 text-xs font-mono text-white/60 border-gold/30"
        >
          {`const challenge = {`} <br/>
          &nbsp;&nbsp;{`id: "weekly",`} <br/>
          &nbsp;&nbsp;{`level: "hard",`} <br/>
          &nbsp;&nbsp;{`reward: "xp + glory"`} <br/>
          {`}`}
        </motion.div>
      </div>

      {/* Gradient overlay at bottom to blend with next section */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}
