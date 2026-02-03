
import React from 'react';
import { RiReactjsLine } from "react-icons/ri";
import { FaNodeJs, FaHtml5, FaCss3Alt, FaJava, FaBootstrap } from "react-icons/fa";
import { SiMongodb, SiExpress, SiTailwindcss, SiMysql } from "react-icons/si";
import { motion } from "framer-motion";

const iconVariants = (duration) => ({
    initial: { y: -10 },
    animate: {
        y: [10, -10],
        transition: {
            duration: duration,
            ease: "linear",
            repeat: Infinity,
            repeatType: "reverse",
        },
    },
});

const Technologies = () => {
    return (
        <div className="border-b border-[var(--border-color)] pb-10">
            <motion.h1
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: -100 }}
                transition={{ duration: 1.5 }}
                className="my-10 text-center text-3xl text-[var(--text-primary)]"
            >
                Technologies
            </motion.h1>
            <motion.div
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -100 }}
                transition={{ duration: 1.5 }}
                className="flex flex-wrap items-center justify-center gap-4"
            >
                <motion.div variants={iconVariants(2.5)} initial="initial" animate="animate" className="rounded-2xl border-4 border-[var(--border-color)] p-2 bg-[var(--card-bg)]">
                    <FaHtml5 className="text-5xl text-orange-600" title="HTML5" />
                </motion.div>
                <motion.div variants={iconVariants(3)} initial="initial" animate="animate" className="rounded-2xl border-4 border-[var(--border-color)] p-2 bg-[var(--card-bg)]">
                    <FaCss3Alt className="text-5xl text-blue-600" title="CSS3" />
                </motion.div>
                <motion.div variants={iconVariants(2)} initial="initial" animate="animate" className="rounded-2xl border-4 border-[var(--border-color)] p-2 bg-[var(--card-bg)]">
                    <SiTailwindcss className="text-5xl text-cyan-400" title="Tailwind CSS" />
                </motion.div>
                <motion.div variants={iconVariants(4)} initial="initial" animate="animate" className="rounded-2xl border-4 border-[var(--border-color)] p-2 bg-[var(--card-bg)]">
                    <RiReactjsLine className="text-5xl text-cyan-400" title="React" />
                </motion.div>
                <motion.div variants={iconVariants(3.5)} initial="initial" animate="animate" className="rounded-2xl border-4 border-[var(--border-color)] p-2 bg-[var(--card-bg)]">
                    <FaNodeJs className="text-5xl text-green-500" title="Node.js" />
                </motion.div>
                <motion.div variants={iconVariants(4.5)} initial="initial" animate="animate" className="rounded-2xl border-4 border-[var(--border-color)] p-2 bg-[var(--card-bg)]">
                    <SiExpress className="text-5xl text-[var(--text-secondary)]" title="Express.js" />
                </motion.div>
                <motion.div variants={iconVariants(5)} initial="initial" animate="animate" className="rounded-2xl border-4 border-[var(--border-color)] p-2 bg-[var(--card-bg)]">
                    <SiMongodb className="text-5xl text-green-500" title="MongoDB" />
                </motion.div>
                <motion.div variants={iconVariants(2.5)} initial="initial" animate="animate" className="rounded-2xl border-4 border-[var(--border-color)] p-2 bg-[var(--card-bg)]">
                    <SiMysql className="text-5xl text-blue-500" title="SQL" />
                </motion.div>
                <motion.div variants={iconVariants(3)} initial="initial" animate="animate" className="rounded-2xl border-4 border-[var(--border-color)] p-2 bg-[var(--card-bg)]">
                    <FaJava className="text-5xl text-red-500" title="Java" />
                </motion.div>
                <motion.div variants={iconVariants(4)} initial="initial" animate="animate" className="rounded-2xl border-4 border-[var(--border-color)] p-2 bg-[var(--card-bg)]">
                    <FaBootstrap className="text-5xl text-purple-600" title="Bootstrap" />
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Technologies;
