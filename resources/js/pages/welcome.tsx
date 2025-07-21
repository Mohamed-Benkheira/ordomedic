import Features from '@/components/client-side/features';
import Footer from '@/components/client-side/footer';
import Header from '@/components/client-side/header';
import HeroSection from '@/components/client-side/hero-section';
import Pricing from '@/components/client-side/pricing';
import Testimonials from '@/components/client-side/testimonials';

const Index = () => {
    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground">
            <Header />
            <main>
                <HeroSection />
                <Features />
                <Testimonials />
                <Pricing />
            </main>
            <Footer />
        </div>
    );
};

export default Index;
