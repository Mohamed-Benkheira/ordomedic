import { LucideIcon } from 'lucide-react';
import type { Config } from 'ziggy-js';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface Medicine {
    id: number;
    name: string;
}

export interface MedicineGroup {
    id: number;
    note?: string;
    medicines: Medicine[];
}

export interface Prescription {
    id: number;
    illness: string;
    category: string;
    more_info?: string;
    medicineGroups: {
        id: number;
        note?: string;
        medicines: {
            id: number;
            dosage_mg?: string;
            form?: string;
            frequency?: string;
            duration?: string;
            quantity?: string;
            route_of_administration?: string;
            more_info?: string;
            medicine: Medicine;
        }[];
    }[];
}
export type User = {
    id: number;
    name: string;
    user_name: string;
    email: string;
    role: 'admin' | 'client';
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
};

export type PageProps = {
    auth: {
        user: User | null;
    };
};
