import Features from '../components/ui/Features';
import Footer from '../components/layout/Footer';
import { motion } from 'framer-motion';

export default function FeaturesPage() {
    return (
        <main className="w-full min-h-screen bg-black text-white selection:bg-white selection:text-black">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="pt-20"
            >
                {/* Intro Title */}
                <div className="container mx-auto px-4 py-20 text-center">
                    <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">Detailed Breakdown</p>
                    <h1 className="text-6xl md:text-9xl font-display font-medium tracking-tighter">AMENITIES</h1>
                </div>

                <Features />

                <Footer />
            </motion.div>
        </main>
    );
}
