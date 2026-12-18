import { Home, type LucideIcon, ShieldCheck, Siren } from 'lucide-react';

export type Role = 'admin' | 'staff' | 'resident';

/**
 * One look per actor so Administrator, DRRMO/Barangay Staff and Resident screens
 * are told apart at a glance. Red/amber/green are avoided: they mean flood risk.
 * Class strings are written out in full so Tailwind keeps them.
 */
export const ROLE_THEME: Record<Role, {
    label: string;
    portal: string;
    icon: LucideIcon;
    stripe: string;
    navActive: string;
    avatar: string;
    chip: string;
    banner: string;
}> = {
    admin: {
        label: 'Administrator',
        portal: 'Admin Portal',
        icon: ShieldCheck,
        stripe: 'bg-violet-500',
        navActive: 'bg-violet-600 text-white shadow-lg shadow-violet-600/30',
        avatar: 'bg-violet-600',
        chip: 'bg-violet-50 text-violet-700 ring-violet-200',
        banner: 'border-violet-200 bg-violet-50 text-violet-900',
    },
    staff: {
        label: 'DRRMO/Barangay Staff',
        portal: 'DRRMO Staff Portal',
        icon: Siren,
        stripe: 'bg-teal-500',
        navActive: 'bg-teal-600 text-white shadow-lg shadow-teal-600/30',
        avatar: 'bg-teal-600',
        chip: 'bg-teal-50 text-teal-700 ring-teal-200',
        banner: 'border-teal-200 bg-teal-50 text-teal-900',
    },
    resident: {
        label: 'Community Resident',
        portal: 'Resident Portal',
        icon: Home,
        stripe: 'bg-brand-500',
        navActive: 'bg-brand-600 text-white shadow-lg shadow-brand-600/30',
        avatar: 'bg-brand-500',
        chip: 'bg-brand-50 text-brand-700 ring-brand-200',
        banner: 'border-brand-200 bg-brand-50 text-brand-900',
    },
};

export const roleTheme = (role: string) => ROLE_THEME[role as Role] ?? ROLE_THEME.resident;
