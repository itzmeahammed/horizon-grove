import { motion } from 'framer-motion';
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import Footer from '../components/layout/Footer';

export default function ContactPage() {
    return (
        <main className="w-full min-h-screen bg-black text-white selection:bg-white selection:text-black pt-32">

            <div className="container mx-auto px-4 md:px-10 mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-20"
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-6 opacity-70">Start the conversation</p>
                    <h1 className="text-6xl md:text-9xl font-display font-medium tracking-tighter">GET IN TOUCH</h1>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-20">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="space-y-12"
                    >
                        <div className="space-y-4">
                            <h3 className="text-2xl font-display">Sales Gallery</h3>
                            <p className="text-gray-400 leading-relaxed max-w-sm">
                                Visit our immersive sales gallery to experience the materials and layouts in person.
                                Open by appointment only.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <ContactItem icon={<FiMapPin />} label="Address" value="Via Dolomiti 42, San Cassiano, Italy" />
                            <ContactItem icon={<FiMail />} label="Email" value="sales@horizongrove.com" />
                            <ContactItem icon={<FiPhone />} label="Phone" value="+39 0471 849 555" />
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm"
                    >
                        <form className="space-y-8">
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-gray-500">Full Name</label>
                                <input type="text" className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:border-white focus:outline-none transition-colors" placeholder="Ahammed" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-gray-500">Email Address</label>
                                <input type="email" className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:border-white focus:outline-none transition-colors" placeholder="ahammed@example.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-gray-500">Interest</label>
                                <select className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:border-white focus:outline-none transition-colors text-white appearance-none cursor-pointer">
                                    <option className="bg-black">Garden Villa</option>
                                    <option className="bg-black">Sky Penthouse</option>
                                    <option className="bg-black">Terrace Suite</option>
                                    <option className="bg-black">General Inquiry</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest text-gray-500">Message</label>
                                <textarea rows={4} className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:border-white focus:outline-none transition-colors resize-none" placeholder="Tell us about your needs..." />
                            </div>

                            <button className="w-full bg-white text-black rounded-full py-4 font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 group">
                                Send Message <FiArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-lg" />
                            </button>
                        </form>
                    </motion.div>
                </div>

            </div>

            <Footer />
        </main>
    );
}

function ContactItem({ icon, label, value }: any) {
    return (
        <div className="flex items-center gap-6 group cursor-pointer">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                {icon}
            </div>
            <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{label}</p>
                <p className="text-lg font-medium group-hover:text-accent transition-colors">{value}</p>
            </div>
        </div>
    )
}
