import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import StoreInt from '../../assets/infra-store-interior.png';
import StoreExt from '../../assets/infra-store-exterior.png';

const infrastructure = [
    {
        id: '01',
        title: 'ECO-FRIENDLY PRODUCTS STORE',
        desc: 'A carefully curated selection of fresh, organic, and locally sourced goods — everything you need for healthy living, just a few steps from your home.',
        distance: '4 m',
        image: StoreInt,
        thumb: StoreExt
    },
    {
        id: '02',
        title: 'WELLNESS & SPA CENTER',
        desc: 'Recharge your body and mind in our state-of-the-art wellness center, featuring saunas, pools, and massage therapy rooms.',
        distance: '2 min',
        image: StoreExt, // Placeholder reuse for now, allows user to test slider
        thumb: StoreInt
    },
    {
        id: '03',
        title: 'MOUNTAIN VIEW GYM',
        desc: 'Stay fit with panoramic views of the Dolomites. Modern equipment and personal training zones for your daily workout.',
        distance: '5 min',
        image: StoreInt, // Placeholder
        thumb: StoreExt
    }
];

export default function InfrastructureSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    const nextSlide = () => setActiveIndex((prev) => (prev + 1) % infrastructure.length);
    const prevSlide = () => setActiveIndex((prev) => (prev - 1 + infrastructure.length) % infrastructure.length);

    return (
        <section className="bg-[#F8F8F8] text-[#121212] py-32 px-4 md:px-20 overflow-hidden min-h-screen flex flex-col justify-center">

            {/* Header */}
            <div className="flex flex-col items-center text-center mb-20">
                <div className="flex items-center gap-4 mb-4">
                    <span className="text-gray-400 text-[10px] uppercase tracking-widest">[ Infrastructure ]</span>
                </div>
                <div className="relative">
                    <div className="absolute -top-10 -left-10 w-20 h-20 bg-orange-400/20 rounded-full blur-xl animate-pulse" />
                    <div className="absolute -top-10 -left-10 w-20 h-20 bg-orange-500/10 rounded-full blur-3xl" />
                    <span className="absolute -top-6 -left-8 text-2xl text-orange-400 font-light">+</span>

                    <h2 className="text-5xl md:text-7xl font-display font-medium tracking-tighter leading-tight relative z-10">
                        Everything You Need <br />
                        Just Steps Away
                    </h2>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full flex gap-4 mb-16 px-0 md:px-20">
                {infrastructure.map((_, i) => (
                    <div key={i} className="flex-1 h-[2px] bg-black/10 relative overflow-hidden rounded-full">
                        <motion.div
                            className="absolute top-0 left-0 h-full bg-black"
                            initial={{ width: 0 }}
                            animate={{ width: i === activeIndex ? "100%" : i < activeIndex ? "100%" : "0%" }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                ))}
            </div>


            {/* Content Slider */}
            <div className="flex flex-col lg:flex-row gap-10 md:gap-20 h-auto md:h-[600px] items-stretch">

                {/* Left: Info */}
                <div className="w-full lg:w-1/3 flex flex-col justify-between relative pl-0 md:pl-10">

                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.5 }}
                            className="flex-1"
                        >
                            <span className="text-4xl font-light mb-10 block font-display">/ {infrastructure[activeIndex].id}</span>

                            <div className="flex gap-4 mb-12">
                                <button onClick={prevSlide} className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all"><FiChevronLeft /></button>
                                <button onClick={nextSlide} className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all"><FiChevronRight /></button>
                            </div>

                            <h3 className="text-4xl md:text-5xl font-display font-medium leading-none mb-4 uppercase">
                                {infrastructure[activeIndex].title}
                            </h3>
                            <div className="flex items-center gap-2 mb-8">
                                <span className="text-xs text-gray-400 font-mono tracking-widest">{infrastructure[activeIndex].distance}</span>
                                <span className="text-xs text-gray-400">walking distance</span>
                            </div>

                            <p className="text-sm text-gray-500 leading-relaxed max-w-sm mb-12">
                                {infrastructure[activeIndex].desc}
                            </p>
                        </motion.div>
                    </AnimatePresence>

                    {/* Thumbnail + Map Button */}
                    <div className="flex items-end gap-6 h-40">
                        <div className="w-48 h-32 rounded-2xl overflow-hidden relative group cursor-pointer">
                            <img src={infrastructure[activeIndex].thumb} alt="Detail" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                        </div>

                        <button className="w-32 h-32 rounded-full bg-[#121212] text-white flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 group">
                            <FiArrowUpRight className="text-2xl mb-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            <span className="text-[10px] uppercase tracking-widest text-center leading-none">View <br /> On Map</span>
                        </button>
                    </div>

                </div>


                {/* Right: Hero Image */}
                <div className="w-full lg:w-2/3 h-[50vh] lg:h-full relative rounded-3xl overflow-hidden bg-gray-200">
                    <AnimatePresence mode='wait'>
                        <motion.img
                            key={activeIndex}
                            src={infrastructure[activeIndex].image}
                            alt={infrastructure[activeIndex].title}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full h-full object-cover"
                        />
                    </AnimatePresence>
                </div>

            </div>

        </section>
    );
}
