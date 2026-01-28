import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import './Contact.css';

const Contact = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const [status, setStatus] = useState(null); // 'success', 'error', or null

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Simulate form submission
        setStatus('loading');

        setTimeout(() => {
            // Simulate success (replace with actual email integration)
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });

            setTimeout(() => {
                setStatus(null);
            }, 5000);
        }, 1500);
    };

    const socialLinks = [
        {
            icon: <Github size={24} />,
            label: 'GitHub',
            url: 'https://github.com',
            color: 'cyan',
        },
        {
            icon: <Linkedin size={24} />,
            label: 'LinkedIn',
            url: 'https://linkedin.com',
            color: 'blue',
        },
        {
            icon: <Mail size={24} />,
            label: 'Email',
            url: 'mailto:ahmed@example.com',
            color: 'magenta',
        },
    ];

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <h2>Get In Touch</h2>
                    <div className="section-divider"></div>
                    <p className="section-description">
                        Let's connect and collaborate on exciting projects
                    </p>
                </motion.div>

                <div className="contact-content" ref={ref}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="contact-info"
                    >
                        <GlassCard className="info-card" gradient={true}>
                            <h3>Let's Connect</h3>
                            <p>
                                I'm always open to discussing new opportunities, interesting projects,
                                or just having a chat about technology and cybersecurity.
                            </p>

                            <div className="social-links">
                                {socialLinks.map((link, index) => (
                                    <motion.a
                                        key={index}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`social-link social-link-${link.color}`}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        {link.icon}
                                        <span>{link.label}</span>
                                    </motion.a>
                                ))}
                            </div>

                            <div className="contact-details">
                                <p><strong>Email:</strong> ahmed@example.com</p>
                                <p><strong>Location:</strong> Tunisia</p>
                                <p><strong>Status:</strong> <span className="status-available">Available for opportunities</span></p>
                            </div>
                        </GlassCard>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="contact-form-container"
                    >
                        <GlassCard className="form-card">
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label htmlFor="name">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your Name"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="your.email@example.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        placeholder="Your message..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary submit-btn"
                                    disabled={status === 'loading'}
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                            >
                                                <Send size={20} />
                                            </motion.div>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={20} />
                                            Send Message
                                        </>
                                    )}
                                </button>

                                {status === 'success' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="form-message form-success"
                                    >
                                        <CheckCircle size={20} />
                                        <span>Message sent successfully!</span>
                                    </motion.div>
                                )}

                                {status === 'error' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="form-message form-error"
                                    >
                                        <AlertCircle size={20} />
                                        <span>Something went wrong. Please try again.</span>
                                    </motion.div>
                                )}
                            </form>
                        </GlassCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
