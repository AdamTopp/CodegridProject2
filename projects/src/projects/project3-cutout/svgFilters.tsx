import styles from './projectThree2.module.scss';

const SvgFilters = () => {
    return (
        <>
            <svg className={styles.svgFilters}>
                <filter id="grainyBlurOuter">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.6"
                        numOctaves="1"
                        seed="2"
                        result="noise"
                    />

                    {/* Blur the original text */}
                    <feGaussianBlur
                        in="SourceGraphic"
                        stdDeviation="9"
                        result="blur"
                    />

                    {/* Distort the blurred text using noise */}
                    <feDisplacementMap
                        in="blur"
                        in2="noise"
                        scale="15"
                        xChannelSelector="R"
                        yChannelSelector="G"
                    />
                </filter>
            </svg>
            <svg className={styles.svgFilters}>
                <filter id="grainyBlurMiddle">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.8"
                        numOctaves="1"
                        seed="2"
                        result="noise"
                    />

                    {/* Blur the original text */}
                    <feGaussianBlur
                        in="SourceGraphic"
                        stdDeviation="2.75"
                        result="blur"
                    />

                    {/* Distort the blurred text using noise */}
                    <feDisplacementMap
                        in="blur"
                        in2="noise"
                        scale="2.65"
                        xChannelSelector="R"
                        yChannelSelector="G"
                    />
                </filter>
            </svg>
            <svg className={styles.svgFilters}>
                <filter id="grainyBlurInner">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.8"
                        numOctaves="3"
                        seed="2"
                        result="noise"
                    />

                    {/* Blur the original text */}
                    <feGaussianBlur
                        in="SourceGraphic"
                        stdDeviation="1"
                        result="blur"
                    />

                    {/* Distort the blurred text using noise */}
                    <feDisplacementMap
                        in="blur"
                        in2="noise"
                        scale="1"
                        xChannelSelector="R"
                        yChannelSelector="G"
                    />
                </filter>
            </svg>
        </>
    )
}

export default SvgFilters;