'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Ban, Calendar, CheckCircle, Clock, FileText, Pill, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

// Sample data structure
interface Medicine {
    registrationNumber: string;
    internalCode: string;
    dci: string;
    brandName: string;
    form: string;
    dosage: string;
    packaging: string;
    country: string;
    status: string;
    registrationDate: string;
}

// Sample data for each category
const registeredMedicines: Medicine[] = [
    {
        registrationNumber: 'DZ-001-2019',
        internalCode: 'MED001',
        dci: 'Paracetamol',
        brandName: 'Doliprane',
        form: 'Comprimé',
        dosage: '500mg',
        packaging: 'Boîte de 20',
        country: 'France',
        status: 'Active',
        registrationDate: '2019-03-15',
    },
    {
        registrationNumber: 'DZ-002-2018',
        internalCode: 'MED002',
        dci: 'Amoxicilline',
        brandName: 'Clamoxyl',
        form: 'Gélule',
        dosage: '250mg',
        packaging: 'Boîte de 12',
        country: 'Allemagne',
        status: 'Active',
        registrationDate: '2018-07-22',
    },
    {
        registrationNumber: 'DZ-003-2020',
        internalCode: 'MED003',
        dci: 'Ibuprofène',
        brandName: 'Advil',
        form: 'Comprimé pelliculé',
        dosage: '400mg',
        packaging: 'Boîte de 30',
        country: 'États-Unis',
        status: 'Active',
        registrationDate: '2020-01-10',
    },
    {
        registrationNumber: 'DZ-004-2017',
        internalCode: 'MED004',
        dci: 'Oméprazole',
        brandName: 'Mopral',
        form: 'Gélule gastro-résistante',
        dosage: '20mg',
        packaging: 'Boîte de 14',
        country: 'Suède',
        status: 'Active',
        registrationDate: '2017-11-05',
    },
    {
        registrationNumber: 'DZ-005-2019',
        internalCode: 'MED005',
        dci: 'Metformine',
        brandName: 'Glucophage',
        form: 'Comprimé pelliculé',
        dosage: '850mg',
        packaging: 'Boîte de 60',
        country: 'France',
        status: 'Active',
        registrationDate: '2019-09-18',
    },
];

const withdrawnMedicines: Medicine[] = [
    {
        registrationNumber: 'DZ-W001-2015',
        internalCode: 'WMD001',
        dci: 'Ranitidine',
        brandName: 'Zantac',
        form: 'Comprimé pelliculé',
        dosage: '150mg',
        packaging: 'Boîte de 30',
        country: 'Royaume-Uni',
        status: 'Withdrawn',
        registrationDate: '2015-04-12',
    },
    {
        registrationNumber: 'DZ-W002-2016',
        internalCode: 'WMD002',
        dci: 'Valdécoxib',
        brandName: 'Bextra',
        form: 'Comprimé',
        dosage: '10mg',
        packaging: 'Boîte de 20',
        country: 'États-Unis',
        status: 'Withdrawn',
        registrationDate: '2016-02-28',
    },
    {
        registrationNumber: 'DZ-W003-2014',
        internalCode: 'WMD003',
        dci: 'Sibutramine',
        brandName: 'Reductil',
        form: 'Gélule',
        dosage: '15mg',
        packaging: 'Boîte de 28',
        country: 'Italie',
        status: 'Withdrawn',
        registrationDate: '2014-08-15',
    },
];

const nonRenewedMedicines: Medicine[] = [
    {
        registrationNumber: 'DZ-NR001-2012',
        internalCode: 'NMD001',
        dci: 'Phénylpropanolamine',
        brandName: 'Rhinadvil',
        form: 'Comprimé',
        dosage: '25mg',
        packaging: 'Boîte de 16',
        country: 'France',
        status: 'Non-Renewed',
        registrationDate: '2012-06-20',
    },
    {
        registrationNumber: 'DZ-NR002-2013',
        internalCode: 'NMD002',
        dci: 'Dextropropoxyphène',
        brandName: 'Di-Antalvic',
        form: 'Gélule',
        dosage: '65mg',
        packaging: 'Boîte de 20',
        country: 'France',
        status: 'Non-Renewed',
        registrationDate: '2013-03-10',
    },
    {
        registrationNumber: 'DZ-NR003-2011',
        internalCode: 'NMD003',
        dci: 'Buflomedil',
        brandName: 'Loftyl',
        form: 'Comprimé pelliculé',
        dosage: '300mg',
        packaging: 'Boîte de 60',
        country: 'France',
        status: 'Non-Renewed',
        registrationDate: '2011-12-05',
    },
];

const MedicineTable = ({ medicines, searchTerm }: { medicines: Medicine[]; searchTerm: string }) => {
    const filteredMedicines = useMemo(() => {
        if (!searchTerm) return medicines;
        return medicines.filter(
            (medicine) =>
                medicine.dci.toLowerCase().includes(searchTerm.toLowerCase()) || medicine.brandName.toLowerCase().includes(searchTerm.toLowerCase()),
        );
    }, [medicines, searchTerm]);

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'Active':
                return (
                    <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-900 dark:text-emerald-300 dark:hover:bg-emerald-900">
                        Active
                    </Badge>
                );
            case 'Withdrawn':
                return (
                    <Badge className="bg-rose-100 text-rose-800 hover:bg-rose-100 dark:bg-rose-900 dark:text-rose-300 dark:hover:bg-rose-900">
                        Withdrawn
                    </Badge>
                );
            case 'Non-Renewed':
                return (
                    <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 dark:bg-amber-900 dark:text-amber-300 dark:hover:bg-amber-900">
                        Non-Renewed
                    </Badge>
                );
            default:
                return (
                    <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-700">
                        {status}
                    </Badge>
                );
        }
    };

    return (
        <ScrollArea className="h-[60vh] w-full rounded-md border dark:border-gray-700">
            <div className="p-4">
                <div className="grid gap-4">
                    {filteredMedicines.map((medicine, index) => (
                        <Card key={index} className="transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:shadow-lg">
                            <CardHeader className="pb-3">
                                <div className="flex items-start justify-between">
                                    <div className="space-y-1">
                                        <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-50">{medicine.brandName}</CardTitle>
                                        <CardDescription className="text-sm text-gray-600 dark:text-gray-400">DCI: {medicine.dci}</CardDescription>
                                    </div>
                                    {getStatusBadge(medicine.status)}
                                </div>
                            </CardHeader>
                            <CardContent className="pt-0">
                                <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2 lg:grid-cols-3">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <FileText className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                                            <span className="font-medium text-gray-900 dark:text-gray-50">N° Enregistrement:</span>
                                        </div>
                                        <p className="ml-6 text-gray-600 dark:text-gray-400">{medicine.registrationNumber}</p>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <Pill className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                                            <span className="font-medium text-gray-900 dark:text-gray-50">Forme & Dosage:</span>
                                        </div>
                                        <p className="ml-6 text-gray-600 dark:text-gray-400">
                                            {medicine.form} - {medicine.dosage}
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                                            <span className="font-medium text-gray-900 dark:text-gray-50">Date d'enregistrement:</span>
                                        </div>
                                        <p className="ml-6 text-gray-600 dark:text-gray-400">
                                            {new Date(medicine.registrationDate).toLocaleDateString('fr-FR')}
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <span className="font-medium text-gray-900 dark:text-gray-50">Code interne:</span>
                                        <p className="text-gray-600 dark:text-gray-400">{medicine.internalCode}</p>
                                    </div>

                                    <div className="space-y-2">
                                        <span className="font-medium text-gray-900 dark:text-gray-50">Conditionnement:</span>
                                        <p className="text-gray-600 dark:text-gray-400">{medicine.packaging}</p>
                                    </div>

                                    <div className="space-y-2">
                                        <span className="font-medium text-gray-900 dark:text-gray-50">Pays:</span>
                                        <p className="text-gray-600 dark:text-gray-400">{medicine.country}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {filteredMedicines.length === 0 && (
                    <div className="py-8 text-center text-gray-500 dark:text-gray-400">
                        <p>Aucun médicament trouvé pour "{searchTerm}"</p>
                    </div>
                )}
            </div>
        </ScrollArea>
    );
};

export default function MedicineSearchDialog() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                    <Pill className="h-4 w-4 text-primary" />
                    <span>Les Médicaments</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="flex h-[90vh] flex-col p-0 sm:max-w-[800px]">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle>Rechercher des médicaments</DialogTitle>
                    <DialogDescription>Recherchez par DCI (Dénomination Commune Internationale) ou nom de marque.</DialogDescription>
                    <div className="relative pt-4">
                        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
                        <Input
                            placeholder="Rechercher par DCI ou nom de marque..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="h-12 pl-10 text-base dark:border-gray-700 dark:bg-gray-950 dark:text-gray-50 dark:placeholder-gray-500"
                        />
                    </div>
                </DialogHeader>
                <div className="flex-1 overflow-hidden p-6 pt-0">
                    <Tabs defaultValue="registered" className="flex h-full w-full flex-col">
                        <TabsList className="mb-6 grid w-full grid-cols-3 dark:bg-gray-800 dark:text-gray-400">
                            <TabsTrigger
                                value="registered"
                                className="flex items-center gap-2 dark:data-[state=active]:bg-gray-950 dark:data-[state=active]:text-emerald-400 dark:data-[state=active]:shadow-sm"
                            >
                                <CheckCircle className="h-4 w-4" />
                                Enregistrés
                            </TabsTrigger>
                            <TabsTrigger
                                value="withdrawn"
                                className="flex items-center gap-2 dark:data-[state=active]:bg-gray-950 dark:data-[state=active]:text-rose-400 dark:data-[state=active]:shadow-sm"
                            >
                                <Ban className="h-4 w-4" />
                                Retirés
                            </TabsTrigger>
                            <TabsTrigger
                                value="non-renewed"
                                className="flex items-center gap-2 dark:data-[state=active]:bg-gray-950 dark:data-[state=active]:text-amber-400 dark:data-[state=active]:shadow-sm"
                            >
                                <Clock className="h-4 w-4" />
                                Non-Renouvelés
                            </TabsTrigger>
                        </TabsList>
                        <TabsContent value="registered" className="mt-0 flex-1 overflow-auto">
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Médicaments Enregistrés</h3>
                                <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-900 dark:text-emerald-300">
                                    {
                                        registeredMedicines.filter(
                                            (med) =>
                                                !searchTerm ||
                                                med.dci.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                                med.brandName.toLowerCase().includes(searchTerm.toLowerCase()),
                                        ).length
                                    }{' '}
                                    résultats
                                </Badge>
                            </div>
                            <MedicineTable medicines={registeredMedicines} searchTerm={searchTerm} />
                        </TabsContent>

                        <TabsContent value="withdrawn" className="mt-0 flex-1 overflow-auto">
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Médicaments Retirés</h3>
                                <Badge className="border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-900 dark:text-rose-300">
                                    {
                                        withdrawnMedicines.filter(
                                            (med) =>
                                                !searchTerm ||
                                                med.dci.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                                med.brandName.toLowerCase().includes(searchTerm.toLowerCase()),
                                        ).length
                                    }{' '}
                                    résultats
                                </Badge>
                            </div>
                            <MedicineTable medicines={withdrawnMedicines} searchTerm={searchTerm} />
                        </TabsContent>

                        <TabsContent value="non-renewed" className="mt-0 flex-1 overflow-auto">
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Médicaments Non-Renouvelés</h3>
                                <Badge className="border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-900 dark:text-amber-300">
                                    {
                                        nonRenewedMedicines.filter(
                                            (med) =>
                                                !searchTerm ||
                                                med.dci.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                                med.brandName.toLowerCase().includes(searchTerm.toLowerCase()),
                                        ).length
                                    }{' '}
                                    résultats
                                </Badge>
                            </div>
                            <MedicineTable medicines={nonRenewedMedicines} searchTerm={searchTerm} />
                        </TabsContent>
                    </Tabs>
                </div>
            </DialogContent>
        </Dialog>
    );
}
