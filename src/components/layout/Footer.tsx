import { FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function Footer() {
    return (
        <footer className="bg-black text-white py-20 px-4 md:px-20 border-t border-white/10 overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-start gap-12">

                {/* Logo area */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center md:text-left max-w-sm"
                >
                    <h3 className="text-3xl font-display font-bold tracking-tighter text-white mb-4">HORIZON GROVE</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Experience the pinnacle of luxury living in the heart of the Dolomites.
                        Designed for those who appreciate the finer things in life.
                    </p>
                    <p className="text-xs text-gray-600 mt-8">© 2025 Horizon Grove. All rights reserved.</p>
                </motion.div>

                {/* Navigation & Actions */}
                <div className="flex flex-col md:flex-row gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="flex flex-col gap-4 text-sm text-gray-400"
                    >
                        <h4 className="text-white font-bold uppercase tracking-widest mb-2">Explore</h4>
                        <a href="#" className="hover:text-white transition-colors">Residences</a>
                        <a href="#" className="hover:text-white transition-colors">Amenities</a>
                        <a href="#" className="hover:text-white transition-colors">Neighborhood</a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col gap-4 text-sm text-gray-400"
                    >
                        <h4 className="text-white font-bold uppercase tracking-widest mb-2">Legal</h4>
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </motion.div>
                </div>

                {/* Socials */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex gap-6 text-xl"
                >
                    <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"><FiInstagram /></a>
                    <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"><FiTwitter /></a>
                    <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"><FiFacebook /></a>
                </motion.div>

            </div>

            {/* Big Text Background */}
            <div className="w-full text-center mt-20 opacity-5 select-none pointer-events-none">
                <h1 className="text-[15vw] font-display font-bold leading-none text-white tracking-widest">HORIZON</h1>
            </div>
        </footer>
    );
}
