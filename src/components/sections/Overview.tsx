"use client";

import { motion } from "framer-motion";
import { Swords, Star, TrendingUp, Users, BookOpen } from "lucide-react";

const FEATURES = [
  {
    icon: <Swords className="w-8 h-8 text-gold" />,
    title: "Weekly Battles",
    description: "A new strategic coding challenge unlocks every week. Adapt and conquer."
  },
  {
    icon: <Star className="w-8 h-8 text-gold" />,
    title: "Earn Experience",
    description: "Gain XP for optimal solutions, fast submissions, and community help."
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-gold" />,
    title: "Climb the Ranks",
    description: "Rise from a humble Pawn to a respected Grandmaster in the arena."
  },
  {
    icon: <Users className="w-8 h-8 text-gold" />,
    title: "Global Leaderboard",
    description: "Compete against the elite. See where you stand among the best."
  },
  {
    icon: <BookOpen className="w-8 h-8 text-gold" />,
    title: "Master Strategy",
    description: "Learn from Grandmaster editorials and post-match analysis."
  }
];

export function Overview() {
  return (
    <section id="arena" className="relative py-32 bg-background overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6 font-outfit uppercase tracking-wider"
          >
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-glow">Arena</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/60 max-w-3xl mx-auto text-balance"
          >
            Welcome to the ultimate test of logic and discipline. Here, coders become strategists. Analyze the board, plan your moves, and execute your logic flawlessly.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 group hover:border-gold/30 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform duration-500" />
              <div className="mb-6 p-4 rounded-xl bg-white/5 inline-block group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 font-outfit">{feature.title}</h3>
              <p className="text-white/60 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
