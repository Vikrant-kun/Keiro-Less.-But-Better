import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { PageHero } from './CollectionsPage';

/**
 * AboutPage
 * Brand story, founding ethos, and a commitment to makers.
 * Feels like a letter, not a press release.
 */

const values = [
    {
        title: 'Durability over novelty',
        body: 'We don\'t design for seasons. We design for decades. Every Keiro piece is built to the standard of an heirloom — to be passed on, not discarded.',
    },
    {
        title: 'Proximity to making',
        body: 'We visit every workshop we work with. We want to understand the materials, the process, the people. Product decisions are made with makers, not for them.',
    },
    {
        title: 'Radical honesty',
        body: 'We tell you where things are made, what they\'re made of, and how long they should last. If a product has limitations, we\'ll tell you.',
    },
    {
        title: 'Small, slow, intentional',
        body: 'We launch new products rarely and deliberately. Our goal is not to grow our catalog. It is to refine it — down to the essentials, done beautifully.',
    },
];

const AboutPage = () => {
    const valuesRef = useRef(null);
    const isValuesInView = useInView(valuesRef, { once: true, amount: 0.1 });

    return (
        <div style={{ backgroundColor: '#F5F0EB' }}>
            <PageHero
                eyebrow="Our Story"
                title={<>Built on<br /><em>quiet conviction.</em></>}
                subtitle="Keiro began with a simple question: what if a design brand existed to help people own less — but own it better?"
            />

            {/* Founding story */}
            <section className="py-20 px-8 lg:px-16" style={{ backgroundColor: '#FFFFFF' }}>
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Image column */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="relative overflow-hidden"
                        style={{ aspectRatio: '4/5', backgroundColor: '#e8e2db' }}
                    >
                        <img
                            src="/collection-2.jpg"
                            alt="Keiro founder's workshop"
                            className="w-full h-full object-cover"
                        />
                        <div
                            className="absolute bottom-6 left-6 right-6 p-5"
                            style={{
                                backgroundColor: 'rgba(245,240,235,0.95)',
                                backdropFilter: 'blur(8px)',
                            }}
                        >
                            <p style={{
                                fontFamily: 'Cormorant Garamond, serif',
                                fontWeight: 400,
                                fontStyle: 'italic',
                                fontSize: '1rem',
                                color: '#1A1A1A',
                                margin: '0 0 4px',
                            }}>
                                "Less. But better."
                            </p>
                            <p style={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 300,
                                fontSize: '0.62rem',
                                color: 'rgba(26,26,26,0.45)',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                margin: 0,
                            }}>
                                Dieter Rams — 1976
                            </p>
                        </div>
                    </motion.div>

                    {/* Text column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="flex flex-col justify-center"
                    >
                        <p style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: '0.7rem',
                            letterSpacing: '0.3em',
                            textTransform: 'uppercase',
                            color: '#8A9E85',
                            marginBottom: 20,
                        }}>
                            — The Beginning
                        </p>
                        {[
                            'Keiro was founded in 2021 by two people who kept visiting the same places — certain workshops in Kyoto, certain stores in Copenhagen, certain makers\' studios in Lisbon — and kept thinking: why can\'t this be how everything is?',
                            'These places shared something. They were unhurried. The people working in them had devoted themselves to a single discipline with the kind of single-pointed focus that only comes from years of practice. The objects they made carried that presence.',
                            'We built Keiro to be a bridge between those makers and people who want to live the way those places felt — calm, considered, and full of quiet beauty. Not as an aesthetic exercise, but as a way of life.',
                            'The name Keiro (径) means "path" in Japanese. Not the destination — the path. The daily practice of choosing, again and again, intention over impulse.',
                        ].map((para, i) => (
                            <motion.p
                                key={i}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.9, delay: i * 0.1 }}
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                    fontWeight: 300,
                                    fontSize: '0.9rem',
                                    lineHeight: 1.9,
                                    color: 'rgba(26,26,26,0.62)',
                                    marginBottom: 18,
                                }}
                            >
                                {para}
                            </motion.p>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Values */}
            <section
                ref={valuesRef}
                className="py-24 px-8 lg:px-16"
                style={{ backgroundColor: '#F5F0EB' }}
            >
                <div className="max-w-7xl mx-auto">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={isValuesInView ? { opacity: 1 } : {}}
                        transition={{ duration: 1 }}
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: '0.7rem',
                            letterSpacing: '0.3em',
                            textTransform: 'uppercase',
                            color: '#8A9E85',
                            marginBottom: 48,
                        }}
                    >
                        — How We Work
                    </motion.p>
                    <div className="grid md:grid-cols-2 gap-x-16 gap-y-0">
                        {values.map((value, i) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 1, delay: i * 0.12 }}
                                className="py-10 border-t"
                                style={{ borderColor: 'rgba(26,26,26,0.1)' }}
                            >
                                <p style={{
                                    fontFamily: 'Inter, sans-serif',
                                    fontWeight: 300,
                                    fontSize: '0.65rem',
                                    letterSpacing: '0.08em',
                                    color: 'rgba(26,26,26,0.3)',
                                    margin: '0 0 12px',
                                }}>
                                    0{i + 1}
                                </p>
                                <h3 style={{
                                    fontFamily: 'Cormorant Garamond, serif',
                                    fontWeight: 400,
                                    fontSize: '1.5rem',
                                    color: '#1A1A1A',
                                    margin: '0 0 12px',
                                    lineHeight: 1.2,
                                }}>
                                    {value.title}
                                </h3>
                                <p style={{
                                    fontFamily: 'Inter, sans-serif',
                                    fontWeight: 300,
                                    fontSize: '0.85rem',
                                    lineHeight: 1.85,
                                    color: 'rgba(26,26,26,0.55)',
                                    margin: 0,
                                }}>
                                    {value.body}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Closing dark strip */}
            <section
                className="py-24 px-8 lg:px-16"
                style={{ backgroundColor: '#1A1A1A' }}
            >
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                    <div className="flex-1">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            style={{
                                fontFamily: 'Cormorant Garamond, serif',
                                fontWeight: 300,
                                fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                                color: '#FFFFFF',
                                lineHeight: 1.25,
                                margin: 0,
                            }}
                        >
                            Want to work with us, or simply say hello?
                        </motion.p>
                    </div>
                    <div>
                        <Link
                            to="/journal"
                            id="about-journal-link"
                            style={{
                                display: 'inline-block',
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 400,
                                fontSize: '0.72rem',
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                color: '#1A1A1A',
                                backgroundColor: '#FFFFFF',
                                padding: '14px 32px',
                                textDecoration: 'none',
                                transition: 'background-color 0.3s ease, color 0.3s ease',
                                marginRight: 16,
                                marginBottom: 12,
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#8A9E85';
                                e.currentTarget.style.color = '#ffffff';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#FFFFFF';
                                e.currentTarget.style.color = '#1A1A1A';
                            }}
                        >
                            Read the Journal
                        </Link>
                        <a
                            href="mailto:hello@keiro.world"
                            id="about-email-link"
                            style={{
                                display: 'inline-block',
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 300,
                                fontSize: '0.72rem',
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                color: 'rgba(255,255,255,0.6)',
                                textDecoration: 'none',
                                borderBottom: '1px solid rgba(255,255,255,0.2)',
                                paddingBottom: '2px',
                                transition: 'color 0.3s ease',
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = '#ffffff'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
                        >
                            hello@keiro.world
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
