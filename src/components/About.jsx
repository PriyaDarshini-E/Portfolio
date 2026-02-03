
import React from 'react';
import aboutImg from "../assets/about.jpg";
import { ABOUT_TEXT } from '../constants';
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="border-b border-[var(--border-color)] pb-4">
      <h1 className="my-5 text-center text-3xl text-[var(--text-primary)]">
        About
        <span className="text-[var(--text-secondary)]"> Me</span>
      </h1>
      <div className="flex flex-wrap items-center">
        <div className="w-full lg:w-1/3 lg:p-4">
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center translate-x-12"
          >
            <motion.img
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="rounded-2xl shadow-lg w-48 h-auto object-cover cursor-pointer"
              src={aboutImg}
              alt="about"
            />
          </motion.div>
        </div>
        <div className="w-full lg:w-2/3">
          <div className="flex flex-col justify-center lg:justify-start">
            <motion.p
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.5 }}
              className="my-2 max-w-xl py-4 text-[var(--text-secondary)] text-base leading-relaxed"
            >
              {ABOUT_TEXT}
            </motion.p>
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 p-4 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] max-w-xl"
            >
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">Why Hire Me?</h3>
              <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-2">
                <li>🚀 <span className="font-medium text-[var(--accent-primary)]">Fast Learner:</span> Quickly adapting to new tech stacks like Next.js and Tailwind v4.</li>
                <li>💡 <span className="font-medium text-[var(--accent-primary)]">Problem Solver:</span> Passionate about debugging and optimizing code performance.</li>
                <li>🤝 <span className="font-medium text-[var(--accent-primary)]">Team Player:</span> Collaborative mindset eager to contribute to team success.</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
