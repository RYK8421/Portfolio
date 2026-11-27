import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';

const STORAGE_KEY = 'theme';
const FADE_MS = 400; // keep in sync with .theme-transition in App.css

/*
 * Theme switch animation:
 *   'dip'  – page fades out with a slight blur, theme switches, page fades back in
 *   'fade' – colours smoothly cross-fade to the new theme
 */
const ANIMATION = 'fade';
const DIP_MS = 180; // duration of each half of the dip

const getInitialTheme = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {
        /* storage unavailable */
    }
    return 'dark';
};

const ThemeToggle = () => {
    const [theme, setTheme] = useState(getInitialTheme);
    const timer = useRef(null);
    const busy = useRef(false);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {
            /* storage unavailable */
        }
    }, [theme]);

    useEffect(() => () => clearTimeout(timer.current), []);

    const isDark = theme === 'dark';

    const runDip = async () => {
        const page = document.querySelector('.App');
        if (!page || !page.animate) {
            setTheme(isDark ? 'light' : 'dark');
            return;
        }
        // Opacity on the whole page; blur + shrink only on the sections,
        // so the fixed header isn't affected by transform/filter.
        const sections = Array.from(page.querySelectorAll('section, footer'));
        const pageHidden = { opacity: 0 };
        const pageShown = { opacity: 1 };
        const secHidden = { filter: 'blur(6px)', transform: 'scale(0.98)' };
        const secShown = { filter: 'blur(0px)', transform: 'scale(1)' };

        const play = (from, to, easing, duration) => {
            const opts = { duration, easing, fill: 'forwards' };
            return [
                page.animate([from === 'shown' ? pageShown : pageHidden, to === 'shown' ? pageShown : pageHidden], opts),
                ...sections.map((s) =>
                    s.animate([from === 'shown' ? secShown : secHidden, to === 'shown' ? secShown : secHidden], opts)
                ),
            ];
        };

        const fadeOut = play('shown', 'hidden', 'ease-in', DIP_MS);
        await Promise.all(fadeOut.map((a) => a.finished));
        setTheme(isDark ? 'light' : 'dark');
        const fadeIn = play('hidden', 'shown', 'ease-out', DIP_MS + 60);
        await Promise.all(fadeIn.map((a) => a.finished));
        // Drop all animations so opacity/transform/filter don't stick on the page
        [...fadeOut, ...fadeIn].forEach((a) => a.cancel());
    };

    const handleToggle = async () => {
        if (ANIMATION === 'dip') {
            if (busy.current) return;
            busy.current = true;
            try {
                await runDip();
            } finally {
                busy.current = false;
            }
            return;
        }

        const root = document.documentElement;
        // Turn on smooth colour transitions just for the switch
        root.classList.add('theme-transition');
        setTheme(isDark ? 'light' : 'dark');
        clearTimeout(timer.current);
        timer.current = setTimeout(
            () => root.classList.remove('theme-transition'),
            FADE_MS + 50
        );
    };

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={handleToggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={theme}
                    className="theme-toggle-icon"
                    initial={{ rotate: -90, scale: 0, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 90, scale: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                    {isDark ? <FiSun /> : <FiMoon />}
                </motion.span>
            </AnimatePresence>
        </button>
    );
};

export default ThemeToggle;
