import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FloodMap from '@/Components/Map/FloodMap';
import InfoBanner from '@/Components/InfoBanner';
import PageHeader from '@/Components/PageHeader';
import SectionCard from '@/Components/SectionCard';
import { cn } from '@/lib/utils';
import { Head } from '@inertiajs/react';
import { Clock } from 'lucide-react';

interface Props {
    center: { lat: number; lng: number };
}

const LEGEND = [
    ['Safe Zone', 'bg-emerald-500'],
    ['Warning Zone', 'bg-amber-400'],
    ['Critical Zone', 'bg-red-500'],
];

export default function MapIndex({ center }: Props) {
    return (
        <AuthenticatedLayout>
            <Head title="Flood Map" />

            <PageHeader
                title="GIS Mapping & Flood Visualization"
                subtitle="Flood zones colored by their current risk, and every water level sensor."
                actions={
                    <span className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
                        <Clock className="h-4 w-4 text-brand-500" />
                        {new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                }
            />

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <div className="relative h-[560px] overflow-hidden rounded-2xl border border-slate-200">
                        <FloodMap center={center} geojsonUrl="/api/map/geojson" sensorsUrl="/api/map/sensors" />
                    </div>
                </div>

                <div className="space-y-6">
                    <SectionCard title="Map Legend">
                        <div className="grid grid-cols-2 gap-2.5">
                            {LEGEND.map(([label, color]) => (
                                <div key={label} className="flex items-center gap-2 text-sm text-slate-600">
                                    <span className={cn('h-3 w-3 shrink-0 rounded-full', color)} />
                                    {label}
                                </div>
                            ))}
                            <div className="col-span-2 flex items-center gap-2 text-sm text-slate-600">
                                <span className="h-3 w-3 shrink-0 rounded-full bg-slate-400 ring-2 ring-white ring-offset-1 ring-offset-slate-300" />
                                Water Level Sensor (colored by its status; click for its reading)
                            </div>
                        </div>
                    </SectionCard>
                </div>
            </div>

            <InfoBanner trailing={`Last updated: ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}>
                This map shows the flood zones and sensors as they were when the page opened. Refresh the page to see the latest readings.
            </InfoBanner>
        </AuthenticatedLayout>
    );
}
