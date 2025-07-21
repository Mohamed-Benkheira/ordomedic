import { router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import { Switch } from '@/components/client-ui/switch';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';
import type { PageProps, User } from '@/types';
import { CircleDot, DollarSign, LayoutDashboard, Menu, Moon, Sun, X } from 'lucide-react';
import Logo from './logo';

const Header = () => {
    const { props } = usePage<PageProps>();
    const user: User | null = props.auth?.user ?? null;

    const [activePage, setActivePage] = useState('features');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.remove('light');
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
            document.documentElement.classList.add('light');
        }
    }, [isDarkMode]);

    const handleNavClick = (page: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        setActivePage(page);
        const element = document.getElementById(page);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setMobileMenuOpen(false);
    };

    const handleLogout = () => {
        router.post('/logout');
    };

    const dashboardUrl = user?.role === 'admin' ? '/admin' : '/dashboard';

    return (
        <div className="sticky top-0 z-50 px-4 pt-8">
            <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3 md:px-8">
                <div className="p-3">
                    <Logo />
                </div>

                <button
                    className="rounded-2xl p-3 text-muted-foreground hover:text-foreground md:hidden"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <nav className="absolute left-1/2 hidden -translate-x-1/2 transform items-center md:flex">
                    <div className="rounded-full border border-border bg-background/80 px-1 py-1 shadow-lg backdrop-blur-md">
                        <ToggleGroup type="single" value={activePage} onValueChange={(value) => value && setActivePage(value)}>
                            {['features', 'dashboard', 'pricing'].map((page) => (
                                <ToggleGroupItem
                                    key={page}
                                    value={page}
                                    className={cn(
                                        'relative rounded-full px-4 py-2 transition-colors',
                                        activePage === page
                                            ? 'bg-accent text-accent-foreground'
                                            : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                                    )}
                                    onClick={handleNavClick(page)}
                                >
                                    {page === 'features' && <CircleDot size={16} className="mr-1.5 inline-block" />}
                                    {page === 'dashboard' && <LayoutDashboard size={16} className="mr-1.5 inline-block" />}
                                    {page === 'pricing' && <DollarSign size={16} className="mr-1.5 inline-block" />}
                                    {page.charAt(0).toUpperCase() + page.slice(1)}
                                </ToggleGroupItem>
                            ))}
                        </ToggleGroup>
                    </div>
                </nav>

                {mobileMenuOpen && (
                    <div className="absolute top-20 right-4 left-4 z-50 rounded-2xl border border-border bg-background/95 px-6 py-4 shadow-lg backdrop-blur-md md:hidden">
                        <div className="flex flex-col gap-4">
                            {['features', 'dashboard', 'pricing'].map((page) => (
                                <a
                                    key={page}
                                    href={`#${page}`}
                                    className={cn(
                                        'rounded-md px-3 py-2 text-sm transition-colors',
                                        activePage === page
                                            ? 'bg-accent text-accent-foreground'
                                            : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                                    )}
                                    onClick={handleNavClick(page)}
                                >
                                    {page === 'features' && <CircleDot size={16} className="mr-1.5 inline-block" />}
                                    {page === 'dashboard' && <LayoutDashboard size={16} className="mr-1.5 inline-block" />}
                                    {page === 'pricing' && <DollarSign size={16} className="mr-1.5 inline-block" />}
                                    {page.charAt(0).toUpperCase() + page.slice(1)}
                                </a>
                            ))}

                            <div className="flex items-center justify-between px-3 py-2">
                                <span className="text-sm text-muted-foreground">Theme</span>
                                <div className="flex items-center gap-2">
                                    <Moon size={16} className={`${isDarkMode ? 'text-primary' : 'text-muted-foreground'}`} />
                                    <Switch
                                        checked={!isDarkMode}
                                        onCheckedChange={() => setIsDarkMode(!isDarkMode)}
                                        className="data-[state=checked]:bg-primary"
                                    />
                                    <Sun size={16} className={`${!isDarkMode ? 'text-primary' : 'text-muted-foreground'}`} />
                                </div>
                            </div>

                            <div className="mt-2 space-y-2 px-3">
                                {user ? (
                                    <>
                                        <a
                                            href={dashboardUrl}
                                            className="block w-full rounded-md bg-muted px-4 py-2 text-center text-sm font-medium text-foreground transition hover:bg-accent hover:text-accent-foreground"
                                        >
                                            Go to Dashboard
                                        </a>
                                        <button
                                            onClick={handleLogout}
                                            className="block w-full rounded-md bg-destructive/10 px-4 py-2 text-center text-sm font-medium text-destructive transition hover:bg-destructive hover:text-white"
                                        >
                                            Log out
                                        </button>
                                    </>
                                ) : (
                                    <a
                                        href="/login"
                                        className="block w-full rounded-md bg-muted px-4 py-2 text-center text-sm font-medium text-foreground transition hover:bg-accent hover:text-accent-foreground"
                                    >
                                        Log in
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                <div className="hidden items-center gap-4 md:flex">
                    <div className="flex items-center gap-2 rounded-full px-3 py-2">
                        <Moon size={18} className={`${isDarkMode ? 'text-primary' : 'text-muted-foreground'}`} />
                        <Switch
                            checked={!isDarkMode}
                            onCheckedChange={() => setIsDarkMode(!isDarkMode)}
                            className="data-[state=checked]:bg-primary"
                        />
                        <Sun size={18} className={`${!isDarkMode ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl">
                        {user ? (
                            <>
                                <a href={dashboardUrl} className="text-sm font-medium text-muted-foreground transition hover:text-primary">
                                    Dashboard
                                </a>
                                |
                                <button
                                    onClick={handleLogout}
                                    className="text-sm font-medium text-muted-foreground transition hover:text-destructive"
                                >
                                    Log out
                                </button>
                            </>
                        ) : (
                            <a href="/login" className="text-sm font-medium text-muted-foreground transition hover:text-primary">
                                Log in
                            </a>
                        )}
                    </div>
                </div>
            </header>
        </div>
    );
};

export default Header;
