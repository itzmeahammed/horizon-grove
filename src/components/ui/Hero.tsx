import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Navbar from '../layout/Navbar';
import { HiArrowLongRight } from 'react-icons/hi2';
import HeroBg from '../../assets/hero-bg.png';

export default function Hero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div ref={containerRef} className="relative h-screen w-full overflow-hidden bg-background">
            <Navbar />

            {/* Background Image with Parallax - Using Generated Image path */}
            <motion.div
                style={{ y }}
                className="absolute inset-0 z-0 select-none"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90 z-10" />
                <img
                    src={HeroBg}
                    alt="Luxury Residence"
                    className="w-full h-full object-cover"
                />
            </motion.div>

            {/* Main Content Layer */}
            <div className="relative z-20 h-full w-full flex flex-col pt-32 px-4 md:px-10">

                {/* HUGE Typography - Exact Match */}
                {/* HORIZON on top, GROVE below. "O" is a perfect circle in "Syne" font usually, but we can style if needed. */}
                <div className="w-full flex flex-col items-center justify-start mt-4 leading-[0.8]">
                    <motion.h1
                        initial={{ y: 150, rotate: 2, opacity: 0 }}
                        animate={{ y: 0, rotate: 0, opacity: 1 }}
                        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[17vw] font-display font-medium tracking-[-0.04em] text-white w-full text-center flex items-center justify-center gap-[0.05em]"
                    >
                        H<span className="inline-block w-[0.7em] h-[0.4em] border-[0.08em] border-white rounded-t-full border-b-0 translate-y-[0.1em]" />RIZON
                    </motion.h1>
                    <motion.h1
                        initial={{ y: 150, rotate: -2, opacity: 0 }}
                        animate={{ y: 0, rotate: 0, opacity: 1 }}
                        transition={{ duration: 1.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[17vw] font-display font-medium tracking-[-0.04em] text-white w-full text-center -mt-[2vw]"
                    >
                        GROVE
                    </motion.h1>
                </div>

                {/* Floating Elements Exact Match */}

                {/* Middle Right Text */}
                <div className="absolute top-1/2 right-[15%] -translate-y-1/2 hidden md:flex flex-col gap-8 text-right z-30 pointer-events-none">
                    <motion.p
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="text-[10px] font-sans font-semibold tracking-widest text-white/80 uppercase max-w-[80px] leading-relaxed"
                    >
                        Space That Inspires
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.1, duration: 1 }}
                        className="text-[10px] font-sans font-semibold tracking-widest text-white/80 uppercase max-w-[120px] leading-relaxed"
                    >
                        A home designed for those who seek more
                    </motion.p>
                </div>

                {/* Bottom Area */}
                <div className="absolute bottom-10 left-0 w-full px-4 md:px-10 flex flex-col md:flex-row justify-between items-end">

                    {/* Bottom Left: Welcome Text */}
                    <div className="max-w-md text-left mb-10 md:mb-0">
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2, duration: 1 }}
                            className="text-5xl md:text-7xl font-display font-normal text-white leading-[0.9] mb-6"
                        >
                            welcome to <br />
                            horizon grove
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.8 }}
                            transition={{ delay: 1.4, duration: 1 }}
                            className="text-sm font-sans text-gray-300 max-w-xs mb-8 leading-relaxed ml-1"
                        >
                            A unique space where modern design meets unparalleled convenience, offering a lifestyle beyond expectations.
                        </motion.p>

                        <motion.button
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 1.6, duration: 0.5 }}
                            className="bg-white text-black px-8 py-3 rounded-full flex items-center gap-3 text-sm font-bold hover:bg-gray-200 transition-colors"
                        >
                            View Apartments <HiArrowLongRight />
                        </motion.button>

                        <div className="mt-12 text-[10px] uppercase tracking-widest text-gray-400 font-semibold space-y-2">
                            <p>From $6570/m2</p>
                            <p>San Cassiano, Northern Italy</p>
                        </div>
                    </div>

                    {/* Scroll Indicator Center */}
                    <motion.div
                        style={{ opacity }}
                        className="absolute left-1/2 bottom-10 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
                    >
                        <div className="w-[1px] h-10 bg-white/20">
                            <div className="w-full h-1/2 bg-white animate-scrolldown" />
                        </div>
                        {/* Chevron icon can go here if needed, sticking to minimal line for now as per design trend */}
                    </motion.div>

                    {/* Bottom Right: Progress */}
                    <div className="w-full max-w-xs hidden md:block">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-[10px] uppercase tracking-widest text-white/60 font-semibold">Construction Progress</span>
                            <div className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center">
                                {/* Interactive icon */}
                                <div className="w-2 h-2 bg-white rounded-full" />
                            </div>
                        </div>

                        <div className="w-full h-[1px] bg-white/20 relative mb-2">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "65%" }}
                                transition={{ delay: 2, duration: 1.5, ease: "circOut" }}
                                className="absolute left-0 top-0 h-full bg-white"
                            />
                        </div>
                        <div className="flex justify-between text-[10px] uppercase font-bold text-white tracking-widest">
                            <span>Completed</span>
                            <span>65%</span>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}
