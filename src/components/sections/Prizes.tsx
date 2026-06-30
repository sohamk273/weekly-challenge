"use client";

import { motion } from "framer-motion";
import { Trophy, Medal, Award, CheckCircle } from "lucide-react";

export function Prizes() {
  return (
    <section className="relative py-32 bg-background overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 font-outfit uppercase tracking-wider"
          >
            The Treasure <span className="text-gold text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-glow">Vault</span>
          </motion.h2>
          <p className="text-white/60">Rewards for the ultimate tacticians.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { title: "2nd Place", icon: <Medal className="w-12 h-12 text-[#c0c0c0]" />, color: "#c0c0c0", delay: 0.2 },
            { title: "Grand Champion", icon: <Trophy className="w-16 h-16 text-gold" />, color: "#D4AF37", delay: 0, scale: "scale-110 z-10" },
            { title: "3rd Place", icon: <Award className="w-12 h-12 text-[#cd7f32]" />, color: "#cd7f32", delay: 0.4 },
          ].map((prize, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: prize.delay }}
              className={`glass-card p-8 flex flex-col items-center text-center relative overflow-hidden group ${prize.scale || ''}`}
              style={{ borderColor: `${prize.color}40` }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 pointer-events-none" />
              <div className="mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform">
                {prize.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2 font-outfit" style={{ color: prize.color }}>{prize.title}</h3>
              <p className="text-white/60 text-sm">Exclusive CodeCell Swag, Certificate of Excellence, and premium features unlock.</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            "Certificates for Top 10",
            "CodeCell Official Recognition",
            "Exclusive Internship Opportunities",
            "Special Profile Badges"
          ].map((perk, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-4 flex items-center gap-3"
            >
              <CheckCircle className="text-gold w-5 h-5 shrink-0" />
              <span className="font-semibold text-sm">{perk}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
