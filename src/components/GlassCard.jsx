import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({
    children,
    className = '',
    hover = true,
    gradient = false,
    ...props
}) => {
    const baseStyles = {
        background: gradient
            ? 'linear-gradient(135deg, rgba(0, 255, 255, 0.1), rgba(255, 0, 255, 0.1))'
            : 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        borderRadius: 'var(--radius-md)',
        padding: 'var(--spacing-md)',
    };

    const hoverVariants = hover ? {
        rest: {
            scale: 1,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        },
        hover: {
            scale: 1.02,
            boxShadow: '0 12px 40px rgba(0, 255, 255, 0.2)',
        },
    } : {};

    return (
        <motion.div
            style={baseStyles}
            className={`glass-card ${className}`}
            variants={hoverVariants}
            initial="rest"
            whileHover="hover"
            transition={{ duration: 0.3 }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;
