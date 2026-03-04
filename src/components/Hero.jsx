import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';

/**
 * Hero Section
 * Full-screen hero with:
 * - Background image that slides up on load
 * - Staggered text fade-in entrance animation
 * - Japanese character accent
 * - Scroll indicator
 */
const Hero = () => {
    const ref = useRef(null);

    // Stagger parent container for children animations
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.25,
                delayChildren: 0.4,
            },
        },
    };

    const fadeSlideUp = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
        },
    };

    const fadeIn = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { duration: 1.4, ease: 'easeOut' },
        },
    };

    return (
        <section
            id="hero"
            className="relative w-full overflow-hidden flex items-end"
            style={{ height: '100svh', minHeight: '600px' }}
        >
            {/* Background image slides up on mount */}
            <motion.div
                className="absolute inset-0 w-full h-full"
                initial={{ y: '8%', scale: 1.06 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ duration: 2.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
                <img
                    src="/hero-bg.jpg"
                    alt="Keiro lifestyle — serene Japanese-inspired interior"
                    className="w-full h-full object-cover"
                    style={{ filter: 'brightness(0.75)' }}
                    loading="eager"
                />
                {/* Gradient overlay: bottom dark fade for text legibility */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(to top, rgba(26,26,26,0.85) 0%, rgba(26,26,26,0.3) 50%, rgba(26,26,26,0.1) 100%)',
                    }}
                />
            </motion.div>

            {/* Content */}
            <motion.div
                ref={ref}
                className="relative z-10 w-full max-w-7xl mx-auto px-8 lg:px-16 pb-20 lg:pb-28"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Japanese accent character */}
                <motion.p
                    variants={fadeIn}
                    className="text-sm tracking-[0.4em] uppercase mb-6"
                    style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        color: '#8A9E85',
                        fontStyle: 'italic',
                    }}
                >
                    径 &nbsp;—&nbsp; The Path
                </motion.p>

                {/* Main headline */}
                <motion.h1
                    variants={fadeSlideUp}
                    className="m-0 leading-none"
                    style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 300,
                        fontSize: 'clamp(3.5rem, 9vw, 9rem)',
                        color: '#FFFFFF',
                        letterSpacing: '-0.01em',
                    }}
                >
                    Less.
                    <br />
                    <em style={{ fontStyle: 'italic', fontWeight: 300 }}>But better.</em>
                </motion.h1>

                {/* Subline */}
                <motion.p
                    variants={fadeSlideUp}
                    className="mt-8 max-w-md"
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '1rem',
                        lineHeight: 1.8,
                        color: 'rgba(255,255,255,0.72)',
                        letterSpacing: '0.02em',
                    }}
                >
                    Objects made to last. Spaces made to breathe. A way of living rooted in
                    clarity, craft, and quiet beauty.
                </motion.p>

                {/* CTAs */}
                <motion.div variants={fadeSlideUp} className="mt-10 flex items-center gap-8">
                    <Link
                        to="/collections"
                        id="hero-shop-btn"
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 400,
                            fontSize: '0.75rem',
                            color: '#1A1A1A',
                            backgroundColor: '#FFFFFF',
                            padding: '14px 36px',
                            textDecoration: 'none',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            transition: 'background-color 0.4s ease, color 0.4s ease',
                            display: 'inline-block',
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
                        Enter the World of Keiro
                    </Link>
                    <Link
                        to="/philosophy"
                        id="hero-philosophy-btn"
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: '0.75rem',
                            color: 'rgba(255,255,255,0.75)',
                            textDecoration: 'none',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            borderBottom: '1px solid rgba(255,255,255,0.3)',
                            paddingBottom: '2px',
                            transition: 'color 0.3s ease, border-color 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = 'rgba(255,255,255,1)';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.7)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = 'rgba(255,255,255,0.75)';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                        }}
                    >
                        Our Philosophy
                    </Link>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 right-10 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.4, duration: 1 }}
                aria-hidden="true"
            >
                <span
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.6rem',
                        letterSpacing: '0.25em',
                        color: 'rgba(255,255,255,0.5)',
                        textTransform: 'uppercase',
                        writingMode: 'vertical-rl',
                    }}
                >
                    Scroll
                </span>
                <motion.div
                    style={{
                        width: 1,
                        height: 40,
                        backgroundColor: 'rgba(255,255,255,0.3)',
                        position: 'relative',
                        overflow: 'hidden',
                    }}
                >
                    <motion.div
                        style={{
                            width: 1,
                            height: '100%',
                            backgroundColor: '#8A9E85',
                            position: 'absolute',
                            top: '-100%',
                        }}
                        animate={{ top: ['−100%', '100%'] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
