import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AFG · Arbaminch Freshman Guide" },
      { name: "description", content: "Your Arbaminch freshman guide: past exams, notes, slides and practice tests." },
      { property: "og:title", content: "AFG · Arbaminch Freshman Guide" },
      { property: "og:description", content: "Your Arbaminch freshman guide: past exams, notes, slides and practice tests." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Launch,
});

function Logo({ size = 104 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size }} className="grid place-items-center rounded-[28%] bg-primary text-primary-foreground shadow-float">
      <span className="font-display text-[38%] font-extrabold tracking-tighter">afg</span>
    </div>
  );
}

function Launch() {
  const nav = useNavigate();
  const [stage, setStage] = useState<"splash" | "welcome">("splash");

  useEffect(() => {
    const id = setTimeout(() => {
      if (localStorage.getItem("afg-welcome-seen")) nav({ to: "/home" });
      else setStage("welcome");
    }, 2200);
    return () => clearTimeout(id);
  }, [nav]);

  return (
    <div className="relative mx-auto min-h-screen max-w-[430px] overflow-hidden bg-background">
      <AnimatePresence mode="wait">
        {stage === "splash" ? (
          <motion.div key="s" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.4 }} className="flex min-h-screen flex-col items-center justify-center">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-2/3 opacity-60" style={{ background: "radial-gradient(60% 50% at 50% 35%, color-mix(in oklab, var(--glow) 45%, transparent), transparent)" }} />
            <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 180, damping: 14 }}>
              <div style={{ animation: "float-y 3s ease-in-out infinite" }}><Logo /></div>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="absolute bottom-[max(env(safe-area-inset-bottom),40px)] text-center">
              <p className="text-[11px] tracking-[0.4em] text-muted-foreground">MADE WITH</p>
              <div className="relative mx-auto my-2 h-px w-24 overflow-hidden bg-foreground/15">
                <span className="absolute inset-y-0 w-1/2 bg-linear-to-r from-transparent via-foreground to-transparent" style={{ animation: "shine 1.6s ease-in-out infinite" }} />
              </div>
              <p className="text-sm font-bold">King Quant community</p>
              <p className="text-xs text-muted-foreground">e9hemera.io production</p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div key="w" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="flex min-h-screen flex-col p-4 pt-20">
            <div className="relative flex flex-1 flex-col rounded-[36px] bg-accent p-7 pt-16 text-accent-foreground">
              <div className="absolute -top-[46px] left-1/2 -translate-x-1/2 rounded-[32%] ring-8 ring-background"><Logo size={92} /></div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-display text-[64px] leading-[0.9] font-light tracking-tighter">welcome</motion.h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-4 text-[17px] leading-snug font-medium opacity-80">
                Your Arbaminch freshman guide: past exams, notes, slides and practice tests — all in your pocket, even offline.
              </motion.p>
              <div className="mt-auto grid grid-cols-3 gap-2 pt-8 text-center text-xs font-bold">
                {["📚 2012–17", "📴 Offline", "🪙 Coins"].map((x, i) => (
                  <motion.span key={x} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 + i * 0.06 }} className="rounded-full bg-background/70 py-2.5 text-foreground">{x}</motion.span>
                ))}
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => { localStorage.setItem("afg-welcome-seen", "1"); nav({ to: "/home" }); }}
              className="mt-4 mb-[max(env(safe-area-inset-bottom),8px)] flex h-16 items-center justify-between rounded-full bg-primary pr-2 pl-7 text-lg font-bold text-primary-foreground"
            >
              Get started
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground"><ArrowRight /></span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
