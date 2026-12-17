import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import styles from './projectThree2.module.scss';
import { useGSAP } from '@gsap/react';
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Logo from './tempLogo';
import ShowText from './showText';
import SvgFilters from './svgFilters';
import { SplitText } from 'gsap/SplitText';
import { LineSwitcher } from './LineSwitcher';
import BookSection from './BookSection';
import Lenis from "lenis";
import TextSection from './TextSection';

gsap.registerPlugin(useGSAP, MotionPathPlugin, SplitText);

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

interface Book {
    name: string,
    year: number
}

interface AuthorInfo {
    birth: string,
    titles: string,
    timePeriod: string,
}

interface Info {
    authorInfo: AuthorInfo,
    desciption: string,
    genres: string[],
    books: Book[]
}

export interface Item {
    id: number,
    name: string,
    adjectives: string[],
    cardContent: string[],
    info: Info
};

export const ITEMS: Item[] = [
    {
        id: 0,
        name: 'Stanislaw\u00a0Wyspianski',
        adjectives: ['Symbolizm', 'Ludowość'],
        cardContent: ['Poezja', 'Polskiej', 'Natury'],
        info: {
            authorInfo: {
                birth: 'Kraków, 15 Stycznia 1869r.',
                titles: 'Artysta totalny, Malarz, Poeta',
                timePeriod: 'Mloda Polska'
            },
            desciption: 'Poezja utkana z szeptow lisci, z wiedzy zebranej w korzeniach dawnych pokolen',
            genres: ['dramaturgia', 'liryka', 'poematy'],
            books: [
                {
                    name: 'Wesele',
                    year: 1876
                },
                {
                    name: 'Wyzwolenie',
                    year: 1876
                },
                {
                    name: 'Noc listopadowa',
                    year: 1876
                },
                {
                    name: 'Klatwa',
                    year: 1876
                },
                {
                    name: 'Warszawianka',
                    year: 1876
                },
                {
                    name: 'Akropolis',
                    year: 1876
                },
            ]
        }
    },
    {
        id: 1,
        name: 'Kazimierz\u00a0Przerwa‑Tetmajer',
        adjectives: ['Impresjonizm', 'Dekadentyzm'],
        cardContent: ['Pejzarz', 'gorskiego', 'piekna'],
         info: {
            authorInfo: {
                birth: 'Zakopane, 12 Lutego 1865r.',
                titles: 'Poeta, Powiesciopisarz, Dramaturg',
                timePeriod: 'Mloda Polska'
            },
            desciption: 'Wiersze malowane w cieniu gorskich szczytow, w ciszy dolin i majestacie tatrzanskich turni',
            genres: ['poezja', 'powiesci', 'dramaty'],
            books: [
                {
                    name: 'Poezje',
                    year: 1876
                },
                {
                    name: 'Na Skalnym Podhalu',
                    year: 1876
                },
                {
                    name: 'Legenda Tatr',
                    year: 1876
                },
                {
                    name: 'Aniol Panski',
                    year: 1876
                },
                {
                    name: 'Krolowa Tatr',
                    year: 1876
                },
                {
                    name: 'Zatracenie',
                    year: 1876
                },
            ]
        }
    },
    {
        id: 2,
        name: 'Wladyslaw\u00a0Reymont',
        adjectives: ['Chłopomania', 'Naturalizm'],
        cardContent: ['Kroniki', 'wiejskich', 'dramatow'],
         info: {
            authorInfo: {
                birth: 'Kobiele Wielkie, 7 Maja 1867r.',
                titles: 'Kronikarz, Powiesciopisarz, Noblista',
                timePeriod:  'Mloda Polska'
            },
            desciption: 'Historie zapisane w chlopskich dloniach, w codziennym trudzie i odwiecznych obyczajach',
            genres: ['powiesci', 'nowele', 'reportaze'],
            books: [
                {
                    name: 'Chlopi',
                    year: 1876
                },
                {
                    name: 'Ziemia obiecana',
                    year: 1876
                },
                {
                    name: 'Komediantka',
                    year: 1876
                },
                {
                    name: 'Fermenty',
                    year: 1876
                },
                {
                    name: 'Pielgrzymka do Jasnej Gory',
                    year: 1876
                },
                {
                    name: 'Z ziemi chelmskiej',
                    year: 1876
                },
            ]
        }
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

    const xToRef = useRef<gsap.QuickToFunc>(null);
    const yToRef = useRef<gsap.QuickToFunc>(null);
    const xMidToRef = useRef<gsap.QuickToFunc>(null);
    const yMidToRef = useRef<gsap.QuickToFunc>(null);
    const openTimeline = useRef<gsap.core.Timeline | null>(null);
    const splitsRef = useRef<SplitText[]>([]);
   const lenisRef = useRef<Lenis | null>(null);


    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
        const lenis = new Lenis({ autoRaf: false });
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0); // avoid GSAP "catching up" and causing jumps
        lenis.stop();
        lenisRef.current = lenis;
        return () => {
            gsap.ticker.remove(tick);
            lenis.destroy();
        };
    }, []);

    const selectId = (id: number) => {
        const tl = openTimeline.current;
        const xTo = xToRef.current;
        const yTo = yToRef.current;
        const xMidTo = xMidToRef.current;
        const yMidTo = yMidToRef.current;
        if(!isExpanded.current && xTo && yTo && xMidTo && yMidTo && id !== selectedItem && !tl?.isActive()) {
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

        if (isExpanded.current && window.scrollY === 0) {
            tl.reverse();
            isExpanded.current = false;
             lenisRef.current?.stop()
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
            onComplete: () => { console.log('Ehh?'); lenisRef.current?.start() },
            defaults: {
                ease: "power3.inOut",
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
    }, []);

  const containerRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<gsap.core.Timeline | null>(null);
    useGSAP(() => {
        const els = gsap.utils.toArray<HTMLElement>(`.${styles.descriptionPoem}`); // scoped to containerRef

        splitsRef.current = els.map((el) =>
            SplitText.create(el, { type: 'lines', linesClass: `${styles.progress} ${styles.testLine}` })
        );


        return () => {
            splitsRef.current.forEach((s) => s.revert());
            splitsRef.current = [];
        };
    }, [])

    useGSAP(() => {
    const container = containerRef.current;
    const splits = splitsRef.current;
    
    if (!container || !splits) return;

    const lists = Array.from(
        container.querySelectorAll<HTMLUListElement>('[data-list-id]')
    );

    const allItems = lists.flatMap((list) =>
        Array.from(list.querySelectorAll(`.${styles.progress}`))
    );

    const outgoing = lists
        .filter((list) => Number(list.dataset.listId) !== selectedItem)
        .flatMap((list) => Array.from(list.querySelectorAll(`.${styles.progress}`)));

    const incomingList = lists
        .filter((list) => Number(list.dataset.listId) === selectedItem);

    const incomingHeader = incomingList[0].querySelector(`.${styles.sectionHeader}`);
    const lineWidth = incomingList[0].querySelector(`.${styles.descriptionCategory}`)?.getBoundingClientRect().width;
    // const incomingSecTwo = incomingList[0].querySelector(`.secTwo .${styles.authorVerse}`);

    const incomingCategories = incomingList[0].querySelectorAll(`.${styles.descriptionCategory} span`);
    const incomingLineBot = incomingList[0].querySelector(`.${styles.lineBot}`);
    const incomingLineTop = incomingList[0].querySelector(`.${styles.lineTop}`);
    const incomingPoemLines = splits[selectedItem]?.lines;
    const incomingBooks = incomingList
        .flatMap((list) => Array.from(list.querySelectorAll(`li.${styles.authorVerse}`)));


    // Stop the previous timeline and any remaining item tweens.
    timelineRef.current?.kill();

    // Start the newly selected list hidden, even if it was partially
    // visible during an interrupted transition back to this list.
    gsap.set([...incomingBooks, incomingHeader, ...incomingPoemLines, ...incomingCategories, incomingLineBot, incomingLineTop], { autoAlpha: 0, "--progress": 0 });
    const stepDuration = 0.85;
    const stepDelay = 0.06;

    const headerTL = gsap.timeline()
        .to(`.${styles.lineTop}`, {
            width: lineWidth,
            duration: 0.9,
            ease: 'power1.out',
        })
        .to(incomingHeader, {
            autoAlpha: 1,
            "--progress": 1,
            duration: stepDuration,
            stagger: stepDelay,
            ease: 'power1.out',
        }, 0)
        .to(incomingPoemLines, {
            autoAlpha: 1,
            "--progress": 1,
            duration: stepDuration,
            stagger: stepDelay,
            ease: 'power1.out',
        }, 0.1);

    const categoriesTL = gsap.timeline()
        .to(incomingCategories, {
            autoAlpha: 1,
            "--progress": 1,
            duration: 1.15,
            // stagger: 0.2,
            ease: 'power1.out',
        }, 0)
        .to(incomingLineBot, {
            autoAlpha: 1,
            "--progress": 1,
            duration: 1.15,
            ease: 'power1.out',
        }, 0)
        .to(incomingBooks, {
            autoAlpha: 1,
            "--progress": 1,
            duration: stepDuration,
            stagger: stepDelay,
            ease: 'power1.out',
        }, 0.35);


    timelineRef.current = gsap.timeline()
        .to(outgoing, {
        autoAlpha: 0,
        duration: 0.5,
        ease: 'power1.out',
        }, 0.075)
        .add(headerTL, 0.075)
        .add(categoriesTL, 0.075)
        

    return () => {
        timelineRef.current?.kill();
        gsap.killTweensOf(allItems);
    };
    }, [selectedItem]);

    useGSAP(() => {
        gsap.to(`.${styles.cardContentSmall}`, {
            "--paralax": 0.75,
            opacity: 0.05,
            ease: "none", // keep it linear so it tracks the scroll 1:1
            scrollTrigger: {
                trigger: `.${styles.section}`,
                start: "top top",    // section top reaches viewport top = it starts disappearing
                end: "bottom top",   // section bottom reaches viewport top = fully gone
                scrub: true,
            },
        });
    }, []);

    return (
        <div id='rootEl'>
            <section className={styles.section}>
                <SvgFilters />
                <div className={styles.content}>
                    <div className={styles.contentWrapper}>
                        <div className={styles.logo}><Logo /></div>
                        <div className={styles.headline}>
                            <div className={styles.headlineHeader}>
                                <div>Kolekcja klasyki</div>
                                <LineSwitcher selectedId={selectedItem} />
                                {/* <div className={styles.headlineHeaderCursive}>{ITEMS.find((i) => i.id === selectedItem)?.name}</div> */}
                            </div>
                            <div className={`${styles.line} ${styles.lineTop}`} />
                            <div className={styles.authorContainer} ref={containerRef}>
                                {ITEMS.map((item, ind) => (
                                    <div data-list-id={ind} key={`author-list-${ind}`} className={`${styles.authorList}`}>
                                        <div className={`${styles.authorInfo}`}>
                                            <div className={`${styles.sectionHeader} ${styles.progress}`}>
                                                <div className={`${styles.descriptionBirth}`}>{item.info.authorInfo.birth}</div>
                                                <div className={`${styles.descriptionHeader}`}>{item.info.authorInfo.titles}</div>
                                                <div className={`${styles.descriptionTime}`}>({item.info.authorInfo.timePeriod})</div>
                                            </div>
                                            <div className='secTwo'>
                                                <div className={`${styles.descriptionPoem}`}>{item.info.desciption}</div>
                                            </div>
                                        </div>
                                        <ul className={styles.descriptionBookList}>
                                            <div className={styles.lineWrapper}>
                                                <div className={`${styles.descriptionCategory}`}>
                                                    {item.info.genres.map((i) => (<span className={`${styles.progress}`}>{i}</span>))}
                                                </div>
                                                <div className={`${styles.progress} ${styles.line} ${styles.lineBot}`} />
                                            </div>
                                            {item.info.books.map((i) => (<li className={`${styles.progress} ${styles.authorVerse} ${styles.descriptionBook}`}>
                                                {i.name}
                                                <span className={styles.descriptionBookSeparator} />
                                                <span className={styles.descriptionBookRelease}>({i.year})</span>
                                            </li>))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className={styles.buttons}>
                            {ITEMS.map((el, ind) => (
                                <div className={styles.button} onMouseEnter={() => selectId(ind)} onClick={() => handleMouseDown()} data-selected={selectedItem === ind}>
                                    <span className={styles.buttonContent}>
                                        <span className={`${styles.buttonSubtext} ${styles.buttonIndex}`}>0{ind+1}.</span>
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
            <BookSection />
            <TextSection />
        </div>
    )
}

export default ProjectThree