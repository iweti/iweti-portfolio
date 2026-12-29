import { onPageLoad } from '../lib/page-lifecycle';

onPageLoad((signal) => {
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

  document.querySelectorAll<HTMLElement>('.glass-card').forEach((card) => {
    const clearLight = () => card.style.removeProperty('--glass-light');
    card.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType !== 'mouse' || !motion.matches) return;
        const { left, top } = card.getBoundingClientRect();
        card.style.setProperty(
          '--glass-light',
          `${event.clientX - left}px ${event.clientY - top}px`,
        );
      },
      { signal },
    );
    card.addEventListener('pointerleave', clearLight, { signal });
  });
});
