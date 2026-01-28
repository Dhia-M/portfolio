import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Download, Mail, Eye } from 'lucide-react';
import ParticleBackground from '../components/ParticleBackground';
import AnimatedText from '../components/AnimatedText';
import './Hero.css';

const Hero = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="hero-section">
            <ParticleBackground />

            <div className="hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-text"
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="hero-greeting"
                    >
                        <span className="gradient-text">Hello, I'm</span>
                    </motion.div>

                    <h1 className="hero-name">
                        <AnimatedText
                            text="Ahmed Dhia Mankai"
                            type="glitch"
                        />
                    </h1>

                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                    >
                        <AnimatedText
                            text="IT Networking Student | Full-Stack Developer | CTF Player"
                            type="reveal"
                            delay={1.2}
                        />
                    </motion.p>

                    <motion.div
                        className="hero-cta"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2, duration: 0.5 }}
                    >
                        <button
                            className="btn btn-primary"
                            onClick={() => scrollToSection('timeline')}
                        >
                            <Eye size={20} />
                            View My Journey
                        </button>
                        <button
                            className="btn btn-outline"
                            onClick={() => window.open('/cv.pdf', '_blank')}
                        >
                            <Download size={20} />
                            Download CV
                        </button>
                        <button
                            className="btn btn-ghost"
                            onClick={() => scrollToSection('contact')}
                        >
                            <Mail size={20} />
                            Contact Me
                        </button>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="scroll-indicator"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, y: [0, 10, 0] }}
                    transition={{
                        opacity: { delay: 2.5, duration: 0.5 },
                        y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
                    }}
                    onClick={() => scrollToSection('about')}
                >
                    <ChevronDown size={32} className="scroll-icon" />
                    <span>Scroll to explore</span>
                </motion.div>
            </div>

            {/* Decorative elements */}
            <div className="hero-decoration">
                <div className="glow-orb glow-orb-1"></div>
                <div className="glow-orb glow-orb-2"></div>
                <div className="glow-orb glow-orb-3"></div>
            </div>
        </section>
    );
};

export default Hero;
