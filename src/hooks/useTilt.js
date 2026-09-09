import { useRef, useCallback } from 'react';

/**
 * Attaches a subtle pointer-following 3D tilt to an element.
 * Desktop-only feel by design — pointer:hover devices only, and it's a
 * pure visual flourish so it fails silently anywhere unsupported.
 */
export function useTilt(maxDeg = 6) {
  const ref = useRef(null);

  const onMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el || !window.matchMedia?.('(hover: hover)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-x', `${(-py * maxDeg).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(px * maxDeg).toFixed(2)}deg`);
  }, [maxDeg]);

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
