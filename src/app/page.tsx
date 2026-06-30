import { Hero } from "@/components/sections/Hero";
import { Overview } from "@/components/sections/Overview";
import { Timeline } from "@/components/sections/Timeline";
import { Challenges } from "@/components/sections/Challenges";
import { Leaderboard } from "@/components/sections/Leaderboard";
import { Ranking } from "@/components/sections/Ranking";
import { Forum } from "@/components/sections/Forum";
import { Editorials } from "@/components/sections/Editorials";
import { Prizes } from "@/components/sections/Prizes";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background selection:bg-gold/30 selection:text-gold-glow">
      <Hero />
      <Overview />
      <Timeline />
      <Challenges />
      <Leaderboard />
      <Ranking />
      <Forum />
      <Editorials />
      <Prizes />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
