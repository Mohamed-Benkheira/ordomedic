'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Link } from '@inertiajs/react';
import { Menu, Stethoscope } from 'lucide-react';

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center px-4 md:px-6">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <Stethoscope className="h-6 w-6 text-primary" />
                    <span className="text-lg font-bold">OrdoMedic</span>
                </Link>
                <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
                    <Link href="#hero" className="transition-colors hover:text-primary">
                        Accueil
                    </Link>
                    <Link href="#how-it-works" className="transition-colors hover:text-primary">
                        Comment ça marche
                    </Link>
                    <Link href="#features" className="transition-colors hover:text-primary">
                        Fonctionnalités
                    </Link>
                    <Link href="#testimonials" className="transition-colors hover:text-primary">
                        Témoignages
                    </Link>
                    <Link href="#pricing" className="transition-colors hover:text-primary">
                        Tarifs
                    </Link>
                    <Link href="#faq" className="transition-colors hover:text-primary">
                        FAQ
                    </Link>
                </nav>
                <div className="flex flex-1 items-center justify-end space-x-4">
                    <Button asChild>
                        <Link href="#pricing">Commencer</Link>
                    </Button>
                    <Sheet>
                        <SheetTrigger asChild id="sheet-trigger">
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Toggle Menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <Link href="/" className="mb-6 flex items-center space-x-2">
                                <Stethoscope className="h-6 w-6 text-primary" />
                                <span className="text-lg font-bold">OrdoMedic</span>
                            </Link>
                            <nav className="grid gap-4 text-lg font-medium">
                                <Link href="#hero" className="hover:text-primary" onClick={() => document.getElementById('sheet-trigger')?.click()}>
                                    Accueil
                                </Link>
                                <Link
                                    href="#how-it-works"
                                    className="hover:text-primary"
                                    onClick={() => document.getElementById('sheet-trigger')?.click()}
                                >
                                    Comment ça marche
                                </Link>
                                <Link
                                    href="#features"
                                    className="hover:text-primary"
                                    onClick={() => document.getElementById('sheet-trigger')?.click()}
                                >
                                    Fonctionnalités
                                </Link>
                                <Link
                                    href="#testimonials"
                                    className="hover:text-primary"
                                    onClick={() => document.getElementById('sheet-trigger')?.click()}
                                >
                                    Témoignages
                                </Link>
                                <Link
                                    href="#pricing"
                                    className="hover:text-primary"
                                    onClick={() => document.getElementById('sheet-trigger')?.click()}
                                >
                                    Tarifs
                                </Link>
                                <Link href="#faq" className="hover:text-primary" onClick={() => document.getElementById('sheet-trigger')?.click()}>
                                    FAQ
                                </Link>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
