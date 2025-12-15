import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import Footer from '../components/layout/Footer';

// Import Images
import GardenVillaImg from '../assets/apartment_garden_villa.png';
import SkyPenthouseImg from '../assets/apartment_sky_penthouse.png';
import TerraceSuiteImg from '../assets/apartment_terrace_suite.png';
import LoftImg from '../assets/apartment_loft.png';

const units = [
    {
        id: 1,
        name: "GARDEN VILLA",
        size: "350 m²",
        price: "€2.5M",
        desc: "Ground floor sanctuary with private lush garden.",
        image: GardenVillaImg
    },
    {
        id: 2,
        name: "SKY PENTHOUSE",
        size: "500 m²",
        price: "€4.2M",
        desc: "Double-height ceilings with panoramic city views.",
        image: SkyPenthouseImg
    },
    {
        id: 3,
        name: "TERRACE SUITE",
        size: "180 m²",
        price: "€1.2M",
        desc: "Indoor-outdoor living with expansive balconies.",
        image: TerraceSuiteImg
    },
    {
        id: 4,
        name: "THE LOFT",
        size: "220 m²",
        price: "€1.8M",
        desc: "Industrial chic with raw luxurious finishes.",
        image: LoftImg
    }
];

export default function ApartmentsPage() {
    return (
        <main className="w-full min-h-screen bg-black text-white selection:bg-white selection:text-black pt-32 cursor-default">

            <div className="container mx-auto px-4 md:px-0 mb-40">
                <div className="mb-20 px-8">
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-6 opacity-70">Our Collection</p>
                    <h1 className="text-6xl md:text-9xl font-display font-medium tracking-tighter">RESIDENCES</h1>
                </div>

                {/* List Container */}
                <div className="w-full relative group">
                    {units.map((unit, index) => (
                        <ListItem key={unit.id} unit={unit} index={index} />
                    ))}
                </div>

            </div>

            <Footer />
        </main>
    );
}

function ListItem({ unit, index }: any) {
    const [isHovered, setIsHovered] = useState(false);


    return (
        <motion.div
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}

            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="border-t border-white/20 last:border-b py-10 md:py-16 px-4 md:px-8 relative overflow-hidden transition-colors duration-500 hover:bg-white/5"
        >

            <div className="flex flex-col md:flex-row md:items-center justify-between relative z-10 pointer-events-none">
                <div className="flex items-baseline gap-8">
                    <span className="text-xs md:text-sm text-gray-500 font-mono">0{unit.id}</span>
                    <h2 className="text-4xl md:text-7xl font-display uppercase tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                        {unit.name}
                    </h2>
                </div>

                <div className="flex items-center gap-8 md:gap-20 mt-4 md:mt-0 opacity-60 md:text-lg font-light">
                    <span>{unit.size}</span>
                    <span>{unit.price}</span>
                </div>
            </div>

            {/* Hover Image Reveal */}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.95, rotate: 2 }}
                        transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                        className="fixed top-[20%] right-[10%] w-[400px] h-[500px] z-50 pointer-events-none hidden md:block shadow-2xl rotate-3"
                    >
                        <img src={unit.image} alt={unit.name} className="w-full h-full object-cover rounded-md" />

                        {/* Floating Tag */}
                        <div className="absolute top-4 left-4 bg-white text-black px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                            View Details <FiArrowUpRight className="text-lg" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile: Simple Image drop down or background change? Let's keep it simple for mobile */}
            <div className="md:hidden mt-6 overflow-hidden max-h-0 group-hover:max-h-[300px] transition-all duration-500">
                <p className="text-gray-400 mb-4">{unit.desc}</p>
                <img src={unit.image} alt={unit.name} className="w-full h-48 object-cover rounded" />
            </div>

        </motion.div>
    );
}
