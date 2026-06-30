"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  { q: "What are Weekly Challenges?", a: "Weekly Challenges is an 8-week intensive coding arena. Every week unlocks a new set of algorithmic problems themed around a chess strategy. Solve problems to earn XP and climb the leaderboard." },
  { q: "How long is the competition?", a: "The competition runs for 8 continuous weeks. A new week starts every Monday at 00:00 IST." },
  { q: "Can beginners participate?", a: "Absolutely. We start from the 'Pawn' level (Easy) and gradually progress to 'Grandmaster' (Hard/Expert). There's something for everyone to learn and conquer." },
  { q: "How is ranking calculated?", a: "Ranking is based on Total XP. You earn XP by solving daily challenges. Faster solutions (optimal time/space complexity) might yield bonus XP in special rounds." },
  { q: "When are solutions released?", a: "Editorials and optimal solutions are released at the end of each week, allowing everyone to study the 'Grandmaster Analysis'." },
  { q: "Can I discuss solutions?", a: "Yes, once a challenge is unlocked, you can discuss hints and approaches in 'The Analysis Room' (Forum). However, directly sharing code is discouraged until the editorial is released." },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-32 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 font-outfit uppercase tracking-wider"
          >
            Rules of <span className="text-gold">Engagement</span>
          </motion.h2>
          <p className="text-white/60">Frequently Asked Questions</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass-card overflow-hidden transition-colors ${isOpen ? 'border-gold/30 bg-white/5' : 'hover:border-white/20'}`}
              >
                <button 
                  className="w-full p-6 text-left flex justify-between items-center"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className={`font-semibold text-lg ${isOpen ? 'text-gold' : 'text-white'}`}>{faq.q}</span>
                  <ChevronDown className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-gold' : 'text-white/40'}`} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-white/60 leading-relaxed border-t border-white/5 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
