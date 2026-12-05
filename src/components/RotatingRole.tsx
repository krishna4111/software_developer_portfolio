import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface RotatingRoleProps {
  roles: readonly string[];
  intervalMs?: number;
}

export function RotatingRole({ roles, intervalMs = 2800 }: RotatingRoleProps) {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || roles.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, roles.length, shouldReduceMotion]);

  const activeRole = roles[index] ?? roles[0] ?? 'Full Stack Developer';

  if (shouldReduceMotion) {
    return <span className="block text-primary">{activeRole}</span>;
  }

  return (
    <span className="grid overflow-hidden">
      {/* Invisible sizers lock width & height to the largest role across all viewports (0 layout shift) */}
      {roles.map((role) => (
        <span
          key={`sizer-${role}`}
          aria-hidden="true"
          className="pointer-events-none invisible col-start-1 row-start-1 select-none"
        >
          {role}
        </span>
      ))}

      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activeRole}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="col-start-1 row-start-1 text-primary"
        >
          {activeRole}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
