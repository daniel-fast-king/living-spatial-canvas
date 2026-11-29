import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowUpRight, BookOpen, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Pressable } from '@/components/afg/Pressable';
import { Reveal } from '@/components/afg/Reveal';
import { SpatialDeck } from '@/components/afg/SpatialDeck';
import { examYears, subjects } from '@/lib/catalog';
import { pageHead } from '@/lib/metadata';

export const Route = createFileRoute('/_app/exams')({
  validateSearch: (s: Record<string, unknown>) => ({
    year: examYears.includes(Number(s['year']) as typeof examYears[number]) ? Number(s['year']) : 0,
    subject: typeof s['subject'] === 'string' ? s['subject'] : '',
    paper: s['paper'] === 'Mid' || s['paper'] === 'Final' ? String(s['paper']) : '',
  }),
  head: () => pageHead('Past exams', 'Browse past exams by year, subject and paper.'),
  component: Exams,
});
function Exams() {
  const { year, subject, paper } = Route.useSearch();
  const nav = Route.useNavigate();
  return <div className="overflow-hidden pt-5">
    <div className="px-5">
      <p className="text-xs font-semibold uppercase text-muted-foreground">The archive · 2012—2017</p>
      <h1 className="mt-2 font-display text-[40px] leading-tight font-bold">{!year ? 'Past exams.' : !subject ? 'Pick a subject.' : !paper ? 'Mid or final?' : `${subject}.`}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{!year ? 'Your next good grade starts here.' : `${year}${subject ? ` / ${subject}` : ''}${paper ? ` / ${paper}` : ''}`}</p>
      {!!year && <Button variant="ghost" className="my-4" onClick={() => nav({ search: { year: subject ? year : 0, subject: paper ? subject : '', paper: '' } })}><ArrowLeft /> Back</Button>}
    </div>
    {!year ? <>
      <div className="mt-10">
        <SpatialDeck initial={3} height={280} items={examYears.map((y, i) => ({ key: String(y), onOpen: () => nav({ search: { year: y, subject: '', paper: '' } }), render: () => <div className={`flex h-full flex-col justify-between rounded-3xl border p-6 shadow-soft ${i % 3 === 0 ? 'bg-accent text-accent-foreground' : i % 3 === 1 ? 'bg-ink text-ink-foreground' : 'bg-card'}`}>
          <div className="flex justify-between"><BookOpen size={24} /><ArrowUpRight size={20} /></div>
          <div><p className="font-display text-[64px] font-extrabold leading-none">{y}</p><p className="mt-2 text-sm">Mid & final exams</p></div>
          <p className="text-[11px] font-bold uppercase">Arbaminch University</p>
        </div> }))} />
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 px-5">{examYears.map((y, i) => <Reveal key={y} i={i}><Pressable ariaLabel={`Choose ${y}`} onPress={() => nav({ search: { year: y, subject: '', paper: '' } })} className="flex w-full items-center justify-between rounded-2xl border bg-card p-4"><span className="text-lg font-bold">{y}</span><ArrowUpRight size={18} /></Pressable></Reveal>)}</div>
    </> : !subject ? <div className="grid grid-cols-2 gap-3 px-5">{subjects.map((s, i) => <Reveal key={s.name} i={i}><Pressable onPress={() => nav({ search: { year, subject: s.name, paper: '' } })} className="flex h-40 w-full flex-col justify-between rounded-3xl border bg-card p-5"><span className="text-4xl">{s.emoji}</span><span className="text-lg font-bold">{s.name}</span></Pressable></Reveal>)}</div>
    : !paper ? <div className="space-y-3 px-5">{['Mid', 'Final'].map((p, i) => <Reveal key={p} i={i}><Pressable onPress={() => nav({ search: { year, subject, paper: p } })} className={`flex h-36 w-full items-center justify-between rounded-3xl p-6 ${i === 0 ? 'bg-accent text-accent-foreground' : 'bg-ink text-ink-foreground'}`}><span className="text-3xl font-bold">{p === 'Mid' ? '📝' : '🎓'} {p}</span><ArrowUpRight /></Pressable></Reveal>)}</div>
    : <div className="px-5"><Reveal><div className="rounded-3xl bg-accent p-6 text-accent-foreground"><Layers size={32} /><h2 className="mt-8 text-2xl font-bold">{subject} · {paper} {year}</h2><p className="mt-2 text-sm">The original exam file hasn’t been added yet.</p></div></Reveal><Button asChild className="mt-5 w-full"><Link to="/test"><BookOpen /> Open sample practice</Link></Button></div>}
  </div>;
}
