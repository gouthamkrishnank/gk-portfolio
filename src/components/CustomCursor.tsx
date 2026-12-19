import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Modern desktop cursor enhancement that keeps the native mouse pointer
 * clearly visible while adding a smooth trailing spotlight ring and click ripple.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const ringX = useSpring(mouseX, { stiffness: 300, damping: 26, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 300, damping: 26, mass: 0.45 });

  const glowX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.8 });
  const glowY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.8 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"], [data-cursor="interactive"]'),
      );
      setHoveringInteractive(interactive);
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] hidden lg:block" aria-hidden="true">
      {/* Subtle wide spotlight aura following pointer */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="fixed left-0 top-0 -ml-36 -mt-36 h-72 w-72 rounded-full bg-indigo-500/[0.06] blur-3xl"
      />
      {/* Crisp trailing modern ring around the visible native cursor */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 0.9 : 0,
          scale: pressed ? 0.72 : hoveringInteractive ? 1.55 : 1,
          borderColor: hoveringInteractive ? 'rgba(129, 140, 248, 0.85)' : 'rgba(129, 140, 248, 0.45)',
        }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full border bg-indigo-500/[0.05]"
      />
    </div>
  );
}
