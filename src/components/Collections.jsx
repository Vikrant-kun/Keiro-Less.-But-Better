import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * Collections Section
 * A 2x2 (+ wide) grid of collection cards.
 * On hover: smooth scale + overlay text reveal.
 */

const collections = [
    {
        id: 'living',
        name: 'The Living Edit',
        subtitle: 'Furniture & Decor',
        items: '24 pieces',
        image: '/collection-1.jpg',
        wide: true,
    },
    {
        id: 'ritual',
        name: 'Morning Ritual',
        subtitle: 'Bath & Body',
        items: '12 pieces',
        image: '/collection-2.jpg',
        wide: false,
    },
    {
        id: 'table',
        name: 'The Table',
        subtitle: 'Dining & Kitchen',
        items: '18 pieces',
        image: '/collection-3.jpg',
        wide: false,
    },
    {
        id: 'sleep',
        name: 'Sleep Studio',
        subtitle: 'Bedding & Textiles',
        items: '9 pieces',
        image: '/collection-4.jpg',
        wide: false,
    },
    {
        id: 'workspace',
        name: 'Still Work',
        subtitle: 'Desk & Workspace',
        items: '15 pieces',
        image: '/collection-5.jpg',
        wide: false,
    },
];

const CollectionCard = ({ collection, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    return (
        <motion.a
            ref={ref}
            href={`#collection-${collection.id}`}
            id={`collection-card-${collection.id}`}
            data-cursor="hover"
            className="relative overflow-hidden block group no-underline"
            style={{
                gridColumn: collection.wide ? 'span 2' : 'span 1',
                aspectRatio: collection.wide ? '16/9' : '4/5',
                backgroundColor: '#e0dbd4',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
                duration: 1.1,
                delay: index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
            }}
            whileHover="hover"
        >
            {/* Background image with scale */}
            <motion.img
                src={collection.image}
                alt={collection.name}
                className="absolute inset-0 w-full h-full object-cover"
                variants={{
                    hover: { scale: 1.07 },
                }}
                transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ scale: 1 }}
            />

            {/* Dark overlay — appears on hover */}
            <motion.div
                className="absolute inset-0"
                style={{ backgroundColor: 'rgba(26,26,26,0)' }}
                variants={{
                    hover: { backgroundColor: 'rgba(26,26,26,0.55)' },
                }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
            />

            {/* Always-visible bottom gradient + title */}
            <div
                className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8"
                style={{
                    background:
                        'linear-gradient(to top, rgba(26,26,26,0.75) 0%, rgba(26,26,26,0) 55%)',
                }}
            >
                <p
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.65rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: '#8A9E85',
                        margin: '0 0 6px',
                    }}
                >
                    {collection.subtitle}
                </p>
                <h3
                    style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 400,
                        fontSize: collection.wide ? '2rem' : '1.5rem',
                        color: '#ffffff',
                        margin: 0,
                        lineHeight: 1.2,
                    }}
                >
                    {collection.name}
                </h3>
            </div>

            {/* Hover CTA — slides up from bottom */}
            <motion.div
                className="absolute bottom-6 lg:bottom-8 right-6 lg:right-8 flex items-center gap-3"
                initial={{ opacity: 0, y: 12 }}
                variants={{
                    hover: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
            >
                <span
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.7rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.8)',
                    }}
                >
                    {collection.items}
                </span>
                <span
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        border: '1px solid rgba(255,255,255,0.5)',
                        color: '#ffffff',
                        fontSize: '1rem',
                    }}
                >
                    →
                </span>
            </motion.div>
        </motion.a>
    );
};

const Collections = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.1 });

    return (
        <section
            id="collections"
            ref={ref}
            className="py-28"
            style={{ backgroundColor: '#FFFFFF' }}
        >
            <div className="max-w-7xl mx-auto px-8 lg:px-16">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
                    <div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ duration: 1 }}
                            style={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 300,
                                fontSize: '0.7rem',
                                letterSpacing: '0.3em',
                                textTransform: 'uppercase',
                                color: '#8A9E85',
                                margin: '0 0 12px',
                            }}
                        >
                            — Seasonal Collections
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 1.1, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                            style={{
                                fontFamily: 'Cormorant Garamond, serif',
                                fontWeight: 300,
                                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                                color: '#1A1A1A',
                                margin: 0,
                                lineHeight: 1.15,
                            }}
                        >
                            Quiet things,
                            <br />
                            <em>carefully made.</em>
                        </motion.h2>
                    </div>
                    <motion.a
                        id="view-all-collections"
                        href="#"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{
                            default: { duration: 1, delay: 0.3 },
                            color: { duration: 0.3 },
                            borderBottomColor: { duration: 0.3 },
                        }}
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: '0.75rem',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: '#1A1A1A',
                            textDecoration: 'none',
                            borderBottom: '1px solid rgba(26,26,26,0.25)',
                            paddingBottom: 2,
                            whiteSpace: 'nowrap',
                            flexShrink: 0,
                            alignSelf: 'flex-end',
                        }}
                        whileHover={{ borderBottomColor: '#8A9E85', color: '#8A9E85' }}
                    >
                        View All Collections →
                    </motion.a>
                </div>

                {/* Grid */}
                <div
                    className="grid gap-3"
                    style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}
                >
                    {collections.map((collection, index) => (
                        <CollectionCard key={collection.id} collection={collection} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Collections;
