import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { useState, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  onPress?: () => void;
  tilt?: boolean;
  ariaLabel?: string;
};

/** Touch surface: press-scale, finger-follow 3D tilt, ripple from the touch point, light glare. */
export function Pressable({ children, className, onPress, tilt = true, ariaLabel }: Props) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 260, damping: 22 });
  const sy = useSpring(py, { stiffness: 260, damping: 22 });
  const rotateX = useTransform(sy, [0, 1], [7, -7]);
  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const glare = useTransform(
    [sx, sy],
    ([x, y]) => `radial-gradient(circle at ${Number(x) * 100}% ${Number(y) * 100}%, oklch(1 0 0 / 70%), transparent 55%)`,
  );
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [active, setActive] = useState(false);

  const track = (e: PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };

  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      onPointerDown={(e) => {
        track(e);
        setActive(true);
        const r = e.currentTarget.getBoundingClientRect();
        const id = Date.now() + Math.random();
        setRipples((p) => [...p, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
        setTimeout(() => setRipples((p) => p.filter((q) => q.id !== id)), 650);
      }}
      onPointerMove={(e) => (active || e.pointerType === "mouse") && track(e)}
      onPointerUp={() => setActive(false)}
      onPointerLeave={() => {
        setActive(false);
        px.set(0.5);
        py.set(0.5);
      }}
      onClick={() => setTimeout(() => onPress?.(), 140)}
      whileTap={reduce ? {} : { scale: 0.96 }}
      transition={{ duration: 0.15 }}
      style={tilt && !reduce ? { rotateX, rotateY, transformPerspective: 700 } : undefined}
      className={cn("relative isolate overflow-hidden text-left outline-hidden focus-visible:ring-3 focus-visible:ring-ring", className)}
    >
      {children}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 opacity-0 transition-opacity duration-300"
        style={{
          opacity: active ? 0.35 : 0,
          background: glare,
        }}
      />
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden
          className="pointer-events-none absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-20"
          style={{ left: r.x, top: r.y, animation: "ripple 650ms ease-out forwards" }}
        />
      ))}
    </motion.button>
  );
}
