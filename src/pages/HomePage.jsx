import React from 'react';
import Hero from '../components/Hero';
import HorizontalScroll from '../components/HorizontalScroll';
import ParallaxSection from '../components/ParallaxSection';
import Collections from '../components/Collections';

/**
 * HomePage
 * The landing page — assembles all top-level homepage sections.
 * Note: Navbar + Footer are provided by Layout.jsx
 */
const HomePage = () => {
    return (
        <>
            <Hero />
            <HorizontalScroll />
            <ParallaxSection />
            <Collections />
        </>
    );
};

export default HomePage;
