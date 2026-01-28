import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AnimatedText = ({
    text,
    type = 'typing', // 'typing', 'glitch', 'fade', 'reveal'
    className = '',
    delay = 0,
    speed = 50,
}) => {
    const [displayedText, setDisplayedText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (type === 'typing') {
            if (currentIndex < text.length) {
                const timeout = setTimeout(() => {
                    setDisplayedText((prev) => prev + text[currentIndex]);
                    setCurrentIndex((prev) => prev + 1);
                }, speed);
                return () => clearTimeout(timeout);
            }
        } else {
            setDisplayedText(text);
        }
    }, [currentIndex, text, type, speed]);

    // Typing effect
    if (type === 'typing') {
        return (
            <span className={`text-mono ${className}`}>
                {displayedText}
                <span className="cursor" style={{
                    borderRight: '2px solid var(--color-neon-cyan)',
                    animation: 'blink 1s step-end infinite',
                    marginLeft: '2px',
                }}>
                </span>
            </span>
        );
    }

    // Glitch effect
    if (type === 'glitch') {
        return (
            <motion.span
                className={className}
                animate={{
                    textShadow: [
                        '0 0 0 transparent',
                        '2px 2px 0 #00ffff, -2px -2px 0 #ff00ff',
                        '0 0 0 transparent',
                    ],
                }}
                transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 3,
                }}
            >
                {text}
            </motion.span>
        );
    }

    // Fade in effect
    if (type === 'fade') {
        return (
            <motion.span
                className={className}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay }}
            >
                {text}
            </motion.span>
        );
    }

    // Word reveal effect
    if (type === 'reveal') {
        const words = text.split(' ');
        return (
            <span className={className}>
                {words.map((word, index) => (
                    <motion.span
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: delay + index * 0.1 }}
                        style={{ display: 'inline-block', marginRight: '0.3em' }}
                    >
                        {word}
                    </motion.span>
                ))}
            </span>
        );
    }

    return <span className={className}>{text}</span>;
};

export default AnimatedText;
