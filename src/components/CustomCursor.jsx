import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * CustomCursor
 * A smooth, circular cursor that follows the mouse with spring physics.
 * Scales up on interactive element hover for a tactile feel.
 */
const CustomCursor = () => {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);
    const dotX = useMotionValue(-100);
    const dotY = useMotionValue(-100);

    // Outer ring follows with a spring — slow and fluid
    const springConfig = { damping: 28, stiffness: 180, mass: 0.8 };
    const ringX = useSpring(cursorX, springConfig);
    const ringY = useSpring(cursorY, springConfig);

    // Inner dot is nearly instant
    const dotSpring = { damping: 50, stiffness: 500 };
    const smoothDotX = useSpring(dotX, dotSpring);
    const smoothDotY = useSpring(dotY, dotSpring);

    const isHovering = useRef(false);
    const ringRef = useRef(null);
    const dotRef = useRef(null);

    useEffect(() => {
        const moveCursor = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            dotX.set(e.clientX);
            dotY.set(e.clientY);
        };

        const handleHoverIn = () => {
            if (ringRef.current) ringRef.current.style.transform += ' scale(2.2)';
            isHovering.current = true;
        };
        const handleHoverOut = () => {
            isHovering.current = false;
        };

        window.addEventListener('mousemove', moveCursor);

        // Observe all interactive elements for hover scaling
        const interactives = document.querySelectorAll('a, button, [data-cursor="hover"]');
        interactives.forEach((el) => {
            el.addEventListener('mouseenter', handleHoverIn);
            el.addEventListener('mouseleave', handleHoverOut);
        });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            interactives.forEach((el) => {
                el.removeEventListener('mouseenter', handleHoverIn);
                el.removeEventListener('mouseleave', handleHoverOut);
            });
        };
    }, [cursorX, cursorY, dotX, dotY]);

    return (
        <>
            {/* Outer slow-following ring */}
            <motion.div
                ref={ringRef}
                className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
                style={{
                    x: ringX,
                    y: ringY,
                    translateX: '-50%',
                    translateY: '-50%',
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '1px solid #1A1A1A',
                    transition: 'width 0.3s ease, height 0.3s ease, background-color 0.3s ease',
                }}
            />
            {/* Inner fast dot */}
            <motion.div
                ref={dotRef}
                className="fixed top-0 left-0 pointer-events-none z-[9999]"
                style={{
                    x: smoothDotX,
                    y: smoothDotY,
                    translateX: '-50%',
                    translateY: '-50%',
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    backgroundColor: '#8A9E85',
                }}
            />
        </>
    );
};

export default CustomCursor;
