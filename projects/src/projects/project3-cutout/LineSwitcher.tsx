import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import styles from './LineSwitcher.module.scss';
import styles2 from './projectThree2.module.scss';

gsap.registerPlugin(useGSAP);

const LINES: Record<number, string> = {
  0: 'Stanislaw\u00a0Wyspianski',
  1: 'Kazimierz\u00a0Przerwa‑Tetmajer',
  2: 'Wladyslaw\u00a0Reymont',
};

const PARKED = { yPercent: -100, autoAlpha: 0 }; // waiting above, hidden

export function LineSwitcher({ selectedId }: { selectedId: number }) {
  const root = useRef<HTMLDivElement>(null);
  const prevId = useRef<number | null>(null);

  useGSAP(
    () => {
      const el = (id: number) =>
        root.current!.querySelector<HTMLElement>(`[data-id="${id}"]`)!;
      const all = gsap.utils.toArray<HTMLElement>('[data-id]', root.current);
      const prev = prevId.current;

      if (prev === null || prev === selectedId) {
        // first render (or StrictMode re-run): no animation, just set the resting state
        gsap.set(all, PARKED);
        gsap.set(el(selectedId), { yPercent: 0, autoAlpha: 1 });
      } else {
        const incoming = el(selectedId);
        const outgoing = el(prev);
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        gsap
          .timeline({
            defaults: { duration: reduce ? 0 : 0.75, ease: 'power3.out', overwrite: 'auto' },
          })
          // new line drops in from the top
          .fromTo(incoming, { yPercent: -100, autoAlpha: 1 }, { yPercent: 0 }, 0)
          // old line goes out the bottom, then is parked above for next time
          .to(outgoing, { yPercent: 100, onComplete: () => gsap.set(outgoing, PARKED) }, 0);
      }

      prevId.current = selectedId;
    },
    { dependencies: [selectedId], scope: root }
  );

  return (
    <div ref={root} className={`${styles.window} ${styles2.headlineHeaderCursive}`}>
      {Object.entries(LINES).map(([id, text]) => (
        <p key={id} data-id={id} className={styles.line}>
          {text}
        </p>
      ))}
    </div>
  );
}