import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import VisionImg from '../../assets/about-vision.png';

export default function AboutSection() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Mask Animation
    // const width = useTransform(scrollYProgress, [0, 0.3], ["20%", "100%"]);
    // const height = useTransform(scrollYProgress, [0, 0.3], ["40%", "100%"]);
    const clipPath = useTransform(
        scrollYProgress,
        [0, 0.3, 1],
        ["inset(20% 30% 20% 30% round 20px)", "inset(0% 0% 0% 0% round 0px)", "inset(0% 0% 0% 0% round 0px)"]
    );

    // Parallax content
    const yContent = useTransform(scrollYProgress, [0.3, 1], [100, -100]);
    const opacityContent = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);

    return (
        <section ref={containerRef} id="about" className="relative h-[200vh] bg-white text-black">

            {/* Sticky Container for Animation */}
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

                {/* Expanding Image Mask */}
                <motion.div
                    style={{ clipPath }}
                    className="absolute inset-0 w-full h-full z-0"
                >
                    <img src={VisionImg} alt="Architectural Vision" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/30" />
                </motion.div>

                {/* Overlaid Typography Area - Start State */}
                <motion.div
                    style={{ opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0]) }}
                    className="relative z-10 text-center mix-blend-difference text-white"
                >
                    <p className="text-sm uppercase tracking-[0.5em] mb-4">The Vision</p>
                    <h2 className="text-[8vw] leading-none font-display font-bold">UNCOMPROMISED</h2>
                </motion.div>

                {/* Scrolled Content - End State */}
                <motion.div
                    style={{ opacity: opacityContent, y: yContent }}
                    className="absolute inset-0 flex flex-col justify-center items-center z-20 pointer-events-none mix-blend-exclusion text-white px-4 text-center"
                >
                    <h2 className="text-[12vw] leading-[0.8] font-display font-medium tracking-tighter mb-10">
                        PHILOSOPHY
                    </h2>
                    <div className="max-w-2xl text-lg md:text-2xl font-light leading-relaxed">
                        <p>
                            We don't just build apartments; we craft sanctuaries.
                            Where the raw strength of concrete meets the
                            delicate touch of nature. A space designed for
                            clarity, focus, and timeless living.
                        </p>
                    </div>
                </motion.div>

                {/* Decorative Elements */}
                <motion.div
                    style={{ x: useTransform(scrollYProgress, [0.2, 0.8], [-100, 100]) }}
                    className="absolute bottom-20 left-20 text-xs font-mono tracking-widest text-white/50 z-20 mix-blend-difference hidden md:block"
                >
                    EST. 2025 // SAN CASSIANO
                </motion.div>

            </div>

        </section>
    );
}
