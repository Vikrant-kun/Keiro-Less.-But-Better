import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * Navbar
 * Sticky navigation using React Router <Link> for client-side routing.
 * Transitions: transparent (over hero) → frosted white with shadow on scroll.
 */
const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Only go transparent at the very top on the homepage
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        // If not on home, start already "scrolled" (white navbar)
        if (!isHome) {
            setScrolled(true);
        } else {
            setScrolled(window.scrollY > 60);
        }
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHome]);

    const links = [
        { label: 'Collections', to: '/collections' },
        { label: 'Philosophy', to: '/philosophy' },
        { label: 'Journal', to: '/journal' },
        { label: 'About', to: '/about' },
    ];

    const isTransparent = isHome && !scrolled;

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ease-in-out"
            style={{
                backgroundColor: isTransparent ? 'transparent' : 'rgba(255,255,255,0.92)',
                backdropFilter: isTransparent ? 'none' : 'blur(12px)',
                boxShadow: isTransparent ? 'none' : '0 1px 0 rgba(26,26,26,0.08)',
            }}
        >
            <div className="max-w-7xl mx-auto px-8 lg:px-16 flex items-center justify-between py-5">

                {/* Logo */}
                <Link
                    to="/"
                    id="nav-logo"
                    style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 500,
                        fontSize: '1.5rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                        color: isTransparent ? '#ffffff' : '#1A1A1A',
                        transition: 'color 0.6s ease',
                    }}
                >
                    Keiro
                </Link>

                {/* Desktop Links */}
                <ul className="hidden md:flex gap-10 list-none m-0 p-0">
                    {links.map((link) => {
                        const isActive = location.pathname === link.to;
                        return (
                            <li key={link.to}>
                                <Link
                                    to={link.to}
                                    id={`nav-${link.label.toLowerCase()}`}
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                        fontWeight: 300,
                                        fontSize: '0.75rem',
                                        letterSpacing: '0.15em',
                                        textTransform: 'uppercase',
                                        textDecoration: 'none',
                                        color: isTransparent
                                            ? 'rgba(255,255,255,0.85)'
                                            : isActive
                                                ? '#1A1A1A'
                                                : 'rgba(26,26,26,0.6)',
                                        transition: 'color 0.4s ease',
                                        position: 'relative',
                                        paddingBottom: '3px',
                                        // Active underline
                                        borderBottom: isActive
                                            ? `1px solid ${isTransparent ? 'rgba(255,255,255,0.6)' : '#8A9E85'}`
                                            : '1px solid transparent',
                                    }}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* CTA */}
                <Link
                    to="/collections"
                    id="nav-cta"
                    className="hidden md:block no-underline"
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: '0.7rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        padding: '10px 22px',
                        border: `1px solid ${isTransparent ? 'rgba(255,255,255,0.6)' : '#1A1A1A'}`,
                        color: isTransparent ? '#ffffff' : '#1A1A1A',
                        transition: 'all 0.4s ease',
                        textDecoration: 'none',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#1A1A1A';
                        e.currentTarget.style.color = '#ffffff';
                        e.currentTarget.style.borderColor = '#1A1A1A';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = isTransparent ? '#ffffff' : '#1A1A1A';
                        e.currentTarget.style.borderColor = isTransparent ? 'rgba(255,255,255,0.6)' : '#1A1A1A';
                    }}
                >
                    Explore
                </Link>
            </div>
        </motion.nav>
    );
};

export default Navbar;
