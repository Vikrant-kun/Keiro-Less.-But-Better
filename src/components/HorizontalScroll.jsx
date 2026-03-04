import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'framer-motion';

/**
 * HorizontalScroll
 * A horizontal scrolling showcase of lifestyle product cards.
 * Uses CSS scroll-snap and drag scrolling for a premium feel.
 */

const products = [
    {
        id: 1,
        name: 'Washi Paper Lamp',
        category: 'Lighting',
        price: '¥12,800',
        description: 'Hand-pleated washi diffused in morning light.',
        image: '/product-1.jpg',
        accent: '#8A9E85',
    },
    {
        id: 2,
        name: 'Hinoki Bath Tray',
        category: 'Bathroom',
        price: '¥8,400',
        description: 'Japanese cypress aged to a warm golden grain.',
        image: '/product-2.jpg',
        accent: '#c9b89a',
    },
    {
        id: 3,
        name: 'Linen Throw Blanket',
        category: 'Textiles',
        price: '¥15,200',
        description: 'Stone-washed Belgian linen. Soft from the first use.',
        image: '/product-3.jpg',
        accent: '#8A9E85',
    },
    {
        id: 4,
        name: 'Ceramic Ritual Cup',
        category: 'Tableware',
        price: '¥4,600',
        description: 'Thrown on a wheel. Imperfect by intention.',
        image: '/product-4.jpg',
        accent: '#a0998e',
    },
    {
        id: 5,
        name: 'Bamboo Desk Organizer',
        category: 'Workspace',
        price: '¥6,900',
        description: 'Harvest bamboo milled with precision joins.',
        image: '/product-5.jpg',
        accent: '#8A9E85',
    },
];

const ProductCard = ({ product, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    return (
        <motion.div
            ref={ref}
            id={`product-card-${product.id}`}
            data-cursor="hover"
            className="flex-shrink-0 snap-start"
            style={{ width: 'clamp(280px, 30vw, 380px)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
            {/* Image area */}
            <div
                className="relative overflow-hidden"
                style={{ aspectRatio: '3/4', backgroundColor: '#e8e2db' }}
            >
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out"
                    style={{ transform: 'scale(1)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                {/* Category badge */}
                <span
                    className="absolute top-4 left-4 text-xs tracking-widest uppercase px-3 py-1"
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        backgroundColor: 'rgba(255,255,255,0.85)',
                        color: '#1A1A1A',
                        letterSpacing: '0.12em',
                    }}
                >
                    {product.category}
                </span>
            </div>

            {/* Card content */}
            <div className="pt-5 pb-2">
                <div className="flex items-start justify-between">
                    <h3
                        style={{
                            fontFamily: 'Cormorant Garamond, serif',
                            fontWeight: 400,
                            fontSize: '1.4rem',
                            color: '#1A1A1A',
                            margin: 0,
                        }}
                    >
                        {product.name}
                    </h3>
                    <span
                        style={{
                            fontFamily: 'Cormorant Garamond, serif',
                            fontWeight: 300,
                            fontSize: '1.1rem',
                            color: '#8A9E85',
                            flexShrink: 0,
                            marginLeft: 12,
                        }}
                    >
                        {product.price}
                    </span>
                </div>
                <p
                    className="mt-2"
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.82rem',
                        color: 'rgba(26,26,26,0.55)',
                        lineHeight: 1.7,
                        margin: '8px 0 0',
                    }}
                >
                    {product.description}
                </p>
            </div>
        </motion.div>
    );
};

const HorizontalScroll = () => {
    const scrollRef = useRef(null);
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

    return (
        <section
            id="products"
            ref={sectionRef}
            className="py-28"
            style={{ backgroundColor: '#F5F0EB', overflow: 'hidden' }}
        >
            {/* Section header */}
            <div className="max-w-7xl mx-auto px-8 lg:px-16 mb-14">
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
                        marginBottom: 12,
                    }}
                >
                    — Curated Objects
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
                    Made with intention.
                    <br />
                    <em>Built to endure.</em>
                </motion.h2>
            </div>

            {/* Horizontal scroll container */}
            <div
                ref={scrollRef}
                id="product-scroll-container"
                className="flex gap-8 overflow-x-auto pb-6"
                style={{
                    scrollSnapType: 'x mandatory',
                    scrollbarWidth: 'none',
                    WebkitOverflowScrolling: 'touch',
                    paddingLeft: 'max(2rem, calc((100vw - 1280px) / 2 + 4rem))',
                    paddingRight: '2rem',
                }}
            >
                {products.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                ))}
                {/* End spacer */}
                <div className="flex-shrink-0" style={{ width: 'max(2rem, calc((100vw - 1280px) / 2))' }} />
            </div>

            {/* Drag hint */}
            <motion.p
                className="text-center mt-8"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 0.6 }}
                style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 300,
                    fontSize: '0.7rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'rgba(26,26,26,0.35)',
                }}
            >
                ← Scroll to explore →
            </motion.p>
        </section>
    );
};

export default HorizontalScroll;
