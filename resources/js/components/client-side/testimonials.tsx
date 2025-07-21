const Testimonials = () => {
    const testimonials = [
        {
            quote: 'Our payment processing efficiency increased by 40% and transaction failures dropped to near zero. The automation features are game-changing.',
            author: 'Sarah Johnson',
            position: 'CFO at TechCorp',
            avatar: 'bg-cosmic-light/30',
        },
        {
            quote: 'The real-time analytics and fraud detection capabilities have saved us millions. We can spot issues before they become problems.',
            author: 'Michael Chen',
            position: 'Head of Risk at FinanceFlow',
            avatar: 'bg-cosmic-light/20',
        },
        {
            quote: "Compliance used to be a nightmare. Now our regulatory reporting is automated and we're always audit-ready.",
            author: 'Leila Rodriguez',
            position: 'Operations Director at GlobalPay',
            avatar: 'bg-cosmic-light/40',
        },
    ];

    return (
        <section className="relative w-full overflow-hidden bg-card px-6 py-20 md:px-12">
            {/* Background grid */}
            <div className="cosmic-grid absolute inset-0 opacity-20"></div>

            <div className="relative z-10 mx-auto max-w-7xl space-y-16">
                <div className="mx-auto max-w-3xl space-y-4 text-center">
                    <h2 className="text-3xl font-medium tracking-tighter text-foreground md:text-4xl">Trusted by finance teams worldwide</h2>
                    <p className="text-lg text-muted-foreground">See how our platform transforms financial operations for businesses</p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="rounded-xl border border-border bg-background/80 p-6 backdrop-blur-sm transition-all duration-300 hover:border-border/60"
                        >
                            <div className="mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="mr-1 inline-block text-primary">
                                        ★
                                    </span>
                                ))}
                            </div>
                            <p className="mb-8 text-lg text-foreground/90 italic">"{testimonial.quote}"</p>
                            <div className="flex items-center gap-4">
                                <div className={`h-12 w-12 rounded-full ${testimonial.avatar} bg-muted`}></div>
                                <div>
                                    <h4 className="font-medium text-foreground">{testimonial.author}</h4>
                                    <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
