import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { certificates } from '../data/certificates';
import './Certificates.css';

const Certificates = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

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
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.4 },
        },
    };

    return (
        <section id="certificates" className="section certificates-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <h2>Certificates & Achievements</h2>
                    <div className="section-divider"></div>
                    <p className="section-description">
                        Continuous learning and professional development
                    </p>
                </motion.div>

                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="certificates-grid"
                >
                    {certificates.map((cert) => (
                        <motion.div key={cert.id} variants={itemVariants}>
                            <GlassCard className="certificate-card" hover={true}>
                                <div className="certificate-icon">
                                    <Award size={40} />
                                </div>
                                <div className="certificate-content">
                                    <h3>{cert.name}</h3>
                                    <p className="issuer">{cert.issuer}</p>
                                    <p className="date">{cert.date}</p>
                                    {cert.link !== '#' && (
                                        <a
                                            href={cert.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="cert-link"
                                        >
                                            <ExternalLink size={16} />
                                            <span>View Certificate</span>
                                        </a>
                                    )}
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Certificates;
