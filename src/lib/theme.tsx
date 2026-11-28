import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type ThemeMode = "light" | "dark" | "auto";
const KEY = "afg-theme";

const Ctx = createContext<{ mode: ThemeMode; setMode: (m: ThemeMode) => void; isDark: boolean }>({
  mode: "auto",
  setMode: () => {},
  isDark: false,
});

/** Runs before paint (inlined in the document head) to avoid a theme flash. */
export const themeBootScript = `(function(){try{var m=localStorage.getItem('${KEY}')||'auto';var d=m==='dark'||(m==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d)}catch(e){}})()`;

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>("auto");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = (localStorage.getItem(KEY) as ThemeMode | null) ?? "auto";
    setModeState(saved);
  }, []);

  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const d = mode === "dark" || (mode === "auto" && mq.matches);
      document.documentElement.classList.toggle("dark", d);
      setIsDark(d);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [mode]);

  const setMode = (m: ThemeMode) => {
    localStorage.setItem(KEY, m);
    setModeState(m);
  };

  return <Ctx.Provider value={{ mode, setMode, isDark }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
