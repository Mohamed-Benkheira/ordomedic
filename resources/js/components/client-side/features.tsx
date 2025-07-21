import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { BookOpen, ChevronDown, Layers, ListCheck } from 'lucide-react';
import { useState } from 'react';

const Features = () => {
    const [openFeature, setOpenFeature] = useState<number | null>(null);

    const features = [
        {
            title: 'Smart Prescription Access',
            description: 'Instant access to standardized treatment plans for any diagnosed condition.',
            expandedDescription:
                'Quickly find and apply well-structured prescriptions grouped by illness and variant. Whether you’re a new doctor or in a high-pressure situation, OrMedic helps you act fast and with confidence.',
            icon: <Layers size={24} className="text-primary" />,
        },
        {
            title: 'Grouped Medication Variants',
            description: 'See alternatives and dosage variants grouped clearly under each illness.',
            expandedDescription:
                'Each prescription includes medication alternatives grouped by therapeutic effect and dosage. Avoid guesswork and make informed decisions instantly during consultations.',
            icon: <ListCheck size={24} className="text-primary" />,
        },
        {
            title: 'Search-first Workflow',
            description: 'Lightning-fast illness search tailored for real clinical workflows.',
            expandedDescription:
                'Our search experience is optimized for keyboard speed, abbreviation recognition, and relevance — so you can go from diagnosis to prescription without friction.',
            icon: <BookOpen size={24} className="text-primary" />,
        },
    ];

    const toggleFeature = (index: number) => {
        setOpenFeature(openFeature === index ? null : index);
    };

    return (
        <section id="features" className="w-full px-6 py-12 md:px-12 md:py-16">
            <div className="mx-auto max-w-7xl space-y-12">
                {/* Header */}
                <div className="mx-auto max-w-3xl space-y-3 text-center">
                    <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">Built for modern doctors</h2>
                    <p className="text-lg text-muted-foreground">
                        Everything you need to deliver fast, clear, and effective prescriptions — without the stress.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, index) => (
                        <Collapsible
                            key={index}
                            open={openFeature === index}
                            onOpenChange={() => toggleFeature(index)}
                            className={`rounded-xl border transition-all duration-300 ${
                                openFeature === index ? 'border-border bg-muted/10 shadow-lg' : 'border-border bg-card'
                            }`}
                        >
                            <CollapsibleTrigger className="flex w-full flex-col p-6 text-left">
                                <div className="flex items-start justify-between">
                                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">{feature.icon}</div>
                                    <ChevronDown
                                        className={`h-5 w-5 text-muted-foreground transition-transform duration-200 ${
                                            openFeature === index ? 'rotate-180' : ''
                                        }`}
                                    />
                                </div>
                                <h3 className="mb-2 text-xl font-medium tracking-tight text-foreground">{feature.title}</h3>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </CollapsibleTrigger>
                            <CollapsibleContent className="px-6 pt-2 pb-6">
                                <div className="border-t border-border pt-4 text-sm text-muted-foreground">
                                    <p>{feature.expandedDescription}</p>
                                </div>
                            </CollapsibleContent>
                        </Collapsible>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
