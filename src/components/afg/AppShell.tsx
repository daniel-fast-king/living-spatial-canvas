import { Link, useLocation, useRouter } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen, ChevronLeft, FlaskConical, Home, Menu, Sparkles, Trophy, User, X, Gift, BarChart3,
  Download, Bookmark, Megaphone, Settings, MessageCircle, Share2, Info, Send,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { t } from "@/lib/i18n";

const tabs = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/exams", label: "Exams", icon: BookOpen },
  { to: "/test", label: "Test", icon: FlaskConical },
  { to: "/rank", label: "Rank", icon: Trophy },
  { to: "/me", label: "Me", icon: User },
] as const;

const titles: Record<string, string> = { "/home": "Home", "/exams": "Past exams", "/test": "Test your self", "/rank": "Leaderboard", "/me": "Me" };

const drawerItems = [
  { icon: Gift, label: "Rewards", to: "/rank" },
  { icon: Trophy, label: "Leaderboard", to: "/rank" },
  { icon: BarChart3, label: "My profile", to: "/me" },
  { icon: Download, label: "Downloads", to: "/me" },
  { icon: Bookmark, label: "Bookmarks", to: "/me" },
  { icon: Megaphone, label: "Announcements", to: "/home", dot: true },
  { icon: Settings, label: "Settings", to: "/me" },
  { icon: MessageCircle, label: "Help and feedback", to: "/me" },
  { icon: Share2, label: "Share app", to: "/home" },
  { icon: Info, label: "About", to: "/me" },
] as const;

function useOnline() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const u = () => setOn(navigator.onLine);
    u();
    addEventListener("online", u);
    addEventListener("offline", u);
    return () => { removeEventListener("online", u); removeEventListener("offline", u); };
  }, []);
  return on;
}

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const router = useRouter();
  const [drawer, setDrawer] = useState(false);
  const [ai, setAi] = useState(false);
  const online = useOnline();
  const root = tabs.some((x) => x.to === pathname);
  const title = titles[pathname] ?? "AFG";
  const showAi = ["/home", "/test", "/exams"].includes(pathname);

  // Edge swipe from left opens the drawer.
  const startX = useRef<number | null>(null);

  return (
    <div
      className="relative mx-auto min-h-screen max-w-[430px] overflow-x-clip bg-background"
      onTouchStart={(e) => { const x = e.touches[0]?.clientX ?? 99; startX.current = x < 24 ? x : null; }}
      onTouchMove={(e) => { if (startX.current !== null && (e.touches[0]?.clientX ?? 0) - startX.current > 60) { setDrawer(true); startX.current = null; } }}
    >
      <motion.div animate={{ x: drawer ? "5%" : 0 }} transition={{ duration: 0.25, ease: "easeOut" }}>
        <header className="sticky top-0 z-40 grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-2 bg-background/75 px-4 pt-[max(env(safe-area-inset-top),10px)] pb-2 backdrop-blur-xl">
          <motion.button
            whileTap={{ scale: 0.9 }}
            aria-label={root ? "Open menu" : "Back"}
            onClick={() => (root ? setDrawer(true) : router.history.back())}
            className="grid h-12 w-12 place-items-center rounded-full bg-card shadow-soft"
          >
            {root ? <Menu size={20} /> : <ChevronLeft size={22} />}
          </motion.button>
          <p className="truncate text-center text-[11px] font-extrabold tracking-[0.18em] uppercase">{title}</p>
          <div className="flex h-10 items-center gap-1 rounded-full bg-accent px-3 text-sm font-bold text-accent-foreground">
            🪙 120
          </div>
        </header>
        <AnimatePresence>
          {!online && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden bg-destructive text-center text-xs font-semibold text-destructive-foreground">
              <p className="py-1.5">{t.offline}</p>
            </motion.div>
          )}
        </AnimatePresence>
        <main className="pb-36">{children}</main>
      </motion.div>

      {/* Bottom bar */}
      <nav className="fixed inset-x-0 bottom-[max(env(safe-area-inset-bottom),16px)] z-40 mx-auto flex w-[calc(100%-24px)] max-w-[406px] items-center justify-between rounded-full border bg-card/90 p-1.5 shadow-float backdrop-blur-xl">
        {tabs.map((tab) => {
          const active = pathname === tab.to;
          const Icon = tab.icon;
          const center = tab.to === "/test";
          if (center)
            return (
              <Link key={tab.to} to={tab.to} aria-label={tab.label} className="relative -mt-12 shrink-0">
                <motion.span whileTap={{ scale: 0.9 }} className="grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground ring-6 ring-background shadow-float">
                  <Icon size={24} />
                </motion.span>
              </Link>
            );
          return (
            <Link key={tab.to} to={tab.to} aria-label={tab.label} onClick={() => active && scrollTo({ top: 0, behavior: "smooth" })} className="relative shrink-0">
              <motion.span
                whileTap={{ scale: 0.9 }}
                layout
                className={`relative flex h-12 items-center justify-center gap-1.5 rounded-full ${active ? "px-4 text-primary-foreground" : "w-12 bg-background text-muted-foreground"}`}
              >
                {active && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <Icon size={20} className="relative" />
                {active && <span className="relative text-sm font-semibold">{tab.label}</span>}
              </motion.span>
            </Link>
          );
        })}
      </nav>

      {/* Ask AI */}
      <AnimatePresence>
        {showAi && !ai && (
          <motion.button
            initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setAi(true)}
            className="fixed right-[max(16px,calc(50%-199px))] bottom-[108px] z-40 flex h-12 items-center gap-2 rounded-full bg-ai px-4 text-sm font-bold text-primary-foreground shadow-float"
          >
            <Sparkles size={18} /> {t.askAi}
          </motion.button>
        )}
      </AnimatePresence>
      <AiSheet open={ai} onClose={() => setAi(false)} />

      {/* Drawer */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div key="dim" className="fixed inset-0 z-50 bg-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.aside
              key="drawer"
              drag="x" dragConstraints={{ left: -300, right: 0 }} dragElastic={0.05}
              onDragEnd={(_, i) => i.offset.x < -60 && setDrawer(false)}
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 z-50 flex w-[82%] max-w-[300px] flex-col overflow-y-auto rounded-r-[28px] bg-card p-5 pt-[max(env(safe-area-inset-top),20px)]"
            >
              <div className="flex items-start justify-between">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-accent text-3xl">🦊</div>
                <button aria-label="Close menu" onClick={() => setDrawer(false)} className="grid h-12 w-12 place-items-center rounded-full bg-surface-2"><X size={18} /></button>
              </div>
              <p className="mt-3 text-xl font-extrabold tracking-tight">Abeba K.</p>
              <div className="mt-1 flex gap-2 text-xs font-semibold">
                <span className="rounded-full bg-surface-2 px-2.5 py-1">🥉 Starter</span>
                <span className="rounded-full bg-primary px-2.5 py-1 text-primary-foreground">Rank #37</span>
              </div>
              <ul className="mt-6 space-y-1">
                {drawerItems.map((d, i) => (
                  <motion.li key={d.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.03 }}>
                    <Link to={d.to} onClick={() => setDrawer(false)} className="flex h-12 items-center gap-3 rounded-2xl px-3 font-medium transition-colors hover:bg-surface-2 active:bg-surface-2">
                      <d.icon size={20} className="text-muted-foreground" />
                      <span className="min-w-0 flex-1 truncate">{d.label}</span>
                      {"dot" in d && <span className="h-2 w-2 rounded-full bg-destructive" />}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-auto pt-6 text-[11px] tracking-widest text-muted-foreground uppercase">King Quant community</p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function AiSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [msgs, setMsgs] = useState<{ me: boolean; text: string }[]>([
    { me: false, text: "Hi! Ask me anything about your freshman courses ✨" },
  ]);
  const [v, setV] = useState("");
  const send = () => {
    if (!v.trim()) return;
    setMsgs((m) => [...m, { me: true, text: v }, { me: false, text: "AI answers are coming soon — this is a preview of the chat." }]);
    setV("");
  };
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, i) => i.offset.y > 100 && onClose()}
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto flex h-[72vh] max-w-[430px] flex-col rounded-t-[28px] bg-card p-5 pb-[max(env(safe-area-inset-bottom),16px)]"
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-foreground/15" />
            <p className="flex items-center gap-2 text-lg font-extrabold"><Sparkles size={18} /> Ask AI</p>
            <div className="mt-4 flex-1 space-y-2 overflow-y-auto">
              {msgs.map((m, i) => (
                <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-[15px] ${m.me ? "ml-auto bg-primary text-primary-foreground" : "bg-surface-2"}`}>{m.text}</motion.p>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(); }} className="mt-3 flex gap-2">
              <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Ask about physics, math…" className="h-12 min-w-0 flex-1 rounded-full bg-surface-2 px-4 outline-hidden focus:ring-2 focus:ring-ring" />
              <motion.button whileTap={{ scale: 0.9 }} aria-label="Send" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Send size={18} /></motion.button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
