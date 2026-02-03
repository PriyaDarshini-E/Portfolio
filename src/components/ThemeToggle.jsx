
import React, { useEffect, useState } from 'react';
import { FaMoon, FaSun, FaPalette } from 'react-icons/fa';

const ThemeToggle = () => {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const cycleTheme = () => {
        setTheme((prev) => {
            if (prev === 'dark') return 'light';
            if (prev === 'light') return 'colorful';
            return 'dark';
        });
    };

    return (
        <button
            onClick={cycleTheme}
            className="rounded-full p-2 border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--accent-primary)] hover:bg-[var(--bg-primary)] transition-colors"
            aria-label="Toggle Theme"
            title={`Current Theme: ${theme.charAt(0).toUpperCase() + theme.slice(1)}`}
        >
            {theme === 'dark' && <FaMoon size={20} />}
            {theme === 'light' && <FaSun size={20} />}
            {theme === 'colorful' && <FaPalette size={20} />}
        </button>
    );
};

export default ThemeToggle;
