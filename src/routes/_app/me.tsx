import { createFileRoute } from '@tanstack/react-router';
import { Moon, Sun, Monitor, Download, Bookmark, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/afg/Reveal';
import { useTheme, type ThemeMode } from '@/lib/theme';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/_app/me')({ head: () => pageHead('Profile & settings', 'Your AFG profile, study progress and appearance settings.'), component: Me });
function Me() {
  const { mode, setMode } = useTheme();
  const modes: { key: ThemeMode; label: string; icon: typeof Sun }[] = [{ key: 'light', label: 'Light', icon: Sun }, { key: 'dark', label: 'Dark', icon: Moon }, { key: 'auto', label: 'Auto', icon: Monitor }];
  return <div className="px-5 pt-6"><div className="flex items-center gap-4"><span className="grid h-20 w-20 place-items-center rounded-3xl bg-accent text-4xl">🦊</span><div><p className="text-xs text-muted-foreground">Sample profile</p><h1 className="text-2xl font-extrabold">Abeba Kebede</h1><p className="mt-1 text-sm">🥉 Starter · Rank #37</p></div></div>
    <Reveal className="mt-8"><h2 className="text-lg font-bold">Your study rhythm</h2><div className="mt-3 grid grid-cols-2 gap-3"><div className="rounded-3xl bg-card p-5"><p className="text-xs text-muted-foreground">Streak</p><p className="mt-3 text-3xl font-bold">🔥 3d</p></div><div className="rounded-3xl bg-accent p-5 text-accent-foreground"><p className="text-xs">QuantSpark</p><p className="mt-3 text-3xl font-bold">120</p></div></div></Reveal>
    <Reveal className="mt-8"><h2 className="text-lg font-bold">Appearance</h2><div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-surface-2 p-1.5">{modes.map((m) => <Button key={m.key} variant={mode === m.key ? 'default' : 'ghost'} aria-pressed={mode === m.key} onClick={() => setMode(m.key)} className="rounded-xl px-2"><m.icon /> {m.label}</Button>)}</div></Reveal>
    <Reveal className="mt-8"><h2 className="text-lg font-bold">Your library</h2><div className="mt-3 divide-y"><div className="flex items-center gap-3 py-5"><Download size={20} /><span className="flex-1 font-semibold">Downloads</span><span className="text-xs text-muted-foreground">No files added yet</span></div><div className="flex items-center gap-3 py-5"><Bookmark size={20} /><span className="flex-1 font-semibold">Bookmarks</span><span className="text-xs text-muted-foreground">Nothing saved yet</span></div></div></Reveal>
    <div className="mt-8 border-t pt-6"><p className="flex items-center gap-2 font-semibold"><Info size={18} /> Arbaminch Freshman Guide</p><p className="mt-2 text-sm text-muted-foreground">King Quant community<br />e9hemera.io production</p></div>
  </div>;
}
