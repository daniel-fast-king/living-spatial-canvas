import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, RotateCcw, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Pressable } from '@/components/afg/Pressable';
import { Reveal } from '@/components/afg/Reveal';
import { questions, scoreAnswers } from '@/lib/catalog';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/_app/test')({ head: () => pageHead('Practice', 'Build your confidence with a sample freshman physics practice session.'), component: Practice });
function Practice() {
  const [stage, setStage] = useState<'pick' | 'quiz' | 'result'>('pick');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [mode, setMode] = useState('practice');
  const [seconds, setSeconds] = useState(600);
  const [end, setEnd] = useState(0);
  const q = questions[index];
  const selected = answers[index];
  useEffect(() => {
    document.body.dataset['quizActive'] = String(stage === 'quiz');
    return () => { delete document.body.dataset['quizActive']; };
  }, [stage]);
  useEffect(() => {
    if (stage !== 'quiz' || mode !== 'timed') return;
    const id = setInterval(() => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); setSeconds(s); if (s === 0) setStage('result'); }, 500);
    return () => clearInterval(id);
  }, [end, mode, stage]);
  const start = (m: string) => { setMode(m); setAnswers([]); setIndex(0); setSeconds(600); setEnd(Date.now() + 600000); setStage('quiz'); };
  return <div className="px-5 pt-6">
    <AnimatePresence mode="wait">
    {stage === 'pick' ? <motion.div key="pick" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <p className="text-xs font-bold uppercase text-muted-foreground">A little better, every day</p>
      <h1 className="mt-2 font-display text-[40px] leading-tight font-bold">You’ve got<br />this.</h1>
      <p className="mt-2 text-sm text-muted-foreground">Sample physics · 3 questions</p>
      <div className="mt-8 space-y-3">
        <Reveal><Pressable onPress={() => start('practice')} className="flex h-48 w-full flex-col justify-between rounded-3xl bg-accent p-6 text-accent-foreground"><span className="text-4xl">🎯</span><div className="flex items-end justify-between"><div><h2 className="text-xl font-bold">Practice mode</h2><p className="mt-1 text-xs">An explanation after every answer.</p></div><ArrowRight /></div></Pressable></Reveal>
        <Reveal i={1}><Pressable onPress={() => start('timed')} className="flex h-48 w-full flex-col justify-between rounded-3xl bg-ink p-6 text-ink-foreground"><Timer size={36} /><div className="flex items-end justify-between"><div><h2 className="text-xl font-bold">Timed test</h2><p className="mt-1 text-xs">10 minutes. Results at the end.</p></div><ArrowRight /></div></Pressable></Reveal>
      </div>
    </motion.div> : stage === 'quiz' && q ? <motion.div key={index} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }}>
      <div className="flex items-center justify-between text-sm font-semibold"><span>Question {index + 1}/{questions.length}</span><span className="rounded-full bg-accent px-3 py-2 text-accent-foreground">{mode === 'practice' ? 'Practice' : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`}</span></div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-2"><motion.div className="h-full bg-primary" animate={{ width: `${(index + 1) / questions.length * 100}%` }} /></div>
      <h1 className="mt-8 text-[26px] leading-snug font-bold">{q.text}</h1>
      <div className="mt-6 space-y-3">{q.options.map((o, i) => <Button key={o} variant="surface" disabled={selected !== undefined} onClick={() => setAnswers((a) => [...a, i])} className={`h-auto min-h-16 w-full justify-start whitespace-normal rounded-2xl border p-4 text-left text-base ${selected === i ? 'border-primary bg-accent text-accent-foreground' : 'bg-card'}`}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface-2 text-sm text-foreground">{String.fromCharCode(65 + i)}</span>{o}{selected === i && <Check className="ml-auto" />}</Button>)}</div>
      {selected !== undefined && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
        {mode === 'practice' && <div className="rounded-2xl border bg-card p-4"><p className="font-bold">{selected === q.answer ? '✅ Correct' : 'Not quite — keep going'}</p><p className="mt-2 text-sm text-muted-foreground">{q.why}</p></div>}
        <Button className="mt-4 w-full" onClick={() => index === questions.length - 1 ? setStage('result') : setIndex((i) => i + 1)}>{index === questions.length - 1 ? 'See results' : 'Continue'}<ArrowRight /></Button>
      </motion.div>}
      <Button variant="ghost" className="mt-5 w-full" onClick={() => { if (confirm('End the test? Answers so far are kept.')) setStage('result'); }}>End test</Button>
    </motion.div> : <motion.div key="result" initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
      <span className="text-6xl">🎉</span><h1 className="mt-5 text-3xl font-bold">Keep growing.</h1><p className="my-8 font-display text-[80px] leading-none font-extrabold">{scoreAnswers(answers)}<span className="text-muted-foreground">/{questions.length}</span></p><p className="text-sm text-muted-foreground">Physics · {mode === 'practice' ? 'Practice' : 'Timed test'}</p>
      <div className="mt-8 space-y-3 text-left">{questions.map((item, i) => <div key={item.text} className="rounded-2xl border bg-card p-4"><p className="text-sm font-bold">{answers[i] === item.answer ? '✓' : '○'} {item.text}</p><p className="mt-2 text-sm text-muted-foreground">{item.why}</p></div>)}</div>
      <Button className="mt-6 w-full" onClick={() => setStage('pick')}><RotateCcw /> Try again</Button><Button asChild variant="ghost" className="mt-2 w-full"><Link to="/home">Home</Link></Button>
    </motion.div>}
    </AnimatePresence>
  </div>;
}
