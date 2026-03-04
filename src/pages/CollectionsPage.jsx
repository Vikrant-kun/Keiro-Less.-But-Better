import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Collections from '../components/Collections';

/**
 * CollectionsPage
 * Full collections page with:
 * - Minimal editorial page hero banner
 * - The full Collections grid (reused component)
 * - Additional feature strip
 */

// Page hero reusable component (used across inner pages)
export const PageHero = ({ eyebrow, title, subtitle, bgColor = '#F5F0EB' }) => {
    return (
        <section
            className="pt-36 pb-20 px-8 lg:px-16"
            style={{ backgroundColor: bgColor }}
        >
            <div className="max-w-7xl mx-auto">
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.7rem',
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase',
                        color: '#8A9E85',
                        marginBottom: 20,
                    }}
                >
                    — {eyebrow}
                </motion.p>
                <motion.h1
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.1, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 300,
                        fontSize: 'clamp(2.8rem, 6vw, 6rem)',
                        color: '#1A1A1A',
                        lineHeight: 1.05,
                        margin: '0 0 28px',
                        letterSpacing: '-0.01em',
                    }}
                >
                    {title}
                </motion.h1>
                {subtitle && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: '1rem',
                            lineHeight: 1.8,
                            color: 'rgba(26,26,26,0.55)',
                            maxWidth: 520,
                            margin: 0,
                        }}
                    >
                        {subtitle}
                    </motion.p>
                )}
                {/* Divider */}
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: 64 }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    style={{ height: 1, backgroundColor: '#8A9E85', marginTop: 40 }}
                />
            </div>
        </section>
    );
};

const CollectionsPage = () => {
    return (
        <div style={{ backgroundColor: '#F5F0EB' }}>
            <PageHero
                eyebrow="All Collections"
                title={<>Quiet things,<br /><em>carefully made.</em></>}
                subtitle="Each collection is built around a single idea: that the objects we surround ourselves with shape the quality of our daily experience."
            />

            {/* The existing Collections grid — full width */}
            <div style={{ backgroundColor: '#FFFFFF' }}>
                <Collections />
            </div>

            {/* Craftsmanship strip */}
            <section
                className="py-24 px-8 lg:px-16"
                style={{ backgroundColor: '#1A1A1A' }}
            >
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
                    <div className="flex-1">
                        <p style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: '0.7rem',
                            letterSpacing: '0.3em',
                            textTransform: 'uppercase',
                            color: '#8A9E85',
                            marginBottom: 16,
                        }}>
                            — Our Promise
                        </p>
                        <h2 style={{
                            fontFamily: 'Cormorant Garamond, serif',
                            fontWeight: 300,
                            fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                            color: '#FFFFFF',
                            lineHeight: 1.2,
                            margin: '0 0 20px',
                        }}>
                            Every object earns its place.
                        </h2>
                        <p style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: '0.9rem',
                            lineHeight: 1.9,
                            color: 'rgba(255,255,255,0.45)',
                            maxWidth: 480,
                            margin: 0,
                        }}>
                            We work with a small number of makers — mostly in Japan, Scandinavia, and
                            Portugal — who share our belief that a thing made well is a thing that lasts.
                            No fast cycles. No trend-chasing. Just durable, honest work.
                        </p>
                    </div>
                    <div className="flex-shrink-0 grid grid-cols-3 gap-4" style={{ width: 'min(100%, 400px)' }}>
                        {['Washi', 'Hinoki', 'Tsugi'].map((craft, i) => (
                            <motion.div
                                key={craft}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                style={{
                                    padding: '24px 16px',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    textAlign: 'center',
                                }}
                            >
                                <p style={{
                                    fontFamily: 'Cormorant Garamond, serif',
                                    fontWeight: 400,
                                    fontSize: '1.1rem',
                                    color: '#8A9E85',
                                    margin: '0 0 6px',
                                }}>{craft}</p>
                                <p style={{
                                    fontFamily: 'Inter, sans-serif',
                                    fontWeight: 300,
                                    fontSize: '0.62rem',
                                    color: 'rgba(255,255,255,0.3)',
                                    letterSpacing: '0.1em',
                                    textTransform: 'uppercase',
                                    margin: 0,
                                }}>Japanese craft</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CollectionsPage;
