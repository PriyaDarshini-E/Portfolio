
import React from 'react';
import { FaLinkedin, FaGithub, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { SOCIAL_LINKS } from '../constants';
import { motion } from "framer-motion";

const SocialSidebar = () => {
    const iconVariants = {
        hidden: { x: 50, opacity: 0 },
        visible: (i) => ({
            x: 0,
            opacity: 1,
            transition: {
                delay: 1.5 + i * 0.1,
                duration: 0.5,
                type: "spring",
                stiffness: 120,
            },
        }),
        hover: {
            scale: 1.1,
            x: -5,
            transition: { type: "spring", stiffness: 300 }
        }
    };

    const floatAnimation = {
        y: [0, -10, 0],
        transition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
        }
    };

    return (
        <div className="fixed right-6 bottom-10 z-50 flex-col items-center gap-4 hidden md:flex">
            {/* Floating Icons Container */}
            <motion.div
                animate={floatAnimation}
                className="flex flex-col gap-4"
            >
                <motion.a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    custom={0}
                    variants={iconVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    className="p-3 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[#0077b5] shadow-lg transition-all duration-300 relative group"
                    title="LinkedIn"
                >
                    <FaLinkedin size={24} />
                </motion.a>

                <motion.a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    custom={1}
                    variants={iconVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    className="p-3 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] shadow-lg transition-all duration-300 relative group"
                    title="GitHub"
                >
                    <FaGithub size={24} />
                </motion.a>

                <motion.a
                    href={SOCIAL_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    custom={2}
                    variants={iconVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    className="p-3 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[#25D366] shadow-lg transition-all duration-300 relative group"
                    title="WhatsApp"
                >
                    <FaWhatsapp size={24} />
                </motion.a>

                <motion.a
                    href={SOCIAL_LINKS.email}
                    custom={3}
                    variants={iconVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    className="p-3 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[#EA4335] shadow-lg transition-all duration-300 relative group"
                    title="Email"
                >
                    <FaEnvelope size={24} />
                </motion.a>
            </motion.div>
        </div>
    );
};

export default SocialSidebar;
