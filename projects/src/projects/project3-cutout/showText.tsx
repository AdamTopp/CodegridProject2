import { useRef, useState } from 'react';
import styles from './projectThree2.module.scss';
import { useGSAP } from '@gsap/react';
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Logo from './tempLogo';
import type { Item } from './projectThree2';
gsap.registerPlugin(useGSAP, MotionPathPlugin);

interface Props {
    items: Item[],
    selectedId: number,
}

const ShowText = ({ items, selectedId }: Props) => {
    const duration = 0.6;
    const classMap = {
        0: styles.sloganFirst,
        1: styles.sloganSecond,
        2: styles.sloganThird,
    }

    useGSAP(() => {
        gsap.to(`.${styles.sloganFirst}`, {
            "--test": selectedId === 0 ? 1 : 0,
            duration,
            ease: 'power2.inOut'
        });

        gsap.to(`.${styles.sloganSecond}`, {
            "--test": selectedId === 1 ? 1 : 0,
            duration,
            ease: 'power2.inOut'
        });

        gsap.to(`.${styles.sloganThird}`, {
            "--test": selectedId === 2 ? 1 : 0,
            duration,
            ease: 'power2.inOut'
        });
    }, [selectedId])
    return (
        <>
            <span className={styles.showTextLine}>
                {items.map((item, ind) => (
                    <span className={`${styles.showTextWord} ${classMap[ind as keyof typeof classMap]}`}>{item.cardContent[0]}</span>
                ))}
            </span>
            <span className={styles.showTextLine}>
                {items.map((item, ind) => (
                    <span className={`${styles.showTextWord} ${classMap[ind as keyof typeof classMap]}`}>{item.cardContent[1]}</span>
                ))}
            </span>
            <span className={styles.showTextLine}>
                {items.map((item, ind) => (
                    <span className={`${styles.showTextWord} ${classMap[ind as keyof typeof classMap]}`}>{item.cardContent[2]}</span>
                ))}
            </span>
        </>
    )
}

export default ShowText