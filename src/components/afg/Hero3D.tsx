import { lazy, Suspense, useEffect, useState, type MutableRefObject } from "react";
import { useTheme } from "@/lib/theme";

const Scene = lazy(() => import("./Hero3DScene"));

/** Client-only live 3D hero. Colors follow the active theme palette. */
export function Hero3D({ progress }: { progress: MutableRefObject<number> }) {
  const [mounted, setMounted] = useState(false);
  const { isDark } = useTheme();
  useEffect(() => setMounted(true), []);
  const palette = isDark
    ? { primary: "#3EF08A", second: "#E8EEF2", ink: "#1C242B" }
    : { primary: "#C6FF33", second: "#FF1F8E", ink: "#111111" };
  return (
    <div className="absolute inset-0">
      {mounted && (
        <Suspense fallback={null}>
          <Scene {...palette} progress={progress} />
        </Suspense>
      )}
    </div>
  );
}
