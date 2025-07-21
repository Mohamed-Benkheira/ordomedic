import { PrescriptionDetail } from '@/components/prescription-details';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem, Prescription } from '@/types';
import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Dashboard', href: '/dashboard' }];

export default function Dashboard() {
    const {
        prescriptions = [],
        selectedPrescription,
        selectedPrescriptionId,
    } = usePage().props as {
        prescriptions?: Prescription[];
        selectedPrescription?: Prescription;
        selectedPrescriptionId?: number | null;
    };

    const [currentPrescription, setCurrentPrescription] = useState<Prescription | null>(selectedPrescription ?? null);

    useEffect(() => {
        if (selectedPrescription) {
            setCurrentPrescription(selectedPrescription);
        }
    }, [selectedPrescription]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-6">
                {currentPrescription ? (
                    <PrescriptionDetail key={currentPrescription.id} prescription={currentPrescription} />
                ) : (
                    <p className="text-muted-foreground">Choose a prescription from the sidebar.</p>
                )}
            </div>
        </AppLayout>
    );
}
