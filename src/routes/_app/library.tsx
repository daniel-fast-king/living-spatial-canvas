import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Pressable } from '@/components/afg/Pressable';
import { subjects } from '@/lib/catalog';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/_app/library')({
  validateSearch: (s: Record<string, unknown>) => ({ kind: typeof s['kind'] === 'string' ? s['kind'] : 'notes' }),
  head: () => pageHead('Study library', 'Browse subject notes, slides and study materials.'), component: Library,
});
const slides = [{ title: 'Motion, made simple.', body: 'Motion is a change in position over time. Choose a reference point, then describe where an object moves.', formula: 'Distance / Time = Speed' }, { title: 'Speed vs. velocity', body: 'Speed tells us how fast. Velocity also gives a direction. A car moving east at 10 m/s has a velocity.', formula: 'Velocity = Displacement / Time' }, { title: 'A little practice', body: 'A cyclist travels 120 metres in 20 seconds. Divide distance by time: their average speed is 6 m/s.', formula: '120 m / 20 s = 6 m/s' }];
function Library() {
  const { kind } = Route.useSearch();
  const [subject, setSubject] = useState('');
  const [read, setRead] = useState(false);
  const [slide, setSlide] = useState(0);
  const title = kind === 'slides' ? 'Slides.' : kind === 'materials' ? 'Study materials.' : 'Short notes.';
  const item = slides[slide] ?? slides[0];
  return <div className="px-5 pt-6"><p className="text-xs font-bold uppercase text-muted-foreground">Your pocket library</p><h1 className="mt-2 text-[40px] font-bold leading-tight">{title}</h1>
    {subject && <Button variant="ghost" className="mt-3" onClick={() => { setSubject(''); setRead(false); }}><ArrowLeft /> Subjects</Button>}
    {!subject ? <div className="mt-6 grid grid-cols-2 gap-3">{subjects.map((s) => <Pressable key={s.name} onPress={() => setSubject(s.name)} className="flex h-36 w-full flex-col justify-between rounded-3xl border bg-card p-5"><span className="text-3xl">{s.emoji}</span><span className="font-bold">{s.name}</span></Pressable>)}</div>
    : subject !== 'Physics' || kind === 'materials' ? <div className="mt-8 rounded-3xl border bg-card p-8 text-center"><BookOpen className="mx-auto" size={40} /><p className="mt-4 font-bold">A fresh page awaits.</p><p className="mt-2 text-sm text-muted-foreground">{subject} {kind} haven’t been added yet.</p></div>
    : !read ? <><p className="mt-6 text-sm text-muted-foreground">Physics · Sample lesson</p><Pressable onPress={() => setRead(true)} className="mt-3 flex h-48 w-full flex-col justify-between rounded-3xl bg-accent p-6 text-accent-foreground"><BookOpen size={30} /><div><p className="text-2xl font-bold">Motion & speed</p><p className="mt-1 text-sm">{kind === 'slides' ? '3 slides' : '3 min read'} · Ready</p></div></Pressable></>
    : kind === 'slides' && item ? <div className="mt-6"><div className="flex min-h-96 flex-col justify-between rounded-3xl bg-ink p-7 text-ink-foreground"><span className="text-xs uppercase">Physics / {slide + 1} of 3</span><h2 className="my-5 text-3xl font-bold">{item.title}</h2><p className="text-sm leading-relaxed">{item.body}</p><p className="mt-6 rounded-2xl bg-accent p-4 text-center font-bold text-accent-foreground">{item.formula}</p></div><div className="mt-4 flex justify-between"><Button variant="outline" size="icon" aria-label="Previous slide" disabled={slide === 0} onClick={() => setSlide((s) => s - 1)}><ArrowLeft /></Button><Button size="icon" aria-label="Next slide" disabled={slide === slides.length - 1} onClick={() => setSlide((s) => s + 1)}><ArrowRight /></Button></div></div>
    : <article className="mt-6 space-y-8">{slides.map((s) => <section key={s.title}><h2 className="text-2xl font-bold">{s.title}</h2><p className="mt-3 text-base leading-relaxed text-muted-foreground">{s.body}</p><p className="mt-4 rounded-2xl bg-accent p-5 text-center font-semibold text-accent-foreground">{s.formula}</p></section>)}</article>}
  </div>;
}
