import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { PageHero } from './CollectionsPage';

/**
 * PhilosophyPage
 * Keiro's brand philosophy — a long-form editorial page.
 * Communicates the brand's core beliefs through text, whitespace,
 * and conceptual Japanese ideas: Ma, Wabi-sabi, Shokunin.
 */

// Philosophy pillar data
const pillars = [
    {
        kanji: '間',
        romaji: 'Ma',
        concept: 'Negative Space',
        body:
            'Ma is the Japanese concept of the space between things — the pause between notes that makes music possible. At Keiro, we design for absence as much as presence. A room where nothing is unnecessary is a room where everything breathes.',
    },
    {
        kanji: '侘寂',
        romaji: 'Wabi-sabi',
        concept: 'The Beauty of Imperfection',
        body:
            'Every Keiro object carries the mark of its making. A ceramicist\'s fingerprint in the clay. A slight variation in the grain of wood. These are not flaws — they are evidence of the human hand, and they are exactly what makes a thing worth keeping.',
    },
    {
        kanji: '職人',
        romaji: 'Shokunin',
        concept: 'The Way of the Craftsperson',
        body:
            'Shokunin describes a master craftsperson who has devoted their life to a single discipline — not for recognition, but because the act of making, done with full attention and love, is its own reward. We seek these people. We support their work.',
    },
];

const PhilosophyPillar = ({ pillar, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start py-16 border-b"
            style={{ borderColor: 'rgba(26,26,26,0.08)' }}
        >
            {/* Kanji block */}
            <div className="flex-shrink-0" style={{ width: 120 }}>
                <p
                    style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 300,
                        fontSize: '3.5rem',
                        color: '#8A9E85',
                        margin: '0 0 4px',
                        lineHeight: 1,
                    }}
                >
                    {pillar.kanji}
                </p>
                <p
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.65rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: 'rgba(26,26,26,0.35)',
                        margin: 0,
                    }}
                >
                    {pillar.romaji}
                </p>
            </div>

            {/* Text block */}
            <div className="flex-1">
                <p
                    style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 400,
                        fontStyle: 'italic',
                        fontSize: '1.1rem',
                        color: '#1A1A1A',
                        margin: '0 0 18px',
                        letterSpacing: '0.02em',
                    }}
                >
                    {pillar.concept}
                </p>
                <p
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.9rem',
                        lineHeight: 1.9,
                        color: 'rgba(26,26,26,0.62)',
                        margin: 0,
                        maxWidth: 560,
                    }}
                >
                    {pillar.body}
                </p>
            </div>
        </motion.div>
    );
};

const PhilosophyPage = () => {
    const manifestoRef = useRef(null);
    const isManifestoInView = useInView(manifestoRef, { once: true, amount: 0.2 });

    return (
        <div style={{ backgroundColor: '#F5F0EB' }}>
            <PageHero
                eyebrow="Our Philosophy"
                title={<>We design for<br /><em>the space between.</em></>}
                subtitle="Keiro is not a store. It is a point of view. A proposition that the quality of our inner lives is shaped — quietly, incrementally — by the objects and spaces we choose to inhabit."
            />

            {/* Three Core Pillars */}
            <section className="py-8 px-8 lg:px-16" style={{ backgroundColor: '#FFFFFF' }}>
                <div className="max-w-7xl mx-auto">
                    {pillars.map((pillar, index) => (
                        <PhilosophyPillar key={pillar.romaji} pillar={pillar} index={index} />
                    ))}
                </div>
            </section>

            {/* Manifesto block — dark, full-width */}
            <section
                ref={manifestoRef}
                className="py-28 px-8 lg:px-16"
                style={{ backgroundColor: '#1A1A1A' }}
            >
                <div className="max-w-4xl mx-auto text-center">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={isManifestoInView ? { opacity: 1 } : {}}
                        transition={{ duration: 1 }}
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: '0.65rem',
                            letterSpacing: '0.3em',
                            textTransform: 'uppercase',
                            color: '#8A9E85',
                            marginBottom: 28,
                        }}
                    >
                        — The Keiro Manifesto
                    </motion.p>

                    {[
                        'Buy less. Choose well.',
                        'Slow down. Look closer.',
                        'Let function be the ornament.',
                        'Honour the hand that made it.',
                        'Live lightly. But fully.',
                    ].map((line, i) => (
                        <motion.p
                            key={i}
                            initial={{ opacity: 0, y: 16 }}
                            animate={isManifestoInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 1, delay: 0.1 + i * 0.12 }}
                            style={{
                                fontFamily: 'Cormorant Garamond, serif',
                                fontWeight: 300,
                                fontSize: 'clamp(1.4rem, 3vw, 2.2rem)',
                                color: i % 2 === 0 ? '#FFFFFF' : 'rgba(255,255,255,0.45)',
                                lineHeight: 1.5,
                                margin: '0 0 8px',
                                fontStyle: i === 4 ? 'italic' : 'normal',
                            }}
                        >
                            {line}
                        </motion.p>
                    ))}
                </div>
            </section>

            {/* Closing — light */}
            <section className="py-24 px-8 lg:px-16" style={{ backgroundColor: '#F5F0EB' }}>
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
                    <div className="flex-1">
                        <motion.h2
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            style={{
                                fontFamily: 'Cormorant Garamond, serif',
                                fontWeight: 300,
                                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                                color: '#1A1A1A',
                                lineHeight: 1.15,
                                margin: 0,
                            }}
                        >
                            A path, not a destination.
                        </motion.h2>
                    </div>
                    <div className="flex-1">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 }}
                            style={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 300,
                                fontSize: '0.9rem',
                                lineHeight: 1.9,
                                color: 'rgba(26,26,26,0.55)',
                                margin: 0,
                            }}
                        >
                            Keiro (径) means "path" in Japanese. It implies not a destination,
                            but a way of moving through the world — with presence, with care,
                            and with an eye for what truly matters. That is what we are building:
                            not just a brand, but a practice.
                        </motion.p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PhilosophyPage;
