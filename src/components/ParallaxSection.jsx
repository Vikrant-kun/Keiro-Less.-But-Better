import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * ParallaxSection
 * A full-width section with a parallax background image effect.
 * The background moves at a different speed than the foreground text.
 * Section: "Philosophy" — communicates brand ethos.
 */
const ParallaxSection = () => {
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    // Parallax: move the background image upward as user scrolls down
    const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section
            id="philosophy"
            ref={sectionRef}
            className="relative overflow-hidden"
            style={{ height: '80vh', minHeight: 480 }}
        >
            {/* Parallax background */}
            <motion.div
                className="absolute inset-0 w-full"
                style={{
                    y: backgroundY,
                    height: '130%',
                    top: '-15%',
                }}
            >
                <img
                    src="/parallax-bg.jpg"
                    alt="Serene Japanese garden with raked gravel and moss"
                    className="w-full h-full object-cover"
                    style={{ filter: 'brightness(0.55) saturate(0.85)' }}
                />
            </motion.div>

            {/* Subtle texture overlay */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        'linear-gradient(135deg, rgba(26,26,26,0.4) 0%, rgba(26,26,26,0.15) 50%, rgba(26,26,26,0.5) 100%)',
                }}
            />

            {/* Foreground content */}
            <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-8"
                style={{ y: textY, opacity }}
            >
                {/* Decorative line */}
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 48 }}
                    transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    viewport={{ once: true }}
                    style={{ height: 1, backgroundColor: '#8A9E85', marginBottom: 32 }}
                />

                <p
                    style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 300,
                        fontStyle: 'italic',
                        fontSize: 'clamp(0.9rem, 1.5vw, 1.15rem)',
                        color: 'rgba(255,255,255,0.6)',
                        letterSpacing: '0.25em',
                        textTransform: 'uppercase',
                        marginBottom: 28,
                    }}
                >
                    Our Philosophy
                </p>

                <motion.blockquote
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                    viewport={{ once: true }}
                    style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 300,
                        fontSize: 'clamp(1.8rem, 4.5vw, 3.8rem)',
                        color: '#FFFFFF',
                        lineHeight: 1.3,
                        margin: '0 auto',
                        maxWidth: '800px',
                        letterSpacing: '-0.01em',
                    }}
                >
                    "We design for the space
                    <br />
                    between things."
                </motion.blockquote>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    viewport={{ once: true }}
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.85rem',
                        color: 'rgba(255,255,255,0.5)',
                        marginTop: 32,
                        letterSpacing: '0.05em',
                        lineHeight: 1.9,
                        maxWidth: '480px',
                    }}
                >
                    Ma (間) — the Japanese concept of negative space. We believe what is
                    left out is as important as what is included.
                </motion.p>

                {/* Bottom line */}
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 48 }}
                    transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    viewport={{ once: true }}
                    style={{ height: 1, backgroundColor: '#8A9E85', marginTop: 40 }}
                />
            </motion.div>
        </section>
    );
};

export default ParallaxSection;
