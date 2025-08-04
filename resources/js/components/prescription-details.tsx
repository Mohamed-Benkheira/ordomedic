'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { Prescription } from '@/types';
import { InfoIcon } from 'lucide-react';
import { useState } from 'react';

interface PrescriptionDetailProps {
    prescription: Prescription;
}

export function PrescriptionDetail({ prescription }: PrescriptionDetailProps) {
    const [largeFont, setLargeFont] = useState(false);

    return (
        <div className="space-y-6">
            {/* Header */}
            <Card>
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div className="space-y-2">
                            <CardTitle className="text-2xl">{prescription.illness}</CardTitle>
                            <CardDescription>
                                <Badge variant="outline" className="mr-2">
                                    {prescription.category}
                                </Badge>
                                Prescription ID: #{prescription.id}
                            </CardDescription>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => setLargeFont(!largeFont)}>
                            {largeFont ? 'Normal Font' : 'Large Font'}
                        </Button>
                    </div>

                    {prescription.more_info && (
                        <>
                            <Separator className="my-4" />
                            <div className="flex gap-2">
                                <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                                <p className="text-sm leading-relaxed text-muted-foreground">{prescription.more_info}</p>
                            </div>
                        </>
                    )}
                </CardHeader>
            </Card>

            {/* Medications */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold">Medications</h2>

                <div className="space-y-4">
                    {prescription.medicineGroups.map((group) => (
                        <Card key={group.id}>
                            <CardContent className="space-y-4">
                                {group.medicines.map((medicine, medicineIndex) => (
                                    <div key={medicine.id} className="space-y-1">
                                        {medicineIndex > 0 && (
                                            <div className="flex items-center justify-start text-sm font-semibold text-red-800">
                                                <span className="px-2">OU</span>
                                                <Separator className="flex-1" />
                                            </div>
                                        )}
                                        <div className={largeFont ? 'text-lg leading-relaxed normal-case' : 'text-base leading-relaxed normal-case'}>
                                            <span className="pr-1 font-semibold">{medicine.name}: </span>
                                            {medicine.dosage && <span> {medicine.dosage}</span>}
                                            {medicine.substance && <span> {medicine.substance}</span>}
                                            {medicine.packaging && <span> {medicine.packaging}</span>}
                                            {medicine.form && <span> {medicine.form}</span>}
                                            {medicine.route && <span> {medicine.route}</span>}
                                            {medicine.frequency && <span> {medicine.frequency}</span>}
                                            {medicine.duration && <span> - {medicine.duration}</span>}
                                            {medicine.quantity && <span> (Qty: {medicine.quantity})</span>}
                                        </div>
                                        {medicine.more_info && <p className="ml-2 text-sm text-muted-foreground">{medicine.more_info}</p>}
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
