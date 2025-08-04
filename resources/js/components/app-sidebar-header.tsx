import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';

// Import your GlobalCommandSearch component
import GlobalCommandSearch from '@/components/global-command-search'; // <-- ADD THIS LINE
import MedicineInsightsDialog from '@/components/medicine-intelligence';

export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItemType[] }) {
    return (
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>

            {/* NEW: Place GlobalCommandSearch component here, pushed to the right */}
            <div className="flex w-full flex-grow items-center justify-center">
                <GlobalCommandSearch />
            </div>
            <MedicineInsightsDialog />
        </header>
    );
}
