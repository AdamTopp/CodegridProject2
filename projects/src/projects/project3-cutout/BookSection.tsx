import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, type CSSProperties } from 'react';
import styles from './BookSection.module.scss';
import { ITEMS } from './projectThree2';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CARD_COUNT = 5;

const STIFFNESS = 60;          // higher = snappier, lower = floatier
const LAG_SPREAD = 0.35;       // each next card is this much softer (more lag)
const DAMPING_RATIO = 0.85;    // 1 = no overshoot, <1 = slight bounce, >1 = sluggish

interface ScrollState {
    position: number;
}

interface CardState {
    el: HTMLElement,
    springStrength: number,
    friction: number,
    value: number,
    velocity: number,
}

const BookSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const scrollTargetRef = useRef<ScrollState>({ position: 0 });
    const cardsRef = useRef<CardState[]>([]);

    useGSAP(() => {
        const cards = gsap.utils.toArray<HTMLElement>(`.${styles.card}`);

        // 1. Scroll → target (no smoothing here, scrub: true is exact)
        gsap
            .fromTo(
                scrollTargetRef.current,
                { position: CARD_COUNT - 1 },
                {
                    position: 0,
                    duration: 100,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        scrub: true,
                        pin: true,
                        snap: 1 / (CARD_COUNT - 1)
                    }
                }
            );

        // 2. One spring per card
        cardsRef.current = cards.map((el, i) => {
            const k = STIFFNESS / (1 + i * LAG_SPREAD);
            return {
                el,
                springStrength: k,
                friction: 2 * DAMPING_RATIO * Math.sqrt(k),
                value: 0,
                velocity: 0,
            };
        });

        const tick = (_time: number, deltaTime: number) => {
            const dt = Math.min(deltaTime / 1000, 1 / 30);  // clamp after tab switches
            const target = scrollTargetRef.current.position;
            const cards = cardsRef.current;
            for (const s of cards) {
                const settled = Math.abs(target - s.value) < 0.001 && Math.abs(s.velocity) < 0.001;
                if (settled) {
                    if (s.value !== target) {
                        s.value = target;
                        s.velocity = 0;
                        s.el.style.setProperty('--progress', String(s.value));
                    }
                    continue;
                }
                const a = s.springStrength * (target - s.value) - s.friction * s.velocity;
                s.velocity += a * dt;
                s.value += s.velocity * dt;
                s.el.style.setProperty('--progress', s.value.toFixed(4));
            }
        };

        gsap.ticker.add(tick);
        return () => gsap.ticker.remove(tick);
    }, { scope: sectionRef });

    return (
        <section className={styles.wrapper} ref={sectionRef}>
            <div className={styles.descWrapper}>
                <div className={styles.descWindow}>
                    <div className={`${styles.authorInfo}`}>
                        <div className={`${styles.sectionHeader}`}>
                            <div className={`${styles.descriptionBirth}`}>{ITEMS[0].info.authorInfo.birth}</div>
                            <div className={`${styles.descriptionHeader}`}>{ITEMS[0].info.authorInfo.titles}</div>
                            <div className={`${styles.descriptionTime}`}>({ITEMS[0].info.authorInfo.timePeriod})</div>
                        </div>
                        <div className='secTwo'>
                            <div className={`${styles.descriptionPoem}`}>{ITEMS[0].info.desciption}</div>
                        </div>
                    </div>
                    <ul className={styles.descriptionBookList}>
                        <div className={styles.lineWrapper}>
                            <div className={`${styles.descriptionCategory}`}>
                                {ITEMS[0].info.genres.map((i) => (<span>{i}</span>))}
                            </div>
                            <div className={`${styles.line} ${styles.lineBot}`} />
                        </div>
                    </ul>
                    <div className={styles.priceWrapper}>
                        <button className={styles.priceButton}>Dodaj</button>
                        <div className={styles.priceIndicator}>59,99 zł</div>
                    </div>
                </div>
            </div>
            <div className={styles.section}>
                {Array.from({ length: CARD_COUNT }, (_, i) => (
                    <div
                        key={i}
                        className={styles.card}
                        style={{ '--myIndex': i, '--progress': 0 } as CSSProperties}
                    />
                ))}
            </div>
        </section>
    );
};

export default BookSection;