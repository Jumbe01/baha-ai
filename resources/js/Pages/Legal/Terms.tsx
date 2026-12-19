import Logo from '@/Components/Logo';
import { Head, Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

function Section({ id, title, children }: PropsWithChildren<{ id?: string; title: string }>) {
    return (
        <section id={id} className="space-y-3">
            <h2 className="font-display text-xl font-bold text-navy-900">{title}</h2>
            {children}
        </section>
    );
}

function List({ items }: { items: string[] }) {
    return (
        <ul className="list-disc space-y-1.5 pl-5">
            {items.map((i) => (
                <li key={i}>{i}</li>
            ))}
        </ul>
    );
}

export default function Terms() {
    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10">
            <Head title="Terms and Privacy" />
            <div className="mx-auto max-w-3xl">
                <Link href="/" className="inline-block">
                    <Logo variant="dark" />
                </Link>

                <div className="mt-8 space-y-8 rounded-3xl bg-white px-6 py-8 text-sm leading-relaxed text-slate-600 shadow-xl sm:px-10">
                    <div>
                        <h1 className="font-display text-3xl font-bold text-navy-900">Terms and Privacy</h1>
                        <p className="mt-1 text-slate-500">Last updated December 2026</p>
                    </div>

                    <Section id="terms" title="Terms and Conditions">
                        <p>
                            BahaAI is a flood early-warning service for the Municipality of Consolacion, Cebu. By creating an
                            account, you agree to these terms.
                        </p>
                        <List
                            items={[
                                'BahaAI is a decision-support tool. Water levels, forecasts, and alerts can be late or wrong. Always follow the instructions of the MDRRMO, your barangay officials, and PAGASA.',
                                'In an emergency, call 911. Do not wait for a BahaAI alert.',
                                'Give true details, especially your barangay, so that you receive the right alerts.',
                                'Send flood reports only about flooding you have actually seen. False reports take responders away from real ones.',
                                'Keep your password private. You are responsible for what is done with your account.',
                                'Do not try to access pages or data that your role does not allow, or interfere with the sensors or the service.',
                            ]}
                        />
                    </Section>

                    <Section id="privacy" title="Privacy Policy">
                        <p>
                            BahaAI handles personal data in line with Republic Act No. 10173, the Data Privacy Act of 2012.
                        </p>
                        <h3 className="font-semibold text-navy-900">What we collect</h3>
                        <List
                            items={[
                                'Your name, email address, and, if you give them, your mobile number and bario',
                                'Your barangay, and your GPS location if you allow it',
                                'Your flood reports, with your location if you attach it',
                                'A record of the alerts sent to you and whether you read them',
                            ]}
                        />
                        <h3 className="font-semibold text-navy-900">How we use it</h3>
                        <List
                            items={[
                                'Your barangay and location are used to send you the right flood alerts and to find your nearest evacuation center.',
                                'Your email address and mobile number are used for verification codes, password resets, and flood alerts.',
                                'Your flood reports are seen by DRRMO and barangay staff so that they can respond.',
                                'Staff and administrators can see who received an alert. Other residents cannot.',
                            ]}
                        />
                        <h3 className="font-semibold text-navy-900">How we protect it</h3>
                        <List
                            items={[
                                'Passwords are stored in a hashed form that nobody can read.',
                                'Each role opens only the pages it is allowed to, and changes to records are written to an audit log.',
                                'The service is reached over HTTPS.',
                            ]}
                        />
                        <h3 className="font-semibold text-navy-900">Your rights</h3>
                        <p>
                            You can see and correct your details under Profile &amp; Settings at any time, and delete your
                            account there. For questions about your data, email alertsbahaai@gmail.com. You may also
                            complain to the National Privacy Commission.
                        </p>
                    </Section>
                </div>
            </div>
        </div>
    );
}
