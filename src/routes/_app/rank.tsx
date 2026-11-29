import { createFileRoute } from '@tanstack/react-router';
import { Trophy, TrendingUp } from 'lucide-react';
import { Reveal } from '@/components/afg/Reveal';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/_app/rank')({ head: () => pageHead('Leaderboard', 'A preview of the King Quant student leaderboard.'), component: Rank });
const ranks = [{ name: 'Meron T.', icon: '🦁', points: 840 }, { name: 'Dawit M.', icon: '🐼', points: 760 }, { name: 'Hana B.', icon: '🐨', points: 710 }, { name: 'Yonas A.', icon: '🐻', points: 680 }, { name: 'Selam G.', icon: '🐰', points: 640 }];
function Rank() {
  return <div className="px-5 pt-6"><p className="text-xs font-bold uppercase text-muted-foreground">King Quant community</p><h1 className="mt-2 font-display text-[40px] leading-tight font-bold">Little wins.<br />Big energy.</h1><p className="mt-2 text-sm text-muted-foreground">Sample leaderboard · this week</p>
    <Reveal className="mt-8"><div className="rounded-3xl bg-accent p-6 text-accent-foreground"><div className="flex justify-between"><Trophy size={32} /><span className="flex items-center gap-1 text-sm font-bold"><TrendingUp size={18} /> +5 places</span></div><p className="mt-8 font-display text-[64px] leading-none font-extrabold">#37</p><p className="mt-2 text-sm font-bold">Abeba K. · 120 QuantSpark</p></div></Reveal>
    <h2 className="mt-8 text-lg font-bold">This week’s scholars</h2><div className="mt-3 divide-y">{ranks.map((r, i) => <Reveal key={r.name} i={i}><div className="flex min-h-20 items-center gap-3"><span className="w-5 text-sm font-bold text-muted-foreground">{i + 1}</span><span className="grid h-12 w-12 place-items-center rounded-full bg-card text-2xl">{r.icon}</span><p className="min-w-0 flex-1 truncate font-semibold">{r.name}</p><p className="text-sm font-bold">{r.points}<span className="ml-1 text-xs">🪙</span></p></div></Reveal>)}</div>
  </div>;
}
