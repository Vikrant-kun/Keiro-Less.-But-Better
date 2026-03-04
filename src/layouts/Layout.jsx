import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * Layout
 * Wraps every page with a shared Navbar and Footer.
 * AnimatePresence + motion.div provides a smooth page-transition
 * fade on route changes.
 */
const Layout = () => {
    const location = useLocation();

    return (
        <>
            <Navbar />

            {/* Page-level transition wrapper */}
            <AnimatePresence mode="wait">
                <motion.main
                    key={location.pathname}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    <Outlet />
                </motion.main>
            </AnimatePresence>

            <Footer />
        </>
    );
};

export default Layout;
