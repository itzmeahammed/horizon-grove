import Hero from '../components/ui/Hero';
import IntroSection from '../components/ui/IntroSection';
import Features from '../components/ui/Features';
import StatsSection from '../components/ui/StatsSection';
import InfrastructureSection from '../components/ui/InfrastructureSection';
import Gallery from '../components/ui/Gallery';
import Footer from '../components/layout/Footer';

export default function Home() {
    return (
        <main className="w-full min-h-screen bg-background text-primary selection:bg-accent selection:text-white">
            <Hero />
            <IntroSection />
            <Features />
            <StatsSection />
            <InfrastructureSection />
            <Gallery />
            <Footer />
        </main>
    );
}
