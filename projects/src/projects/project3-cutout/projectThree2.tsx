import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './projectThree2.module.scss';
import { useGSAP } from '@gsap/react';
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Logo from './tempLogo';
import ShowText from './showText';
import SvgFilters from './svgFilters';
gsap.registerPlugin(useGSAP, MotionPathPlugin);

interface MovingContext {
    ySmall: boolean,
    xSmall: boolean,
    xMid: boolean,
    yMid: boolean,
};

const MOVING_CONTEXT = {
    ySmall: false,
    xSmall: false,
    xMid: false,
    yMid: false,
}

export interface Item {
    id: number,
    name: string,
    adjectives: string[],
    cardContent: string[],
};

const ITEMS: Item[] = [
    {
        id: 0,
        name: 'Stanislaw\u00a0Wyspianski',
        adjectives: ['Symbolizm', 'Ludowość'],
        cardContent: ['Poezja', 'Polskiej', 'Natury']

    },
    {
        id: 1,
        name: 'Kazimierz\u00a0Przerwa‑Tetmajer',
        adjectives: ['Impresjonizm', 'Dekadentyzm'],
        cardContent: ['Pejzarz', 'gorskiego', 'piekna']
    },
    {
        id: 2,
        name: 'Wladyslaw\u00a0Reymont',
        adjectives: ['Chłopomania', 'Naturalizm'],
        cardContent: ['Kroniki', 'wiejskich', 'dramatow']
    },
]
const ProjectThree = () => {
    const [selectedItem, setSelectedItem] = useState<number>(0)
    const wrapperRef = useRef<HTMLDivElement>(null);
    const markerWrapperRef = useRef<HTMLDivElement>(null);
    const marker = useRef<HTMLDivElement>(null);
    const marker2 = useRef<HTMLDivElement>(null);
    const firstCardRef = useRef<HTMLDivElement>(null);
    const cardSmall = useRef<HTMLDivElement>(null);
    const isExpanded = useRef(false);
    const trackingRef = useRef<HTMLDivElement>(null);
    const trackingRef2 = useRef<HTMLDivElement>(null);
    const isMoving = useRef<MovingContext>(MOVING_CONTEXT);
    const isReturning = useRef(false);
    const resetCall = useRef<gsap.core.Tween | null>(null);
    const followDuration = 2;
    const followEasing = "back.out";
    const radiusMid = 1 / 20; // 0 = no movement, 1 = full movement
    const radiusSmall = 1 / 6; // 0 = no movement, 1 = full movement

    const blurRef = useRef(null);
    const xToRef = useRef<gsap.QuickToFunc>(null);
    const yToRef = useRef<gsap.QuickToFunc>(null);
    const xMidToRef = useRef<gsap.QuickToFunc>(null);
    const yMidToRef = useRef<gsap.QuickToFunc>(null);
    const openTimeline = useRef<gsap.core.Timeline | null>(null);

    const currentTimeline = useRef<gsap.core.Timeline | null>(null);

    const selectId = (id: number) => {
        const xTo = xToRef.current;
        const yTo = yToRef.current;
        const xMidTo = xMidToRef.current;
        const yMidTo = yMidToRef.current;
        if(!isExpanded.current && xTo && yTo && xMidTo && yMidTo && id !== selectedItem) {
            xTo(50)
            yTo(50)
            xMidTo(50)
            yMidTo(50)
            setSelectedItem(id);
        }
    }

    const handleMouseDown = () => {
        const tl = openTimeline.current;

        if (!tl) return;

        if (isExpanded.current) {
            tl.reverse();
            isExpanded.current = false;
        } else {
            tl.play();
            isExpanded.current = true;
        }
    };

    useGSAP(() => {
        const textMove = () => {
            const target = marker.current;
            const middleCard = markerWrapperRef.current;
            const tracking = trackingRef.current;

            if (target && middleCard && tracking) {
                const center = MotionPathPlugin.convertCoordinates(
                    target,
                    middleCard,
                    {
                    x: target.offsetWidth / 2,
                    y: target.offsetHeight / 2,
                    }
                );

                gsap.set(tracking, {
                    left: center.x,
                    top: center.y,
                });
            }

            const middleMarker = marker2.current;
            const firstCard = firstCardRef.current;
            const tracking2 = trackingRef2.current;

            if (middleMarker && firstCard && tracking2) {
                const center = MotionPathPlugin.convertCoordinates(
                    middleMarker,
                    firstCard,
                    {
                        x: middleMarker.offsetWidth / 2,
                        y: middleMarker.offsetHeight / 2,
                    }
                );

                gsap.set(tracking2, {
                    left: center.x,
                    top: center.y,
                });
            }
        };

        const xTo = gsap.quickTo(`.${styles.wrapper}`, "--mask-x", {
            duration: followDuration,
            ease: followEasing,
            onUpdate: textMove,
            onComplete: () => mouseMoveComplete("xSmall")
        });
        xToRef.current = xTo;

        const yTo = gsap.quickTo(`.${styles.wrapper}`, "--mask-y", {
            duration: followDuration,
            ease: followEasing,
            onUpdate: textMove,
            onComplete: () => mouseMoveComplete("ySmall")
        });
        yToRef.current = yTo;

        const xToMid = gsap.quickTo(`.${styles.wrapper}`, "--mask-mid-x", {
            duration: followDuration,
            ease: followEasing,
            onUpdate: textMove,
            onComplete: () => mouseMoveComplete("xMid")
        });
        xMidToRef.current = xToMid;

        const yToMid = gsap.quickTo(`.${styles.wrapper}`, "--mask-mid-y", {
            duration: followDuration,
            ease: followEasing,
            onUpdate: textMove,
            onComplete: () => mouseMoveComplete("yMid")
        });
        yMidToRef.current = yToMid;

        const tl = gsap.timeline({
            paused: true,
            defaults: {
                ease: "power3.inOut"
            }
        });

        tl.to([`.${styles.wrapper}`, `.${styles.section}`], {
            "--mask-middle-expand": 1,
            width: '100%',
            duration: 1
        })
        .to(`.${styles.wrapper}`, {
            "--mask-small-expand": 1,
            duration: 1
        }, "-=0.9")
        .to(`.${styles.wrapper}`, {
            "--mask-content-expand": 1,
            duration: 1
        }, "-=0.9")

        openTimeline.current = tl;
    
        const mapCursorToMask = (position: number, radius: number) => {
            const normalized = position * 2 - 1;
            return 50 + normalized * radius * 50;
        };

        const handleMouseMove = (event: MouseEvent) => {
            const ref = wrapperRef?.current;

            if (ref) {
                resetCall.current?.kill();
                isReturning.current = false;

                const rect = ref.getBoundingClientRect();

                const w = (event.clientX - rect.left) / rect.width;
                const h = (event.clientY - rect.top) / rect.height;

                isMoving.current = {
                    xSmall: true,
                    ySmall: true,
                    xMid: true,
                    yMid: true,
                };

                xTo(mapCursorToMask(w, radiusSmall));
                yTo(mapCursorToMask(h, radiusSmall));

                xToMid(mapCursorToMask(w, radiusMid));
                yToMid(mapCursorToMask(h, radiusMid));
            }
        };

        const mouseMoveComplete = (key: keyof MovingContext) => {
            if (isReturning.current) return;

            isMoving.current[key] = false;

            const allComplete = Object.values(isMoving.current).every(
                (value) => !value
            );

            if (allComplete) {
                resetCall.current?.kill();
                resetCall.current = gsap.delayedCall(0.2, () => {
                    isReturning.current = true;

                    xTo(50);
                    yTo(50);
                    xToMid(50);
                    yToMid(50);
                });
            }
        };

        const resizeObserver = new ResizeObserver(() => {
            requestAnimationFrame(() => {
                textMove();
            });
        });

        const ref = wrapperRef?.current;
        if (ref) {
            ref.addEventListener("mousemove", handleMouseMove);
            ref.addEventListener("mousedown", handleMouseDown);
            resizeObserver.observe(ref);
        }
        gsap.ticker.add(textMove);

        return () => {
            const ref = wrapperRef?.current;
            gsap.ticker.remove(textMove);
            if (ref) {
                resizeObserver.disconnect();
                ref.removeEventListener("mousemove", handleMouseMove);
                ref.removeEventListener("mousedown", handleMouseDown);
            }
        };
    });

    const nextTimelineRef = useRef<gsap.core.Timeline | null>(null);
    const selectedIdRef = useRef(0);
    const t1 = useRef<gsap.core.Timeline | null>(null);
    const t2 = useRef<gsap.core.Timeline | null>(null);
    const t3 = useRef<gsap.core.Timeline | null>(null);

    useGSAP(() => {
        const onComplete = () => {
            let selectedTl;
            if(selectedIdRef.current === 0) {
                selectedTl = t1.current;
            } else if(selectedIdRef.current === 1) {
                selectedTl = t2.current;
            } else {
                selectedTl = t3.current;
            }
            currentTimeline.current?.revert();
            currentTimeline.current = selectedTl;
            currentTimeline.current?.tweenTo("staggerComplete");
        }
        t1.current = gsap.timeline({ paused: true, onComplete });
        t2.current = gsap.timeline({ paused: true, onComplete });
        t3.current = gsap.timeline({ paused: true, onComplete });

        t1.current
        .set(`#WyspianskiInfo.${styles.descriptionList} div`, { "--progress": 0 })
        .set(`#WyspianskiInfo.${styles.descriptionList}`, { opacity: 1 })
        .to(`#WyspianskiInfo.${styles.descriptionList} div`, {
            "--progress": 1,
            // duration: 0.5,
            stagger: {
                amount: 0.5, // 1 sekunda łącznie rozdzielona między starty elementów
            }
        })
        .add("staggerComplete")
        .to(`#WyspianskiInfo.${styles.descriptionList}`, {
            opacity: 0,
            duration: 0.3,
        })

        t2.current
        .set(`#TetmayerInfo.${styles.descriptionList} div`, { "--progress": 0 })
        .set(`#TetmayerInfo.${styles.descriptionList}`, { opacity: 1 })
        .to(`#TetmayerInfo.${styles.descriptionList} div`, {
            "--progress": 1,
            // duration: 0.5,
            stagger: {
                amount: 0.5, // 1 sekunda łącznie rozdzielona między starty elementów
            }
        })
        .add("staggerComplete")
        .to(`#TetmayerInfo.${styles.descriptionList}`, {
            opacity: 0,
            duration: 0.3,
        })

        t3.current
        .set(`#ReymontInfo.${styles.descriptionList} div`, { "--progress": 0 })
        .set(`#ReymontInfo.${styles.descriptionList}`, { opacity: 1 })
        .to(`#ReymontInfo.${styles.descriptionList} div`, {
            "--progress": 1,
            // duration: 0.5,
            stagger: {
                amount: 0.5, // 1 sekunda łącznie rozdzielona między starty elementów
            }
        })
        .add("staggerComplete")
        .to(`#ReymontInfo.${styles.descriptionList}`, {
            opacity: 0,
            duration: 0.3,
        })

    }, []);

    useEffect(() => {
        selectedIdRef.current = selectedItem;
        if (currentTimeline.current === null) {
            let selectedTl;
            if(selectedIdRef.current === 0) {
                selectedTl = t1.current;
            } else if(selectedIdRef.current === 1) {
                selectedTl = t2.current;
            } else {
                selectedTl = t3.current;
            }
            currentTimeline.current = selectedTl;
            currentTimeline.current?.tweenTo("staggerComplete");
        } else {
            currentTimeline.current.play();
        }
    }, [selectedItem]);

    return (
        <section className={styles.section}>
            <SvgFilters />
            <div className={styles.content}>
                <div className={styles.contentWrapper}>
                    <div className={styles.logo}><Logo /></div>
                    <div className={styles.headline}>
                        <div className={styles.headlineHeader}>
                            <div>Kolekcja klasyki</div>
                            <div className={styles.headlineHeaderCursive}>{ITEMS.find((i) => i.id === selectedItem)?.name}</div>
                        </div>
                        <div className={styles.description}>
                            <div id='WyspianskiInfo' className={styles.descriptionList}>
                                <div>Item 1</div>
                                <div>Item 2</div>
                                <div>Item 3</div>
                                <div>Item 4</div>
                            </div>
                            <div id='TetmayerInfo' className={styles.descriptionList}>
                                <div>Item 5</div>
                                <div>Item 6</div>
                                <div>Item 7</div>
                                <div>Item 8</div>
                            </div>
                            <div id='ReymontInfo' className={styles.descriptionList}>
                                <div>Item 9</div>
                                <div>Item 10</div>
                                <div>Item 11</div>
                                <div>Item 12</div>
                            </div>
                        </div>
                    </div>
                    <div className={styles.buttons}>
                        {ITEMS.map((el, ind) => (
                            <div className={styles.button} onMouseEnter={() => selectId(ind)} onClick={() => handleMouseDown()}>
                                <span className={styles.buttonContent}>
                                    <span className={styles.buttonSubtext}>0{ind+1}.</span>
                                    <span className={styles.buttonName}>{el.name}</span>
                                </span>
                                <span className={styles.buttonSubtext}>{el.adjectives.join(', ')}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className={styles.contentBackdrops}>
                    <div className={styles.contentBackdropOne}></div>
                    <div className={styles.contentBackdropTwo}></div>
                </div>
                <div className={styles.contentShadow}></div>
            </div>
            <div className={styles.wrapper} ref={wrapperRef}>
                <div className={`${styles.card}`} ref={firstCardRef}>
                    <div className={`${styles.trackingOuter}`} ref={trackingRef2}>
                        <ShowText items={ITEMS} selectedId={selectedItem} />
                    </div>
                </div>
                <div className={`${styles.card} ${styles.cardMiddle}`} ref={markerWrapperRef}>
                    <div id="cardContent2" className={`${styles.tracking} trackingContent`} ref={trackingRef}>
                        <ShowText items={ITEMS} selectedId={selectedItem} />
                    </div>
                    <div className={styles.contentShadow2}></div>
                    <div id='contentMiddle' className={`${styles.cardContent} ${styles.cardContentMiddle}`}>
                        <div className={`${styles.card} ${styles.cardSmall}`} ref={cardSmall}>
                            <div id='contentSmall' className={`${styles.cardContent} ${styles.cardContentSmall}`}>
                                <ShowText items={ITEMS} selectedId={selectedItem} />
                            </div>
                            <div id='marker' className={`${styles.marker}`} ref={marker}></div>
                        </div>
                    </div>
                    <div id='marker2' className={`${styles.markerMiddle}`} ref={marker2}></div>
                </div>
            </div>
        </section>
    )
}

export default ProjectThree