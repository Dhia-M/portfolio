import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { User, Code, Shield, Target } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import './About.css';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    const passions = [
        {
            icon: <Code size={32} />,
            title: 'Full-Stack Development',
            description: 'Building modern web applications with React and Laravel',
        },
        {
            icon: <Shield size={32} />,
            title: 'Cybersecurity',
            description: 'Passionate about ethical hacking and security research',
        },
        {
            icon: <Target size={32} />,
            title: 'CTF Competitions',
            description: 'Active CTF player, writeup author, and challenge creator',
        },
        {
            icon: <User size={32} />,
            title: 'IT Networking',
            description: 'Studying network protocols, configuration, and troubleshooting',
        },
    ];

    return (
        <section id="about" className="section about-section">
            <div className="container">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                >
                    <motion.div variants={itemVariants} className="section-header">
                        <h2>About Me</h2>
                        <div className="section-divider"></div>
                    </motion.div>

                    <div className="about-content">
                        <motion.div variants={itemVariants} className="about-text">
                            <p className="about-intro">
                                I'm a <span className="highlight">2nd-year IT Networking student</span> with
                                a deep passion for technology, security, and continuous learning. Based in
                                Tunisia, I'm constantly exploring the intersection of networking, web development,
                                and cybersecurity.
                            </p>

                            <p>
                                My journey in tech started with curiosity about how systems communicate and
                                evolved into a comprehensive skillset spanning <span className="highlight">full-stack
                                    development</span>, <span className="highlight">network engineering</span>, and
                                <span className="highlight"> offensive security</span>. I enjoy solving complex
                                problems, whether it's debugging code, configuring networks, or tackling CTF challenges.
                            </p>

                            <p>
                                When I'm not studying or coding, you'll find me participating in Capture The Flag
                                competitions, writing technical writeups, or creating my own challenges to share
                                with the security community. I believe in learning by doing and sharing knowledge
                                with others.
                            </p>

                            <div className="about-stats">
                                <div className="stat">
                                    <span className="stat-number gradient-text">2+</span>
                                    <span className="stat-label">Years of Study</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-number gradient-text">10+</span>
                                    <span className="stat-label">Projects Built</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-number gradient-text">50+</span>
                                    <span className="stat-label">CTF Challenges Solved</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            variants={itemVariants}
                            className="about-passions"
                        >
                            {passions.map((passion, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                >
                                    <GlassCard className="passion-card" hover={true}>
                                        <div className="passion-icon">{passion.icon}</div>
                                        <h3>{passion.title}</h3>
                                        <p>{passion.description}</p>
                                    </GlassCard>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
