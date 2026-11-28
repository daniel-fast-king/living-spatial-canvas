import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight, ChevronUp } from "lucide-react";
import { Hero3D } from "@/components/afg/Hero3D";
import { Pressable } from "@/components/afg/Pressable";
import { Reveal } from "@/components/afg/Reveal";
import { t } from "@/lib/i18n";

export const Route = createFileRoute("/_app/home")({
  head: () => ({
    meta: [
      { title: "Home · AFG" },
      { name: "description", content: "Pick up where you stopped: past exams, materials, slides, notes and tests." },
      { property: "og:title", content: "Home · AFG" },
      { property: "og:description", content: "Pick up where you stopped: past exams, materials, slides, notes and tests." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const week = [
  { d: "Mon", h: 62 }, { d: "Tue", h: 82 }, { d: "Wed", h: 48 }, { d: "Thu", h: 94 },
  { d: "Fri", h: 0 }, { d: "Sat", h: 70 }, { d: "Sun", h: 78 },
];

function HomePage() {
  const nav = useNavigate();
  const hero = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => (progress.current = v));
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.7], ["blur(0px)", "blur(8px)"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  const tiles = [
    { k: "exams", emoji: "📚", title: t.pastExams, sub: t.pastExamsSub, cls: "col-span-2 h-40 bg-primary text-primary-foreground", to: "/exams" as const },
    { k: "mat", emoji: "📖", title: t.materials, sub: t.materialsSub, cls: "h-44 bg-accent text-accent-foreground", to: "/exams" as const },
    { k: "ppt", emoji: "🖥️", title: t.pptx, sub: t.pptxSub, cls: "h-44 bg-hot text-hot-foreground", to: "/exams" as const },
    { k: "notes", emoji: "📝", title: t.notes, sub: t.notesSub, cls: "h-44 border bg-card", to: "/exams" as const },
    { k: "test", emoji: "🧪", title: t.test, sub: t.testSub, cls: "h-44 bg-ai text-primary-foreground", to: "/test" as const },
  ];

  return (
    <div>
      {/* Live 3D hero with scroll-driven exit */}
      <section ref={hero} className="relative h-[620px]">
        <div className="sticky top-16 h-[520px] overflow-hidden">
          <motion.div style={{ scale: sceneScale, opacity: fade }} className="absolute inset-x-0 top-24 h-[380px]">
            <div className="absolute inset-0 rounded-full opacity-50 blur-3xl" style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--glow) 60%, transparent), transparent)" }} />
            <Hero3D progress={progress} />
          </motion.div>
          <motion.div style={{ y: y1, opacity: fade, filter: blur }} className="pointer-events-none relative z-10 px-5 pt-2">
            <p className="text-sm text-muted-foreground">Welcome back,</p>
            <p className="text-base font-semibold">Abeba Kebede</p>
            <h1 className="mt-3 font-display text-[64px] leading-[0.86] font-extrabold tracking-[-0.05em] uppercase">
              {t.greet1}
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">{t.greet2}</span>
                <span className="absolute inset-x-[-4px] bottom-1 -z-0 h-5 rounded-full bg-accent" />
              </span>
            </h1>
            <p className="mt-3 text-[15px] text-muted-foreground">{t.pickUp}</p>
          </motion.div>
          <motion.div style={{ y: y2, opacity: fade }} className="absolute bottom-6 left-5 z-10 flex gap-2">
            <span className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">Nov, 29</span>
            <span className="rounded-full border bg-card px-4 py-2 text-sm font-medium">🔥 3 day streak</span>
          </motion.div>
          <motion.div style={{ opacity: fade }} className="absolute right-5 bottom-6 z-10 flex flex-col items-center text-[11px] text-muted-foreground">
            <ChevronUp size={14} className="animate-bounce" /> Scroll
          </motion.div>
        </div>
      </section>

      {/* Bento */}
      <section className="relative z-10 -mt-6 rounded-t-[36px] bg-background px-5 pt-6">
        <div className="grid grid-cols-2 gap-3 [perspective:900px]">
          {tiles.map((x, i) => (
            <Reveal key={x.k} i={i} className={x.cls.includes("col-span-2") ? "col-span-2" : ""}>
              <Pressable onPress={() => nav({ to: x.to })} className={`flex w-full flex-col justify-between rounded-3xl p-4 ${x.cls}`}>
                <span className="absolute -top-8 -right-8 h-28 w-28 rounded-full bg-current opacity-10" />
                <div className="flex items-start justify-between">
                  <span className="text-4xl">{x.emoji}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-background/20"><ArrowUpRight size={18} /></span>
                </div>
                <div>
                  <p className="text-[17px] leading-tight font-extrabold tracking-tight uppercase">{x.title}</p>
                  <p className="mt-0.5 text-xs font-medium opacity-75">{x.sub}</p>
                </div>
              </Pressable>
            </Reveal>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <Reveal i={0}>
            <div className="rounded-3xl border bg-card p-4">
              <p className="text-xs text-muted-foreground">Streak</p>
              <p className="mt-1 font-display text-3xl font-extrabold tracking-tight">🔥 3d</p>
            </div>
          </Reveal>
          <Reveal i={1}>
            <div className="rounded-3xl border bg-card p-4">
              <p className="text-xs text-muted-foreground">QuantSpark</p>
              <p className="mt-1 font-display text-3xl font-extrabold tracking-tight">🪙 120</p>
              <p className="text-[11px] font-semibold text-muted-foreground">🥉 Starter</p>
            </div>
          </Reveal>
        </div>

        {/* Study time */}
        <Reveal className="mt-8">
          <p className="text-sm text-muted-foreground">This week</p>
          <h2 className="font-display text-[40px] leading-none font-light tracking-[-0.04em]">
            Study time <br />
            <span className="font-extrabold">4h 32min</span>
            <sup className="ml-1 text-base font-medium">(6)</sup>
          </h2>
        </Reveal>
        <Reveal className="mt-4">
          <div className="rounded-[32px] bg-ink p-4 text-ink-foreground">
            <div className="relative flex h-48 items-end justify-between gap-2">
              {week.map((w, i) => (
                <div key={w.d} className="flex h-full flex-1 items-end">
                  {w.h ? (
                    <motion.div
                      initial={{ height: 0 }} whileInView={{ height: `${w.h}%` }} viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className="flex w-full items-end justify-center rounded-full bg-ink-foreground pb-3 text-[11px] font-semibold text-ink"
                    >{w.d}</motion.div>
                  ) : (
                    <div className="flex h-[55%] w-full items-end justify-center rounded-full border border-dashed border-ink-foreground/50 pb-3 text-[11px] text-ink-foreground/70">{w.d}</div>
                  )}
                </div>
              ))}
              <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-6 h-28 w-full">
                <motion.path
                  d="M0 70 C 30 60, 50 40, 80 45 S 120 75, 150 30 S 200 85, 225 60 S 270 40, 300 55"
                  fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.3 }}
                />
              </svg>
            </div>
          </div>
        </Reveal>

        {/* In progress */}
        <Reveal className="mt-3">
          <Pressable onPress={() => nav({ to: "/test" })} className="w-full rounded-[32px] bg-accent p-5 text-accent-foreground">
            <div className="flex justify-between">
              <span className="rounded-full border border-current px-4 py-1.5 text-sm font-medium">In progress</span>
              <span className="rounded-full bg-background px-4 py-1.5 text-sm font-semibold text-foreground">2h 47min</span>
            </div>
            <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
              <div className="relative h-24 w-24">
                <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="5" />
                  <motion.circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 0.56 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
                </svg>
                <span className="absolute inset-0 grid place-items-center text-lg font-extrabold">56%</span>
              </div>
              <p className="font-display text-[28px] leading-[1] font-medium tracking-tight">Physics · Mid 2015</p>
            </div>
          </Pressable>
        </Reveal>

        {/* Marquee */}
        <div className="-mx-5 mt-10 overflow-hidden border-y py-4">
          <div className="flex w-max gap-8 font-display text-4xl font-extrabold tracking-tight whitespace-nowrap uppercase" style={{ animation: "marquee 18s linear infinite" }}>
            {Array.from({ length: 2 }).flatMap((_, k) =>
              ["Physics ⚛️", "Math ➗", "Logic 🧩", "English 📖", "Geography 🌍", "Psychology 🧠"].map((s) => <span key={k + s}>{s}</span>),
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
