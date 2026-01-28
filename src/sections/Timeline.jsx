import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Baby, GraduationCap, Network, Code, Flag, Briefcase } from 'lucide-react';
import './Timeline.css';

const Timeline = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    const timelineEvents = [
        {
            year: '2024',
            icon: <Baby size={28} />,
            title: 'High School Diploma in computer science (tunisian baccalaureat) ',
            description: 'The journey begins...',
            side: 'left',
        },
        {
            year: '2024',
            icon: <GraduationCap size={28} />,
            title: 'Started IT Networking Studies in iset nabeul',
            description: 'Enrolled in IT Networking program, discovering my passion for technology and systems',
            side: 'right',
        },
        {
            year: '2023',
            icon: <Network size={28} />,
            title: 'First Networking Labs & Security Fundamentals',
            description: 'Hands-on experience with network configuration, protocols, and introduction to cybersecurity concepts',
            side: 'left',
        },
        {
            year: '2024',
            icon: <Code size={28} />,
            title: 'React & Laravel Projects',
            description: 'Built full-stack web applications, combining frontend React skills with Laravel backend development',
            side: 'right',
        },
        {
            year: '2024',
            icon: <Flag size={28} />,
            title: 'Participated in CTFs',
            description: 'Active CTF player, writing detailed writeups and creating challenges for the community',
            side: 'left',
        },
        {
            year: '2025',
            icon: <Briefcase size={28} />,
            title: 'Internship & Advanced Projects',
            description: 'Seeking opportunities to apply my skills in real-world environments and continue growing',
            side: 'right',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6 },
        },
    };

    const itemVariantsRight = {
        hidden: { opacity: 0, x: 50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <section id="timeline" className="section timeline-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <h2>My Journey</h2>
                    <div className="section-divider"></div>
                    <p className="section-description">
                        A timeline of my academic and technical evolution
                    </p>
                </motion.div>

                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="timeline"
                >
                    <div className="timeline-line"></div>

                    {timelineEvents.map((event, index) => (
                        <motion.div
                            key={index}
                            variants={event.side === 'left' ? itemVariants : itemVariantsRight}
                            className={`timeline-item timeline-item-${event.side}`}
                        >
                            <div className="timeline-content">
                                <div className="timeline-icon">{event.icon}</div>
                                <div className="timeline-card">
                                    <span className="timeline-year">{event.year}</span>
                                    <h3>{event.title}</h3>
                                    <p>{event.description}</p>
                                </div>
                            </div>
                            <div className="timeline-dot"></div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Timeline;
