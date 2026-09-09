import { useCallback, useRef } from 'react';

/**
 * Sets --parallax-x / --parallax-y CSS custom properties on the target
 * element based on pointer position, for a subtle background-drift effect.
 * No-ops on touch-only devices.
 */
export function useParallax(strength = 16) {
  const ref = useRef(null);

  const onMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el || !window.matchMedia?.('(hover: hover)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--parallax-x', `${(px * strength).toFixed(1)}px`);
    el.style.setProperty('--parallax-y', `${(py * strength).toFixed(1)}px`);
  }, [strength]);

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--parallax-x', '0px');
    el.style.setProperty('--parallax-y', '0px');
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
