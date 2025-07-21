import { Button } from '@/components/ui/button';

const Pricing = () => {
    const plans = [
        {
            name: 'Starter',
            price: 'Free',
            description: 'Perfect for small businesses starting their fintech journey',
            features: ['Up to 100 transactions/month', 'Basic payment processing', 'Standard reporting', 'Email support', 'Basic fraud protection'],
            buttonText: 'Get Started',
            buttonVariant: 'outline',
            popular: false,
        },
        {
            name: 'Professional',
            price: '$99',
            period: 'per month',
            description: 'Ideal for growing businesses with higher transaction volumes',
            features: [
                'Up to 10,000 transactions/month',
                'Advanced payment processing',
                'Real-time analytics',
                'Multi-currency support',
                'Advanced fraud protection',
                'API access',
                'Priority support',
            ],
            buttonText: 'Start 14-day trial',
            buttonVariant: 'default',
            popular: true,
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            description: 'For large organizations with complex financial operations',
            features: [
                'Unlimited transactions',
                'Custom payment workflows',
                'Advanced compliance tools',
                'Dedicated infrastructure',
                'White-label solutions',
                'Dedicated account manager',
                '24/7 premium support',
            ],
            buttonText: 'Contact Sales',
            buttonVariant: 'outline',
            popular: false,
        },
    ];

    return (
        <section id="pricing" className="w-full bg-background px-6 py-20 md:px-12">
            <div className="mx-auto max-w-7xl space-y-16">
                <div className="mx-auto max-w-3xl space-y-4 text-center">
                    <h2 className="text-3xl font-medium tracking-tighter text-foreground md:text-4xl">Transparent pricing for every stage</h2>
                    <p className="text-lg text-muted-foreground">Scale your financial operations with plans that grow with your business</p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`flex h-full flex-col rounded-xl border p-6 ${
                                plan.popular ? 'cosmic-glow border-primary/50 bg-card' : 'cosmic-gradient border-border bg-card'
                            } relative transition-all duration-300`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-auto">
                                <h3 className="mb-1 text-2xl font-medium tracking-tighter text-foreground">{plan.name}</h3>

                                <div className="mb-4">
                                    <div className="text-3xl font-bold tracking-tighter text-foreground">{plan.price}</div>
                                    {plan.period && <div className="text-sm text-muted-foreground">{plan.period}</div>}
                                </div>

                                <p className="mb-6 text-muted-foreground">{plan.description}</p>

                                <div className="mb-8 space-y-3">
                                    {plan.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-primary">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M5 12L10 17L19 8"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </div>
                                            <span className="text-sm text-foreground">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-6">
                                <Button
                                    className={
                                        plan.buttonVariant === 'default'
                                            ? 'w-full bg-primary text-primary-foreground hover:bg-primary/90'
                                            : 'w-full border-border text-foreground hover:bg-muted'
                                    }
                                    variant={plan.buttonVariant as 'default' | 'outline'}
                                >
                                    {plan.buttonText}
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center text-muted-foreground">
                    Have questions?{' '}
                    <a href="#" className="text-primary hover:underline">
                        Contact our sales team
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
