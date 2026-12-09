/**
 * Quelques « moments » animés avec Motion (licence MIT, https://motion.dev).
 * Chaque fonction ne fait rien si l'appareil demande de réduire les animations :
 * le contenu est alors affiché tel quel, dans son état final.
 * Sans JavaScript, tout est aussi affiché dans son état final.
 */
// motion/mini : version légère, qui s'appuie sur les animations natives du navigateur (WAAPI).
import { animate } from 'motion/mini';
import { inView, spring, stagger } from 'motion';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Frise du parcours : le chemin se dessine, et chaque étape apparaît quand le trait l'atteint. */
export function drawTimeline(root: HTMLElement) {
  if (reduceMotion()) return;
  const list = root.querySelector<HTMLElement>('.tl-list');
  const dots = root.querySelectorAll<HTMLElement>('.tl-dot');
  if (!list) return;
  const duration = 1.6;
  list.style.setProperty('--draw', '0');
  dots.forEach((dot) => (dot.style.opacity = '0'));
  inView(
    list,
    () => {
      // --draw est déclarée avec @property (global.css) pour pouvoir être animée
      animate(list, { '--draw': [0, 1] }, { duration, ease: [0.45, 0, 0.25, 1] });
      animate(dots, { opacity: [0, 1] }, { duration: 0.35, delay: stagger(duration / Math.max(1, dots.length), { startDelay: 0.1 }) });
    },
    { amount: 0.4 },
  );
}

/** Surligneur : un coup de feutre passe derrière les mots mis en avant, de gauche à droite. */
export function sweepHighlights(root: HTMLElement) {
  if (reduceMotion()) return;
  const marks = root.querySelectorAll<HTMLElement>('.hl');
  if (!marks.length) return;
  marks.forEach((mark) => (mark.style.backgroundSize = '0% 100%'));
  inView(
    root,
    () => {
      animate(marks, { backgroundSize: ['0% 100%', '100% 100%'] }, { duration: 0.55, ease: 'easeOut', delay: stagger(0.35, { startDelay: 0.4 }) });
    },
    { amount: 0.5 },
  );
}

/** Case d'inventaire : au survol, l'objet se soulève comme quand on le ramasse, puis retombe. */
export function pickupSlots(slots: NodeListOf<HTMLElement>) {
  if (reduceMotion() || !window.matchMedia('(hover: hover)').matches) return;
  const bounce = { type: spring, stiffness: 520, damping: 14 };
  slots.forEach((slot) => {
    const item = slot.firstElementChild as HTMLElement | null;
    if (!item) return;
    // Dans une liste (boîte à outils), toute la ligne déclenche le mouvement.
    const host = slot.closest<HTMLElement>('li') ?? slot;
    host.addEventListener('pointerenter', () =>
      animate(item, { transform: 'translateY(-5px) scale(1.12) rotate(-5deg)' }, bounce),
    );
    host.addEventListener('pointerleave', () => animate(item, { transform: 'none' }, bounce));
  });
}
