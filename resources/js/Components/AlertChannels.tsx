import SectionCard from '@/Components/SectionCard';
import { Link, usePage } from '@inertiajs/react';
import { Bell, Mail, MessageSquare, Smartphone } from 'lucide-react';

type Prefs = { sms?: boolean; email?: boolean; push?: boolean };

/** The signed-in user's own alert channels, from Profile & Settings. */
export default function AlertChannels() {
    const { auth } = usePage().props as unknown as {
        auth: { user: { mobile?: string | null; notification_preference?: Prefs | null } };
    };
    // Same defaults as NotificationDispatcher when nothing was saved.
    const prefs = auth.user.notification_preference ?? { sms: true, email: true, push: false };

    const channels = [
        { icon: Bell, label: 'In-App', state: 'On' },
        { icon: MessageSquare, label: 'SMS', state: !prefs.sms ? 'Off' : auth.user.mobile ? 'On' : 'No mobile number' },
        { icon: Smartphone, label: 'Push', state: prefs.push ? 'On' : 'Off' },
        { icon: Mail, label: 'Email', state: prefs.email ? 'On' : 'Off' },
    ];

    return (
        <SectionCard title="Your Alert Channels">
            <div className="grid grid-cols-2 gap-3">
                {channels.map((c) => (
                    <div key={c.label} className="rounded-xl border border-slate-200 p-3 text-center">
                        <c.icon className="mx-auto h-5 w-5 text-brand-500" />
                        <p className="mt-1 text-sm font-semibold text-navy-900">{c.label}</p>
                        <p className={c.state === 'On' ? 'text-xs text-emerald-600' : 'text-xs text-slate-400'}>{c.state}</p>
                    </div>
                ))}
            </div>
            <Link href={route('profile.edit')} className="mt-4 block text-center text-sm font-semibold text-brand-600 hover:text-brand-700">
                Manage alert settings →
            </Link>
        </SectionCard>
    );
}
