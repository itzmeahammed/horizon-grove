import { motion, useTransform, useScroll } from 'framer-motion';
import { useRef } from 'react';

import Gallery1 from '../../assets/gallery-1.png';
import Gallery2 from '../../assets/gallery-2.png';
import Gallery3 from '../../assets/gallery-3.png';

const apartments = [
    { id: 1, src: Gallery1, title: "Luxury Living" },
    { id: 2, src: Gallery2, title: "Master Suite" },
    { id: 3, src: Gallery3, title: "Panoramic Terrace" },
];

export default function Gallery() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-65%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-secondary text-white">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">

                {/* Title Overlay */}
                <div className="absolute left-10 md:left-20 top-20 z-10">
                    <h2 className="text-4xl md:text-6xl font-light tracking-tighter">
                        APARTMENTS <br />
                        <span className="text-gray-500">GALLERY</span>
                    </h2>
                </div>

                <motion.div style={{ x }} className="flex gap-20 pl-[20vw]">
                    {apartments.map((apt) => (
                        <div key={apt.id} className="relative w-[80vw] md:w-[60vw] h-[60vh] md:h-[70vh] flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-700 ease-out group">
                            <img
                                src={apt.src}
                                alt={apt.title}
                                className="w-full h-full object-cover rounded-sm"
                            />
                            <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <h3 className="text-2xl tracking-widest uppercase">{apt.title}</h3>
                                <button className="mt-4 text-xs underline underline-offset-4">View Details</button>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Helper */}
                <div className="absolute bottom-10 right-20 flex gap-2 text-xs uppercase tracking-widest text-white/40">
                    <span>Scroll</span>
                    <span>&mdash;</span>
                    <span>Explore</span>
                </div>

            </div>
        </section>
    );
}
