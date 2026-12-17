import { useGSAP } from '@gsap/react';
import { useRef, type CSSProperties } from 'react';
import styles from './TextSection.module.scss';
import { SplitText } from 'gsap/SplitText';
import { gsap } from "gsap";
gsap.registerPlugin(useGSAP, SplitText);

const TextSection = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(() => {
        gsap.utils.toArray(".text").forEach((el) => {
        SplitText.create(el, {
            type: "lines",
            // mask: "lines",     // wraps each line in an overflow-hidden clip
            autoSplit: true,   // re-splits on resize and after fonts load
            onSplit: (self) => {
            // returning the animation lets SplitText revert and rebuild it on re-split
                return gsap.from(self.lines, {
                    yPercent: -100,
                    filter: 'blur(8px)',
                    autoAlpha: 0,
                    ease: "power3.out",
                    duration: 0.4,
                    stagger: {
                        amount: 0.4
                    },
                    scrollTrigger: {
                        trigger: el,
                        start: "top bottom", // 30px below the element's top meets the viewport's bottom
                        once: true,              // plays one time; use toggleActions for replays
                         toggleActions: "play reset play reset"
                    },
                });
            },
        });
        });
    }, []);

    useGSAP(() => {
        gsap.to(`.${styles.image}`, {
            backgroundPositionY: 0,
            ease: "none", // linear, so the rotation tracks the scroll position directly
            scrollTrigger: {
                trigger: `.${styles.section}`,
                start: "top bottom",    // element's top hits the viewport's bottom
                end: "bottom bottom",   // element's bottom hits the viewport's bottom
                scrub: true,            // ties progress to scroll position
                // markers: true,       // uncomment to debug the start/end positions
            },
        });
    }, []);

    return (
        <section className={styles.section}>
            <div className={`${styles.gridContainer} ${styles.grid}`}>
                <p className={styles.gridIndicator}>Stanislaw Wyspianski</p>
                <p className={`${styles.gridText} text`}>Dorobek artystyczny Wyspiańskiego jest bardzo szeroki i obejmuje dzieła różnego typu: malarstwo (rysunki, szkicowniki, obrazy olejne, pastele) przedstawiające widoki Krakowa, portrety i autoportrety, rośliny, projekty witraży i malowideł, ilustracje; grafikę; projekty mebli i wnętrz; architektoniczny projekt zabudowy Wawelu; dramaty, wiersze</p>
            </div>
            <div className={`${styles.gridContent} ${styles.grid}`}>
                <div className={styles.image}></div>
                <div className={styles.addnotations}>
                    <div>
                        <p>1</p>
                        <div className={`${styles.addnotationsText}`}>
                            <p className='text'>The track ‘YOYOYO’ was the first breakthrough track, produced during covid.</p>
                            <a href='https://www.youtube.com/'>Wikipedia</a>
                        </div>
                    </div>
                    <div>
                        <p>2</p>
                        <div className={`${styles.addnotationsText}`}>
                            <p className='text'>Pegassi did his first AV show on the freedom stage of Tomorrowland 2026.</p>
                            <a href='https://www.youtube.com/'>LinkedIn</a>
                        </div>
                    </div>
                </div>
                <div className={`${styles.contextIndicator} ${styles.contextIndicator1} text`}>(1872)</div>
                <div className={`${styles.contextIndicator} ${styles.contextIndicator2} text`}>(1886)</div>
                <div className={`${styles.context} ${styles.context1}`}>
                    <p className='text'>How one track started it.</p>
                    <p className='text'>
                        Pegassi’s rise accelerated with his breakout club anthem “Yoyoyo,” a track that set the tone for the hybrid, emotionally-charged rave identity he would continue perfecting. Follow-up singles like “Spectrals Bells” and the explosive “227kg” amplified his momentum; the latter became a true cult phenomenon, earning millions of streams and cementing the “bells” as an essential part of his sonic DNA.
                    </p>
                    </div>
                <div className={`${styles.context} ${styles.context2}`}>
                    <p className='text'>An international following</p>
                    <p className='text'>
                        His catalogue has grown into a global streaming presence, including “Bring It Back,” released on Berlin’s iconic Live From Earth label. On stage, Pegassi has established himself across Europe’s most respected festivals and clubs, performing at Awakenings, Time Warp, Tomorrowland, RSO, Dour, Sziget, Intercell, Pitch, BTV, Glitch, Hive, Baum, AVA and Boiler Room. His global footprint continues to expand through strong worldwide touring, with yearly runs across Europe, Australia, North America and South America that have earned him a devoted international following.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default TextSection;