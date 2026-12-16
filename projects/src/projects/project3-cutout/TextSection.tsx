import { useGSAP } from '@gsap/react';
import { useRef, type CSSProperties } from 'react';
import styles from './TextSection.module.scss';

const TextSection = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(() => {
;
    }, []);

    return (
        <section className={styles.section}>
            <div className={`${styles.gridContainer} ${styles.grid}`}>
                <p className={styles.gridIndicator}>Wyspiański</p>
                <p className={styles.gridText}>Dorobek artystyczny Wyspiańskiego jest bardzo szeroki i obejmuje dzieła różnego typu: malarstwo (rysunki, szkicowniki, obrazy olejne, pastele) przedstawiające widoki Krakowa, portrety i autoportrety, rośliny, projekty witraży i malowideł, ilustracje; grafikę; projekty mebli i wnętrz; architektoniczny projekt zabudowy Wawelu; dramaty, wiersze</p>
            </div>
            <div className={`${styles.gridContent} ${styles.grid}`}>
                <div className={styles.image}></div>
                <div className={styles.addnotations}>
                    <div>
                        <p>1</p>
                        <div className={styles.addnotationsText}>
                            <p>The track ‘YOYOYO’ was the first breakthrough track, produced during covid.</p>
                            <a href='https://www.youtube.com/'>Wikipedia</a>
                        </div>
                    </div>
                    <div>
                        <p>2</p>
                        <div className={styles.addnotationsText}>
                            <p>Pegassi did his first AV show on the freedom stage of Tomorrowland 2026.</p>
                            <a href='https://www.youtube.com/'>LinkedIn</a>
                        </div>
                    </div>
                </div>
                <div className={`${styles.contextIndicator} ${styles.contextIndicator1}`}>(1872)</div>
                <div className={`${styles.contextIndicator} ${styles.contextIndicator2}`}>(1886)</div>
                <div className={`${styles.context} ${styles.context1}`}>
                    <p>How one track started it.</p>
                    <p>
                        Pegassi’s rise accelerated with his breakout club anthem “Yoyoyo,” a track that set the tone for the hybrid, emotionally-charged rave identity he would continue perfecting. Follow-up singles like “Spectrals Bells” and the explosive “227kg” amplified his momentum; the latter became a true cult phenomenon, earning millions of streams and cementing the “bells” as an essential part of his sonic DNA.
                    </p>
                    </div>
                <div className={`${styles.context} ${styles.context2}`}>
                    <p>An international following</p>
                    <p>
                        His catalogue has grown into a global streaming presence, including “Bring It Back,” released on Berlin’s iconic Live From Earth label. On stage, Pegassi has established himself across Europe’s most respected festivals and clubs, performing at Awakenings, Time Warp, Tomorrowland, RSO, Dour, Sziget, Intercell, Pitch, BTV, Glitch, Hive, Baum, AVA and Boiler Room. His global footprint continues to expand through strong worldwide touring, with yearly runs across Europe, Australia, North America and South America that have earned him a devoted international following.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default TextSection;