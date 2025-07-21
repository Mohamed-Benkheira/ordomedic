import { Button } from '@/components/ui/button';
import { Loader } from 'lucide-react';
import { useEffect, useState } from 'react';

const HeroSection = () => {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 300);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-background px-6 py-12 md:px-12 md:py-20">
            {/* Background particles */}
            <div className="cosmic-grid absolute inset-0 opacity-30"></div>

            {/* Gradient glow */}
            <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full">
                <div className="h-full w-full bg-primary opacity-10 blur-[120px]"></div>
            </div>

            {/* Intro Text */}
            <div
                className={`relative z-10 max-w-4xl transform space-y-6 text-center transition-all duration-700 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
            >
                <div className="flex justify-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-medium text-primary">
                        <span className="flex h-2 w-2 rounded-full bg-primary"></span>
                        Designed for modern medical teams
                        <Loader className="h-3 w-3 animate-spin text-primary" />
                    </span>
                </div>

                <h1 className="text-4xl font-medium tracking-tighter text-balance text-foreground md:text-6xl lg:text-7xl">
                    Fast, Reliable Prescriptions for <span className="text-foreground">Healthcare Professionals</span>
                </h1>

                <p className="mx-auto max-w-2xl text-lg text-balance text-muted-foreground md:text-xl">
                    OrMedic helps doctors search, view, and apply well-structured prescriptions instantly — optimized for new practitioners and
                    fast-paced clinical workflows.
                </p>

                <div className="flex flex-col items-center justify-center gap-4 pt-6 sm:flex-row">
                    <Button className="h-12 min-h-[48px] bg-primary px-8 text-base text-primary-foreground transition-all duration-200 hover:bg-primary/80 hover:text-primary-foreground">
                        Try it free
                    </Button>
                    <Button
                        variant="outline"
                        className="h-12 min-h-[48px] border-border px-8 text-base text-foreground transition-all duration-200 hover:bg-accent hover:text-accent-foreground"
                    >
                        Watch a demo
                    </Button>
                </div>

                <div className="pt-6 text-sm text-muted-foreground">No credit card required • Free forever for solo doctors</div>
            </div>

            {/* Dashboard Preview */}
            <div
                className={`z-10 mt-12 w-full max-w-7xl transition-all delay-500 duration-1000 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
            >
                <div className="cosmic-glow relative overflow-hidden rounded-xl border border-border bg-card shadow-lg backdrop-blur-sm">
                    <img src="/dashboard-preview.png" alt="OrMedic Dashboard Preview" className="w-full object-cover" />
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
