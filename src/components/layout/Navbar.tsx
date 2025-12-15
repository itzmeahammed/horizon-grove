import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { HiArrowUpRight } from 'react-icons/hi2';
import { FiHeart, FiMenu } from 'react-icons/fi';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT', href: '/about' },
    { name: 'FEATURES', href: '/features' },
    { name: 'APARTMENTS', href: '/apartments' },
];

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Check if we are on the About page to potentially adjust initial styling
    const isAboutPage = location.pathname === '/about';

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 100 && !scrolled) {
            setScrolled(true);
        } else if (latest <= 100 && scrolled) {
            setScrolled(false);
        }
    });

    return (
        <motion.header
            className="fixed top-0 left-0 w-full z-50 flex justify-center py-6"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <motion.nav
                layout
                initial={false}
                animate={
                    scrolled
                        ? {
                            width: "auto",
                            borderRadius: "50px",
                            backgroundColor: "rgba(20, 20, 20, 0.8)",
                            backdropFilter: "blur(12px)",
                            padding: "0.75rem 1.5rem",
                            marginTop: "1rem"
                        }
                        : {
                            width: "100%",
                            borderRadius: "0px",
                            backgroundColor: "rgba(0, 0, 0, 0)",
                            backdropFilter: "blur(0px)",
                            padding: "0rem 2.5rem",
                            marginTop: "0rem"
                        }
                }
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`flex items-center justify-between overflow-hidden max-w-[95%] mx-auto ${scrolled ? 'text-white' : isAboutPage ? 'text-black' : 'text-white'}`}
            >
                {/* Left Side: Brand / Info */}
                <motion.div layout className="flex items-center gap-8 text-xs tracking-widest min-w-max">
                    <Link to="/" className="font-bold">HORIZON GROVE</Link>
                    {!scrolled && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.7 }}
                            exit={{ opacity: 0 }}
                            className="hidden md:flex gap-8"
                        >
                            <span>SAN CASSIANO</span>
                            <span>/ 2025</span>
                        </motion.div>
                    )}
                </motion.div>

                {/* Center/Right Side: Links */}
                <div className="flex items-center gap-8 ml-8">

                    {/* Full Links - Visible only when NOT scrolled */}
                    <AnimatePresence>
                        {!scrolled && (
                            <motion.div
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: "auto" }}
                                exit={{ opacity: 0, width: 0 }}
                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                className="hidden md:flex gap-8 overflow-hidden"
                            >
                                {navLinks.map((link) => (
                                    link.href.startsWith('/') && !link.href.startsWith('/#') ?
                                        <Link
                                            key={link.name}
                                            to={link.href}
                                            className="text-xs font-semibold tracking-wider hover:text-accent transition-colors whitespace-nowrap"
                                        >
                                            {link.name}
                                        </Link> :
                                        <a
                                            key={link.name}
                                            href={link.href}
                                            className="text-xs font-semibold tracking-wider hover:text-accent transition-colors whitespace-nowrap"
                                        >
                                            {link.name}
                                        </a>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Scrolled Menu Icon substitute or compact links */}
                    <AnimatePresence>
                        {scrolled && (
                            <motion.button
                                initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                                transition={{ duration: 0.4 }}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                            >
                                <FiMenu className="text-xl" />
                            </motion.button>
                        )}
                    </AnimatePresence>


                    {/* Action Button - Innovative "Liquid" or "Slide" Effect */}
                    {/* Action Button - Innovative "Liquid" or "Slide" Effect */}
                    <Link
                        to="/contact"
                        className={`group relative overflow-hidden flex items-center gap-2 text-xs font-semibold rounded-full transition-all duration-300 whitespace-nowrap min-w-max ${scrolled
                            ? 'bg-white text-black px-6 py-3 hover:scale-105 shadow-lg'
                            : 'border border-white/30 backdrop-blur-sm px-6 py-3 bg-white/5 hover:bg-white/10 hover:border-white'
                            }`}
                    >
                        {/* Text Wrapper for sliding effect - Increased height to prevent clipping */}
                        <div className="relative flex items-center justify-center gap-2 h-5 overflow-hidden w-full">

                            {/* Original Text - Slides UP on hover */}
                            <div className="absolute inset-0 flex items-center justify-center gap-2 transition-transform duration-500 ease-in-out group-hover:-translate-y-full">
                                {scrolled ? "Consultation" : "Get A Consultation"} <HiArrowUpRight />
                            </div>

                            {/* New Text - Slides UP from bottom on hover */}
                            <div className="absolute inset-0 flex items-center justify-center gap-2 transition-transform duration-500 ease-in-out translate-y-full group-hover:translate-y-0 text-accent">
                                Let's Talk <HiArrowUpRight className="rotate-45" />
                            </div>

                            {/* Invisible spacer to maintain width */}
                            <div className="opacity-0 flex items-center justify-center gap-2 pointer-events-none select-none">
                                {scrolled ? "Consultation" : "Get A Consultation"} <HiArrowUpRight />
                            </div>

                        </div>
                    </Link>

                    {/* Heart Icon - Hidden on scroll to save space */}
                    {!scrolled && (
                        <button className="text-xl hover:text-accent transition-colors">
                            <FiHeart />
                        </button>
                    )}

                </div>

            </motion.nav>
        </motion.header>
    );
}
