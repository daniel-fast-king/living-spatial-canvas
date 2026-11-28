import { animate, motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

type Item = { key: string; render: (active: boolean) => ReactNode; onOpen?: () => void };

function Card({ i, pos, item, active }: { i: number; pos: MotionValue<number>; item: Item; active: boolean }) {
  const off = useTransform(pos, (p) => i - p);
  const x = useTransform(off, (o) => `${o * 62}%`);
  const rotateY = useTransform(off, (o) => Math.max(-60, Math.min(60, o * -38)));
  const z = useTransform(off, (o) => -Math.abs(o) * 140);
  const scale = useTransform(off, (o) => 1 - Math.min(Math.abs(o), 2) * 0.08);
  const opacity = useTransform(off, (o) => 1 - Math.min(Math.abs(o), 2.6) * 0.32);
  const zIndex = useTransform(off, (o) => 100 - Math.round(Math.abs(o) * 10));
  return (
    <motion.div
      className="absolute inset-0 [transform-style:preserve-3d]"
      style={{ x, rotateY, z, scale, opacity, zIndex }}
      onTap={() => active && item.onOpen?.()}
    >
      {item.render(active)}
    </motion.div>
  );
}

/** Spatial browsing: a 3D cover-flow you drag through with a finger. Tap the front card to open. */
export function SpatialDeck({ items, height = 300, initial = 0 }: { items: Item[]; height?: number; initial?: number }) {
  const pos = useMotionValue(initial);
  const [idx, setIdx] = useState(initial);
  useEffect(() => pos.on("change", (v) => setIdx(Math.round(v))), [pos]);

  const snap = (to: number) => {
    const t = Math.max(0, Math.min(items.length - 1, to));
    animate(pos, t, { type: "spring", stiffness: 220, damping: 26 });
  };

  return (
    <div>
      <motion.div
        className="relative mx-auto w-[62%] touch-pan-y select-none"
        style={{ height, perspective: 1000 }}
        onPan={(_, info) => pos.set(Math.max(-0.4, Math.min(items.length - 0.6, pos.get() - info.delta.x / 180)))}
        onPanEnd={(_, info) => snap(Math.round(pos.get() - info.velocity.x / 900))}
      >
        {items.map((it, i) => (
          <Card key={it.key} i={i} pos={pos} item={it} active={i === idx} />
        ))}
      </motion.div>
      <div className="mt-5 flex justify-center gap-1.5">
        {items.map((it, i) => (
          <button
            key={it.key}
            aria-label={`Go to ${it.key}`}
            onClick={() => snap(i)}
            className={`h-2 rounded-full transition-all duration-300 ${i === idx ? "w-6 bg-foreground" : "w-2 bg-foreground/20"}`}
          />
        ))}
      </div>
    </div>
  );
}
