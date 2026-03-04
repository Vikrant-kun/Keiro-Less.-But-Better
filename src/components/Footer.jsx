import React from 'react';
import { motion } from 'framer-motion';

/**
 * Footer
 * Minimal single-column + multi-column footer.
 * Clean links, sage green accent, Japanese character mark.
 */

const footerLinks = {
    Shop: ['New Arrivals', 'The Living Edit', 'Morning Ritual', 'The Table', 'Sleep Studio ', 'Sale'],
    Company: ['About Keiro', 'Philosophy', 'Journal', 'Sustainability', 'Press'],
    Help: ['Shipping & Returns', 'Care Instructions', 'Contact Us', 'FAQ'],
};

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer
            id="footer"
            style={{ backgroundColor: '#1A1A1A', color: '#FFFFFF', paddingTop: '80px', paddingBottom: '48px' }}
        >
            <div className="max-w-7xl mx-auto px-8 lg:px-16">
                {/* Top row */}
                <div className="flex flex-col lg:flex-row lg:items-start gap-16 lg:gap-24 pb-16 border-b border-white/10">
                    {/* Brand column */}
                    <div className="flex-shrink-0 lg:w-80">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            style={{
                                fontFamily: 'Cormorant Garamond, serif',
                                fontWeight: 400,
                                fontSize: '2rem',
                                letterSpacing: '0.2em',
                                textTransform: 'uppercase',
                                margin: '0 0 6px',
                            }}
                        >
                            Keiro
                        </motion.p>
                        <p
                            style={{
                                fontFamily: 'Cormorant Garamond, serif',
                                fontStyle: 'italic',
                                fontWeight: 300,
                                color: '#8A9E85',
                                fontSize: '0.9rem',
                                letterSpacing: '0.1em',
                                margin: '0 0 20px',
                            }}
                        >
                            Less. But better.
                        </p>
                        <p
                            style={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 300,
                                fontSize: '0.8rem',
                                lineHeight: 1.8,
                                color: 'rgba(255,255,255,0.4)',
                                maxWidth: 260,
                                margin: '0 0 28px',
                            }}
                        >
                            Objects designed for the quiet rhythms of daily life.
                            Crafted with patience, sold without haste.
                        </p>

                        {/* Newsletter micro-form */}
                        <label
                            htmlFor="footer-email"
                            style={{
                                display: 'block',
                                fontFamily: 'Inter, sans-serif',
                                fontSize: '0.65rem',
                                letterSpacing: '0.2em',
                                textTransform: 'uppercase',
                                color: 'rgba(255,255,255,0.35)',
                                marginBottom: 10,
                            }}
                        >
                            Join the list
                        </label>
                        <div className="flex">
                            <input
                                id="footer-email"
                                type="email"
                                placeholder="your@email.com"
                                style={{
                                    flex: 1,
                                    padding: '10px 14px',
                                    backgroundColor: 'rgba(255,255,255,0.06)',
                                    border: '1px solid rgba(255,255,255,0.12)',
                                    borderRight: 'none',
                                    color: '#ffffff',
                                    fontFamily: 'Inter, sans-serif',
                                    fontWeight: 300,
                                    fontSize: '0.8rem',
                                    outline: 'none',
                                    minWidth: 0,
                                }}
                            />
                            <button
                                id="footer-subscribe-btn"
                                style={{
                                    padding: '10px 16px',
                                    backgroundColor: '#8A9E85',
                                    border: 'none',
                                    color: '#ffffff',
                                    fontFamily: 'Inter, sans-serif',
                                    fontWeight: 400,
                                    fontSize: '0.65rem',
                                    letterSpacing: '0.12em',
                                    textTransform: 'uppercase',
                                    whiteSpace: 'nowrap',
                                    transition: 'background-color 0.3s ease',
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#6b7d67')}
                                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#8A9E85')}
                            >
                                →
                            </button>
                        </div>
                    </div>

                    {/* Links columns */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 flex-1">
                        {Object.entries(footerLinks).map(([category, links]) => (
                            <div key={category}>
                                <p
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                        fontWeight: 400,
                                        fontSize: '0.65rem',
                                        letterSpacing: '0.25em',
                                        textTransform: 'uppercase',
                                        color: 'rgba(255,255,255,0.35)',
                                        margin: '0 0 18px',
                                    }}
                                >
                                    {category}
                                </p>
                                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                                    {links.map((link) => (
                                        <li key={link} style={{ marginBottom: 11 }}>
                                            <motion.a
                                                href="#"
                                                id={`footer-link-${link.toLowerCase().replace(/\s+/g, '-')}`}
                                                style={{
                                                    fontFamily: 'Inter, sans-serif',
                                                    fontWeight: 300,
                                                    fontSize: '0.82rem',
                                                    color: 'rgba(255,255,255,0.55)',
                                                    textDecoration: 'none',
                                                    transition: 'color 0.3s ease',
                                                }}
                                                whileHover={{ color: '#ffffff' }}
                                            >
                                                {link}
                                            </motion.a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom row */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-8">
                    <p
                        style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 300,
                            fontSize: '0.72rem',
                            color: 'rgba(255,255,255,0.25)',
                            margin: 0,
                            letterSpacing: '0.05em',
                        }}
                    >
                        © {year} Keiro. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        {['Privacy Policy', 'Terms', 'Accessibility'].map((item) => (
                            <motion.a
                                key={item}
                                href="#"
                                id={`footer-legal-${item.toLowerCase().replace(/\s+/g, '-')}`}
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                    fontWeight: 300,
                                    fontSize: '0.72rem',
                                    color: 'rgba(255,255,255,0.25)',
                                    textDecoration: 'none',
                                }}
                                whileHover={{ color: 'rgba(255,255,255,0.6)' }}
                            >
                                {item}
                            </motion.a>
                        ))}
                        {/* Japanese mark */}
                        <span
                            style={{
                                fontFamily: 'Cormorant Garamond, serif',
                                fontSize: '1.1rem',
                                color: '#8A9E85',
                                opacity: 0.6,
                                marginLeft: 4,
                            }}
                            title="Keiro (径) — The Path"
                        >
                            径
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
