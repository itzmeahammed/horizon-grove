import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { FiArrowDown, FiPlay } from 'react-icons/fi';
import HeroBg from '../../assets/hero-bg.png'; // Reusing this as it matches the foggy vibe, or could use new ones
import AboutLarge from '../../assets/about-large.png';
import AboutDetail from '../../assets/about-detail.png';

export default function IntroSection() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const y = useTransform(smoothProgress, [0, 1], ["-10%", "10%"]);
    const textY = useTransform(smoothProgress, [0, 0.5], [100, 0]);
    const imageScale = useTransform(smoothProgress, [0, 0.5], [0.8, 1]);

    return (
        <section ref={containerRef} className="relative bg-background min-h-screen flex flex-col pt-32 pb-20 overflow-hidden">

            {/* --- TOP PART: SPACE THAT INSPIRES --- */}
            <div className="relative z-10 w-full mb-32">
                {/* Decorative Brackets */}
                <span className="absolute top-0 left-4 md:left-10 text-6xl md:text-9xl font-light text-white/20 select-none">[</span>
                <span className="absolute top-0 right-4 md:right-10 text-6xl md:text-9xl font-light text-white/20 select-none">]</span>

                <div className="container mx-auto px-4">
                    <div className="flex flex-col items-center text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="text-7xl md:text-[10vw] font-display font-light text-white tracking-tighter leading-[0.85] mb-8"
                        >
                            SPACE <br />
                            <span className="relative flex items-center justify-center gap-4 md:gap-8">
                                THAT
                                <span className="inline-block relative w-12 h-12 md:w-24 md:h-24 flex items-center justify-center">
                                    <span className="absolute inset-0 bg-orange-500 blur-xl opacity-60 rounded-full animate-pulse" />
                                    <span className="relative text-orange-400 text-4xl md:text-7xl font-sans font-thin">+</span>
                                </span>
                                INSPIRES
                            </span>
                        </motion.h2>

                        {/* Small Center Image Cluster */}
                        <div className="flex flex-col md:flex-row justify-center gap-12 mt-12 text-xs md:text-sm text-gray-400 uppercase tracking-widest font-light items-center">
                            <p className="max-w-[150px] text-left">A home designed for those who seek more</p>

                            <motion.div
                                style={{ y }}
                                className="w-40 h-24 md:w-60 md:h-32 rounded-xl overflow-hidden border border-white/10"
                            >
                                <img src={HeroBg} alt="Detail" className="w-full h-full object-cover opacity-80" />
                            </motion.div>

                            <p className="max-w-[150px] text-right">Where every detail brings you closer to nature</p>
                        </div>

                        <a href="#explore" className="mt-12 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors">
                            <span className="text-xs uppercase tracking-widest">Scroll To Explore</span>
                            <FiArrowDown className="animate-bounce" />
                        </a>
                    </div>
                </div>
            </div>


            {/* --- BOTTOM PART: HORIZON GROVE DETAILS --- */}
            <div className="container mx-auto px-4 md:px-10 h-full relative">
                <div className="flex flex-col md:flex-row gap-8 items-end">

                    {/* Left: Large Image */}
                    <motion.div
                        initial={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
                        whileInView={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0, 0 0)" }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        style={{ scale: imageScale }}
                        className="w-full md:w-[45%] h-[60vh] md:h-[80vh] relative rounded-3xl overflow-hidden"
                    >
                        <img src={AboutLarge} alt="Building Side" className="w-full h-full object-cover" />
                    </motion.div>

                    {/* Right: Content */}
                    <div className="w-full md:w-[55%] flex flex-col justify-between h-full pl-0 md:pl-10 pb-10">

                        {/* Paragraph */}
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="text-2xl md:text-4xl text-gray-300 font-light leading-snug w-full max-w-2xl mb-20"
                        >
                            It's a private hillside complex designed for quiet living and timeless views, creating a space <span className="inline-flex justify-center items-center align-middle w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/50 mx-1 text-lg blur-[1px]">+</span> you'll love to call home
                        </motion.p>

                        {/* HUGE BRANDING + BUTTON */}
                        <div className="relative w-full">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20">
                                <button className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-white/20 backdrop-blur-md flex flex-col items-center justify-center gap-2 text-white hover:scale-110 transition-transform duration-500 group bg-white/5">
                                    <FiPlay className="ml-1 text-2xl group-hover:text-accent transition-colors" />
                                    <span className="text-[10px] uppercase tracking-widest text-center leading-none">Watch <br /> The Video</span>
                                    {/* Glow Ring */}
                                    <div className="absolute inset-0 rounded-full bg-white/10 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
                                </button>
                            </div>

                            <motion.div style={{ y: textY }} className="relative z-10 leading-[0.85] mix-blend-screen">
                                <h3 className="text-[12vw] font-display font-medium text-white tracking-tighter">HORIZON</h3>
                                <h3 className="text-[12vw] font-display font-medium text-white tracking-tighter ml-[15%]">GROVE</h3>
                            </motion.div>
                        </div>

                        {/* Bottom Right Small Element */}
                        <div className="flex justify-end mt-12 gap-6 items-end">
                            <p className="text-xs text-gray-500 max-w-[200px] text-right leading-relaxed">
                                Located in the heart of the Dolomites in San Cassiano, we offer comfort and premium-class apartments with stunning mountain views.
                            </p>
                            <div className="w-32 h-20 rounded-lg overflow-hidden opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                                <img src={AboutDetail} alt="Detail" className="w-full h-full object-cover" />
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Background Ambience */}
            <div className="absolute top-[60%] right-0 w-[50vw] h-[50vw] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none" />

        </section>
    );
}
