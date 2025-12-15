import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import StatsBg from '../../assets/stats-bg.png';

export default function StatsSection() {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-10%" });

    // Progress Bar Animation
    const [progress1, setProgress1] = useState(0);
    const [progress2, setProgress2] = useState(0);

    // Parallax for Background
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });
    const yBg = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

    useEffect(() => {
        if (isInView) {
            const timer = setTimeout(() => {
                setProgress1(90);
                setProgress2(70);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [isInView]);

    return (
        <section className="bg-[#0a0a0a] text-white pt-20 pb-0 overflow-hidden">

            {/* --- STATS GRID --- */}
            <div ref={containerRef} className="container mx-auto px-4 md:px-10 mb-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

                    {/* Card 1: Phase & Progress */}
                    <div className="md:col-span-1 border border-white/10 rounded-xl p-8 flex flex-col justify-between min-h-[250px] bg-white/5 backdrop-blur-sm">
                        <h3 className="text-2xl font-light">Current Phase:</h3>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-[10px] uppercase tracking-widest mb-2 text-gray-400">
                                    <span>Construction Progress</span>
                                    <span>{progress1}%</span>
                                </div>
                                <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-white"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress1}%` }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-[10px] uppercase tracking-widest mb-2 text-gray-400">
                                    <span>Apartments Sold</span>
                                    <span>{progress2}%</span>
                                </div>
                                <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-white"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress2}%` }}
                                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Experience */}
                    <div className="md:col-span-1 border border-white/10 rounded-xl p-8 flex flex-col justify-between min-h-[250px] bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors group">
                        <div className="border-b border-white/20 pb-4">
                            <h4 className="text-xs text-gray-400 uppercase tracking-widest">Experience In Real Estate</h4>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="text-6xl font-light">10+</span>
                            <span className="text-[10px] text-gray-500 font-mono mb-2">[ 01 ]</span>
                        </div>
                    </div>

                    {/* Card 3: Satisfied */}
                    <div className="md:col-span-1 border border-white/10 rounded-xl p-8 flex flex-col justify-between min-h-[250px] bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors group">
                        <div className="border-b border-white/20 pb-4">
                            <h4 className="text-xs text-gray-400 uppercase tracking-widest">Satisfied Homeowners</h4>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="text-6xl font-light">95%</span>
                            <span className="text-[10px] text-gray-500 font-mono mb-2">[ 02 ]</span>
                        </div>
                    </div>

                    {/* Card 4: Ready */}
                    <div className="md:col-span-1 border border-white/10 rounded-xl p-8 flex flex-col justify-between min-h-[250px] bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors group relative">
                        <div className="absolute top-8 right-8 w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                            <FiArrowUpRight />
                        </div>
                        <div className="border-b border-white/20 pb-4 pr-10">
                            <h4 className="text-xs text-gray-400 uppercase tracking-widest">Ready-To-Move-In Apartments</h4>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="text-6xl font-light">200+</span>
                            <span className="text-[10px] text-gray-500 font-mono mb-2">[ 03 ]</span>
                        </div>
                    </div>

                </div>
            </div>


            {/* --- IMMERSIVE IMAGE SLIDER --- */}
            <div className="relative w-full h-[80vh] overflow-hidden group">
                {/* Background Image */}
                <motion.div style={{ y: yBg }} className="absolute inset-0 h-[120%] -top-[10%]">
                    <img src={StatsBg} alt="Mountain View" className="w-full h-full object-cover opacity-60" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    <div className="absolute inset-0 bg-black/20" />
                </motion.div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 z-10">

                    {/* Navigation Arrows */}
                    <div className="absolute w-full px-10 flex justify-between top-1/2 -translate-y-1/2 pointer-events-none">
                        <button className="pointer-events-auto w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all backdrop-blur-md">
                            <FiChevronLeft className="text-xl" />
                        </button>
                        <button className="pointer-events-auto w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all backdrop-blur-md">
                            <FiChevronRight className="text-xl" />
                        </button>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="max-w-4xl mx-auto"
                    >
                        <p className="text-2xl md:text-4xl font-light leading-relaxed mb-12">
                            Sometimes the most valuable things are the ones you don't notice at first — a pause, a breath, the quiet between places. This is where life slows down, and starts to feel like yours.
                        </p>

                        <a href="#" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest border-b border-white/30 pb-1 hover:border-white transition-colors">
                            Get A Consultation <FiArrowUpRight />
                        </a>
                    </motion.div>

                    {/* Pagination Dots */}
                    <div className="absolute bottom-32 flex gap-3">
                        <div className="w-2 h-2 bg-white rounded-full" />
                        <div className="w-2 h-2 bg-white/30 rounded-full" />
                        <div className="w-2 h-2 bg-white/30 rounded-full" />
                    </div>
                </div>

                {/* Clipping Text at Bottom */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none translate-y-[30%] select-none pointer-events-none mix-blend-overlay">
                    <h1 className="text-[20vw] font-display font-bold text-white/10 tracking-tighter text-center whitespace-nowrap">
                        LIVE ABOVE THE
                    </h1>
                </div>

            </div>

        </section>
    );
}
