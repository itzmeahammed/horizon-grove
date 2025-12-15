import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

import FeatureImg1 from '../../assets/feature_varied_layout.png';
import FeatureImg2 from '../../assets/feature_stylish_interior.png';
import FeatureImg3 from '../../assets/feature_balance_serenity.png';
import FeatureImg4 from '../../assets/feature_flexible_terms.png';

const features = [
    {
        id: '01',
        title: 'VARIETY OF LAYOUTS',
        desc: 'Individual payment plans, clear agreements, and full legal support make the buying process seamless.',
        gradient: 'from-[#1a1a1a] to-[#0a0a0a]',
        image: FeatureImg1
    },
    {
        id: '02',
        title: 'STYLISH INTERIOR',
        desc: 'Contemporary design, high-quality finishes, and customization options make your home a reflection of you.',
        gradient: 'from-[#222] to-[#111]',
        image: FeatureImg2
    },
    {
        id: '03',
        title: 'BALANCE & SERENITY',
        desc: 'A calm atmosphere ideal for physical and mental well-being, with space for outdoor activities.',
        gradient: 'from-[#2a2a2a] to-[#1a1a1a]',
        image: FeatureImg3
    },
    {
        id: '04',
        title: 'FLEXIBLE TERMS',
        desc: 'Personalized installment plans and transparent agreements ensure a confident experience.',
        gradient: 'from-[#333] to-[#222]',
        image: FeatureImg4
    }
];

export default function Features() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    const titleParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);

    return (
        <section ref={containerRef} id="features" className="bg-black text-white relative min-h-[300vh]">

            {/* Sticky Content Container */}
            <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center">

                {/* Dynamic Background Title */}
                <motion.div style={{ y: titleParallax }} className="absolute top-0 md:top-20 text-center z-0 w-full">
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-6 opacity-70">Discover the benefits</p>
                    <h2 className="text-[15vw] leading-none font-display font-medium text-white/5 tracking-tighter mix-blend-overlay">
                        OUR PERKS
                    </h2>
                </motion.div>

                {/* Cards Container */}
                <div className="relative z-10 w-full max-w-6xl px-4 md:px-10 h-full flex items-center justify-center mt-20 md:mt-0">
                    <div className="w-full relative h-[600px]"> {/* Fixed height stacking context */}
                        {features.map((feature, i) => {
                            const targetScale = 1 - ((features.length - i) * 0.05);
                            return (
                                <Card
                                    key={i}
                                    i={i}
                                    {...feature}
                                    progress={scrollYProgress}
                                    range={[i * 0.25, 1]}
                                    targetScale={targetScale}
                                    total={features.length}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>

        </section>
    );
}

function Card({ i, title, desc, id, progress, range, targetScale, gradient, image, total }: any) {

    // Smooth Scale based on global scroll progress
    const scale = useTransform(progress, range, [1, targetScale]);

    // And also moves up slightly when stacked to show depth
    const stackY = useTransform(progress, range, [0, -20 * (total - i)]);

    return (
        <motion.div
            style={{
                scale,
                y: i === 0 ? stackY : undefined, // First card doesn't need to enter, just stack
                top: i * 20
            }}
            initial={i !== 0 ? { y: '100%' } : {}}
            animate={{
                y: 0,
            }}
            className="absolute top-0 w-full transition-transform duration-75"
        >
            <motion.div
                style={{
                    scale,
                    y: i === 0 ? 0 : useTransform(progress, [Math.max(0, range[0] - 0.25), range[0]], ['100vh', '0vh']) // Manual slide in logic
                }}
                className={`relative w-full h-[500px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-gradient-to-br ${gradient}`}
            >
                {/* Card Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 h-full">

                    {/* Text Side */}
                    <div className="p-8 md:p-12 flex flex-col justify-between relative z-10">
                        <div className="flex justify-between items-start">
                            <span className="text-6xl md:text-8xl font-thin font-display opacity-10">/{id}</span>
                        </div>
                        <div className="space-y-6">
                            <h3 className="text-3xl md:text-5xl font-display font-semibold leading-[0.9] tracking-tight">{title}</h3>
                            <div className="w-full h-[1px] bg-white/10" />
                            <p className="text-lg text-gray-400 max-w-md leading-relaxed">{desc}</p>
                        </div>

                        <div className="md:hidden absolute bottom-4 right-4">
                            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                                <FiArrowUpRight />
                            </div>
                        </div>
                    </div>

                    {/* Image Side */}
                    <div className="relative w-full h-full hidden md:block">
                        <div className="absolute inset-0 bg-gradient-to-l from-[#111] via-transparent to-transparent z-10" />
                        <img src={image} alt={title} className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 scale-105" />

                        <div className="absolute bottom-8 right-8 z-20">
                            <div className="w-20 h-20 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer group">
                                <FiArrowUpRight className="text-3xl group-hover:rotate-45 transition-transform" />
                            </div>
                        </div>
                    </div>

                </div>
            </motion.div>
        </motion.div>
    )
}
