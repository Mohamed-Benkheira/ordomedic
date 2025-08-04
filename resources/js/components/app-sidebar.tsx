import { NavFooter } from '@/components/nav-footer';
import { NavUser } from '@/components/nav-user';
import { ScrollArea } from '@/components/ui/scroll-area';

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { type NavGroup, type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Pill } from 'lucide-react';
import AppLogo from './app-logo';

const dashboardItem: NavItem[] = [];
const footerNavItems: NavItem[] = [];

export function AppSidebar() {
    const page = usePage();

    // 🔑 THE CHANGE HERE: Use a default empty array for safety,
    // as navGroups might not be passed by ALL controllers or pages.
    const { navGroups = [] } = usePage().props as unknown as { navGroups?: NavGroup[] };

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <ScrollArea className="h-[80%] rounded-md">
                <SidebarContent>
                    {/* Always check if it's an array before mapping */}
                    {Array.isArray(navGroups) &&
                        navGroups.map((group) => (
                            <SidebarGroup key={group.title} className="px-2 py-0">
                                <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
                                <SidebarMenu>
                                    {group.items.map((item) => (
                                        <SidebarMenuItem key={item.title}>
                                            <SidebarMenuButton asChild isActive={page.url === item.href} tooltip={{ children: item.title }}>
                                                <Link
                                                    href={item.href}
                                                    prefetch
                                                    preserveState
                                                    preserveScroll
                                                    className="flex w-full items-center gap-2 overflow-hidden"
                                                >
                                                    <Pill className="h-4 w-4 shrink-0" />
                                                    <span className="block max-w-[160px] truncate overflow-hidden whitespace-nowrap">
                                                        {item.title}
                                                    </span>
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    ))}
                                </SidebarMenu>
                            </SidebarGroup>
                        ))}
                </SidebarContent>
            </ScrollArea>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
