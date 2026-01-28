import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Terminal, FileText, User } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { ctfWriteups, authoredChallenges } from '../data/ctf';
import './CTF.css';

const CTF = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });
    const [terminalText, setTerminalText] = useState('');
    const [showCursor, setShowCursor] = useState(true);

    const fullText = `$ whoami
ctf_player

$ cat skills.txt
- CTF solving across multiple categories
- Technical writeup authoring
- Challenge creation & design

$ ls challenges/
sql_injection.py
rsa_attack.py
packet_analysis.pcap
memory_dump.raw
xss_exploit.js

$ echo $STATUS
Ready for the next challenge!`;

    useEffect(() => {
        if (!isInView) return;

        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setTerminalText(fullText.substring(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(interval);
            }
        }, 30);

        const cursorInterval = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 500);

        return () => {
            clearInterval(interval);
            clearInterval(cursorInterval);
        };
    }, [isInView]);

    const getDifficultyColor = (difficulty) => {
        switch (difficulty.toLowerCase()) {
            case 'easy':
                return 'difficulty-easy';
            case 'medium':
                return 'difficulty-medium';
            case 'hard':
                return 'difficulty-hard';
            default:
                return '';
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4 },
        },
    };

    return (
        <section id="ctf" className="section ctf-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <h2>CTF Activities</h2>
                    <div className="section-divider"></div>
                    <p className="section-description">
                        Capture The Flag competitions, writeups, and challenge authoring
                    </p>
                </motion.div>

                {/* Terminal Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="terminal-container"
                >
                    <div className="terminal-header">
                        <div className="terminal-buttons">
                            <span className="terminal-btn terminal-btn-red"></span>
                            <span className="terminal-btn terminal-btn-yellow"></span>
                            <span className="terminal-btn terminal-btn-green"></span>
                        </div>
                        <div className="terminal-title">
                            <Terminal size={16} />
                            <span>ahmed@ctf-player:~</span>
                        </div>
                    </div>
                    <div className="terminal-body">
                        <pre className="terminal-text">
                            {terminalText}
                            {showCursor && <span className="terminal-cursor">█</span>}
                        </pre>
                    </div>
                </motion.div>

                <div className="ctf-content">
                    {/* CTF Writeups */}
                    <motion.div
                        ref={ref}
                        variants={containerVariants}
                        initial="hidden"
                        animate={isInView ? 'visible' : 'hidden'}
                        className="ctf-subsection"
                    >
                        <div className="subsection-header">
                            <FileText size={28} />
                            <h3>CTF Writeups</h3>
                        </div>

                        <div className="writeups-grid">
                            {ctfWriteups.map((writeup) => (
                                <motion.div key={writeup.id} variants={itemVariants}>
                                    <GlassCard className="writeup-card" hover={true}>
                                        <div className="writeup-header">
                                            <h4>{writeup.title}</h4>
                                            <span className={`difficulty-badge ${getDifficultyColor(writeup.difficulty)}`}>
                                                {writeup.difficulty}
                                            </span>
                                        </div>
                                        <p>{writeup.description}</p>
                                        <div className="writeup-meta">
                                            <span className="category-tag">{writeup.category}</span>
                                            <span className="writeup-date">{writeup.date}</span>
                                        </div>
                                    </GlassCard>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Authored Challenges */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate={isInView ? 'visible' : 'hidden'}
                        className="ctf-subsection"
                    >
                        <div className="subsection-header">
                            <User size={28} />
                            <h3>Authored Challenges</h3>
                        </div>

                        <div className="challenges-grid">
                            {authoredChallenges.map((challenge) => (
                                <motion.div key={challenge.id} variants={itemVariants}>
                                    <GlassCard className="challenge-card" gradient={true}>
                                        <h4>{challenge.title}</h4>
                                        <p>{challenge.description}</p>
                                        <div className="challenge-meta">
                                            <span className="category-tag">{challenge.category}</span>
                                            <span className={`difficulty-badge ${getDifficultyColor(challenge.difficulty)}`}>
                                                {challenge.difficulty}
                                            </span>
                                            <span className="solves-count">{challenge.solves} solves</span>
                                        </div>
                                    </GlassCard>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CTF;
