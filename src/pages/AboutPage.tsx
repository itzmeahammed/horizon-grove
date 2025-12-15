import AboutSection from '../components/ui/AboutSection';
import Footer from '../components/layout/Footer';
import { motion } from 'framer-motion';

export default function AboutPage() {
    return (
        <main className="w-full min-h-screen bg-white text-black selection:bg-black selection:text-white pt-20">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="container mx-auto px-4 py-20 text-center">
                    <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">Architecture & Vision</p>
                    <h1 className="text-6xl md:text-9xl font-display font-medium tracking-tighter">THE CONCEPT</h1>
                </div>

                <AboutSection />

                {/* Additional Context or Team could go here */}

                <Footer />
            </motion.div>
        </main>
    );
}
