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
export interface SearchResult {
    id: number | string; // Unique ID for the item, could be composite
    type: 'Prescription' | 'Medicine'; // Type of the result
    title: string; // Main display title (e.g., Prescription illness, Medicine name)
    description?: string; // Optional subtitle/description (e.g., Prescription category, Medicine substance)
    link: string; // The URL to navigate to
    prescription_title?: string; // For Medicine results: the title of the parent prescription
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
export interface Medicine {
    id: number;
    name?: string;
    substance?: string;
    form?: string;
    route?: string;
    dosage?: string;
    packaging?: string;
    manufacturer?: string;
    country_of_origin?: string;
    is_user_created?: boolean;
    created_by?: number;
    is_verified?: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface PrescriptionMedicine {
    id: number;
    medicine_id: number;
    name?: string;
    substance?: string;
    form?: string;
    dosage?: string;
    packaging?: string;
    route?: string;
    frequency?: string;
    duration?: string;
    quantity?: string;
    more_info?: string;
    medicine: Medicine; // This is the actual related medicine info
}

export interface MedicineGroup {
    id: number;
    note?: string;
    medicines: PrescriptionMedicine[]; // This is the pivot model instances
}

export interface Prescription {
    id: number;
    illness: string;
    category: string;
    more_info?: string;
    user_id?: number;
    created_at?: string;
    updated_at?: string;
    medicineGroups: MedicineGroup[];
}

export type User = {
    id: number;
    name: string;
    user_name?: string;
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
