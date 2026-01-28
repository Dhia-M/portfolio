import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Network, Shield, Flag } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import './Skills.css';

const Skills = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    const skillCategories = [
        {
            icon: <Code2 size={40} />,
            title: 'Development',
            color: 'cyan',
            skills: [
                { name: 'React', level: 85 },
                { name: 'Laravel', level: 80 },
                { name: 'JavaScript', level: 90 },
                { name: 'REST APIs', level: 75 },
            ],
        },
        {
            icon: <Network size={40} />,
            title: 'Networking',
            color: 'magenta',
            skills: [
                { name: 'TCP/IP', level: 85 },
                { name: 'Routing & Switching', level: 75 },
                { name: 'Network Troubleshooting', level: 80 },
                { name: 'Linux Networking', level: 70 },
            ],
        },
        {
            icon: <Shield size={40} />,
            title: 'Cybersecurity',
            color: 'purple',
            skills: [
                { name: 'Ethical Hacking Basics', level: 75 },
                { name: 'Web Security', level: 80 },
                { name: 'Vulnerability Analysis', level: 70 },
                { name: 'Security Labs', level: 75 },
            ],
        },
        {
            icon: <Flag size={40} />,
            title: 'CTF',
            color: 'blue',
            skills: [
                { name: 'CTF Solving', level: 80 },
                { name: 'Writeups', level: 85 },
                { name: 'Challenge Authoring', level: 75 },
                { name: 'Reverse Engineering', level: 65 },
            ],
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <h2>Technical Skills</h2>
                    <div className="section-divider"></div>
                    <p className="section-description">
                        A comprehensive overview of my technical expertise
                    </p>
                </motion.div>

                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="skills-grid"
                >
                    {skillCategories.map((category, categoryIndex) => (
                        <motion.div key={categoryIndex} variants={itemVariants}>
                            <GlassCard className="skill-category" gradient={true}>
                                <div className={`category-icon icon-${category.color}`}>
                                    {category.icon}
                                </div>
                                <h3>{category.title}</h3>

                                <div className="skills-list">
                                    {category.skills.map((skill, skillIndex) => (
                                        <div key={skillIndex} className="skill-item">
                                            <div className="skill-header">
                                                <span className="skill-name">{skill.name}</span>
                                                <span className="skill-percentage">{skill.level}%</span>
                                            </div>
                                            <div className="skill-bar">
                                                <motion.div
                                                    className={`skill-progress progress-${category.color}`}
                                                    initial={{ width: 0 }}
                                                    animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                                                    transition={{ duration: 1, delay: categoryIndex * 0.15 + skillIndex * 0.1 }}
                                                ></motion.div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
