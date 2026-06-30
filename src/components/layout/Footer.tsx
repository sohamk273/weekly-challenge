import Link from "next/link";
import { Terminal, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Terminal className="w-8 h-8 text-gold" />
              <span className="font-bold text-2xl tracking-wider">
                CODE<span className="text-gold">CELL</span>
              </span>
            </Link>
            <p className="text-white/60 max-w-sm mb-8">
              An elite 8-week coding arena inspired by the strategic depth of chess. Every move matters, every line counts.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-black transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-black transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-black transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="#challenges" className="hover:text-gold transition-colors">Challenges</Link></li>
              <li><Link href="#leaderboard" className="hover:text-gold transition-colors">Leaderboard</Link></li>
              <li><Link href="#forum" className="hover:text-gold transition-colors">The Analysis Room</Link></li>
              <li><Link href="#editorials" className="hover:text-gold transition-colors">Editorials</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Support</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="#faq" className="hover:text-gold transition-colors">FAQ</Link></li>
              <li><Link href="#contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-gold transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Chessboard pattern bottom border */}
        <div className="w-full h-2 flex mb-8">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={`flex-1 ${i % 2 === 0 ? 'bg-white/10' : 'bg-transparent'}`} />
          ))}
        </div>

        <div className="text-center text-white/40 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} TSEC CodeCell. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for the Elite.</p>
        </div>
      </div>
    </footer>
  );
}
