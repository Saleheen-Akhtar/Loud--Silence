'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import ConstellationBackground from './ConstellationBackground';

export default function RibbitContact() {
    const [activeTab, setActiveTab] = useState<'booking' | 'demo'>('booking');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('Transmission Failed. Check your connection.');

    // State for all forms (shared state for simplicity)
    const [formData, setFormData] = useState({
        name: '',
        artistName: '',
        email: '',
        organization: '',
        eventType: '',
        eventDate: '',
        budget: '',
        details: '',
        subject: '',
        message: '',
        link: '',
        description: '',
        honeypot: '',
        captchaToken: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMessage('Transmission Failed. Check your connection.');

        const captchaInput = document.querySelector<HTMLInputElement>('input[name="captchaToken"]');
        const captchaToken = captchaInput?.value || formData.captchaToken || '';
        let payload = {};
        if (activeTab === 'booking') {
            payload = {
                type: 'booking',
                data: {
                    name: formData.name,
                    email: formData.email,
                    organization: formData.organization,
                    eventType: formData.eventType,
                    eventDate: formData.eventDate,
                    budget: formData.budget,
                    details: formData.details
                },
                honeypot: formData.honeypot,
                captchaToken
            };
        } else if (activeTab === 'demo') {
            payload = {
                type: 'demo',
                data: {
                    artistName: formData.artistName,
                    email: formData.email,
                    link: formData.link,
                    description: formData.description
                },
                honeypot: formData.honeypot,
                captchaToken
            };
        }

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                setStatus('success');
                // Clear form
                setFormData({
                    name: '', artistName: '', email: '', organization: '', eventType: '', eventDate: '', budget: '', details: '', subject: '', message: '', link: '', description: '', honeypot: '', captchaToken: ''
                });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                const errData = (await res.json().catch(() => null)) as { message?: string } | null;
                setErrorMessage(errData?.message || 'Transmission Failed. Check your inputs and try again.');
                setStatus('error');
            }
        } catch (error) {
            console.error(error);
            setErrorMessage('Transmission Failed. Check your connection.');
            setStatus('error');
        }
    };

    return (
        <section className="relative py-24 md:py-32 bg-neutral-950 text-white px-4 md:px-8 overflow-hidden" id="contact">
            <ConstellationBackground />

            <div className="relative z-10 max-w-4xl mx-auto">

                {/* Header & Toggle */}
                <div className="flex flex-col items-center text-center mb-16">
                    <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase mb-8">
                        Let&apos;s Make <span className="text-red-600">Noise</span>
                    </h2>

                    {/* Cosmic Marquee */}
                    <div className="w-full overflow-hidden mb-12 opacity-50">
                        <motion.div
                            className="flex whitespace-nowrap font-oswald text-lg tracking-[0.2em] uppercase text-neutral-500"
                            animate={{ x: [0, -1000] }}
                            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                        >
                            {Array(10).fill("Send Demos • Join The Frequency • Loud Silence • ").map((text, i) => (
                                <span key={i} className="mr-4">{text}</span>
                            ))}
                        </motion.div>
                    </div>

                    <div className="inline-flex flex-wrap justify-center gap-2 bg-neutral-900 p-2 rounded-3xl md:rounded-full">
                        <button
                            onClick={() => { setActiveTab('booking'); setStatus('idle'); }}
                            className={`px-6 md:px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 ${
                                activeTab === 'booking' ? 'bg-red-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'
                            }`}
                        >
                            Bookings
                        </button>
                        <button
                            onClick={() => { setActiveTab('demo'); setStatus('idle'); }}
                            className={`px-6 md:px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 ${
                                activeTab === 'demo' ? 'bg-red-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'
                            }`}
                        >
                            Send Demos
                        </button>
                    </div>
                </div>

                {/* Feedback Message */}
                <AnimatePresence>
                    {status === 'success' && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                            className="mb-8 p-4 bg-green-900/20 border border-green-500/50 text-green-400 text-center rounded-xl font-mono uppercase tracking-widest"
                        >
                            Transmission Received. We will be in touch.
                        </motion.div>
                    )}
                    {status === 'error' && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                            className="mb-8 p-4 bg-red-900/20 border border-red-500/50 text-red-400 text-center rounded-xl font-mono uppercase tracking-widest"
                        >
                            {errorMessage}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Forms */}
                <div className="bg-neutral-900/50 p-8 md:p-12 rounded-3xl border border-white/5">
                    <AnimatePresence mode="wait">
                        {activeTab === 'booking' ? (
                            <motion.form
                                key="booking"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-8"
                                onSubmit={handleSubmit}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputGroup label="Your Name" name="name" value={formData.name} onChange={handleChange} placeholder="What do we call you?" />
                                    <InputGroup label="Email Address" name="email" value={formData.email} onChange={handleChange} placeholder="Where can we reach you?" type="email" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputGroup label="Company / Organization" name="organization" value={formData.organization} onChange={handleChange} placeholder="Who are you representing?" />
                                    <SelectGroup label="Event Type" name="eventType" value={formData.eventType} onChange={handleChange} options={["Concert / Festival", "Private Event", "Club Show", "Corporate", "Other"]} />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputGroup label="Event Date" name="eventDate" value={formData.eventDate} onChange={handleChange} placeholder="When is it happening?" type="date" />
                                    <SelectGroup label="Budget Range" name="budget" value={formData.budget} onChange={handleChange} options={["₹10k - ₹50k", "₹50k - ₹1L", "₹1L - ₹2L", "₹2L+", "Undisclosed"]} />
                                </div>
                                <InputGroup label="Event Details" name="details" value={formData.details} onChange={handleChange} placeholder="Tell us more about the vibe, venue, and expectations..." textarea />

                                <BotTrapFields
                                    formKey="booking"
                                    honeypot={formData.honeypot}
                                    captchaToken={formData.captchaToken}
                                    onChange={handleChange}
                                />

                                <div className="pt-4">
                                    <button type="submit" disabled={status === 'submitting'} className="w-full bg-white text-black font-oswald uppercase text-xl py-4 rounded-xl hover:bg-red-600 hover:text-white transition-colors duration-300 font-bold tracking-wider disabled:opacity-50">
                                        {status === 'submitting' ? 'Sending...' : 'Send Booking Request'}
                                    </button>
                                </div>
                            </motion.form>
                        ) : (
                            <motion.form
                                key="demo"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-8"
                                onSubmit={handleSubmit}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputGroup label="Artist / Producer Name" name="artistName" value={formData.artistName} onChange={handleChange} placeholder="What do you go by?" />
                                    <InputGroup label="Email Address" name="email" value={formData.email} onChange={handleChange} placeholder="Where can we reach you?" type="email" />
                                </div>
                                <InputGroup label="Link to Work" name="link" value={formData.link} onChange={handleChange} placeholder="SoundCloud, Google Drive, or Dropbox link..." />
                                <InputGroup label="Description" name="description" value={formData.description} onChange={handleChange} placeholder="Tell us about the vibe / what you're looking for..." textarea />

                                <BotTrapFields
                                    formKey="demo"
                                    honeypot={formData.honeypot}
                                    captchaToken={formData.captchaToken}
                                    onChange={handleChange}
                                />

                                <div className="pt-4">
                                    <button type="submit" disabled={status === 'submitting'} className="w-full bg-white text-black font-oswald uppercase text-xl py-4 rounded-xl hover:bg-red-600 hover:text-white transition-colors duration-300 font-bold tracking-wider disabled:opacity-50">
                                        {status === 'submitting' ? 'Transmitting...' : 'Submit Demo'}
                                    </button>
                                </div>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

interface InputGroupProps {
    label: string;
    placeholder: string;
    type?: string;
    textarea?: boolean;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    required?: boolean;
}

function InputGroup({ label, placeholder, type = "text", textarea = false, name, value, onChange, required = true }: InputGroupProps) {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-mono text-neutral-400 uppercase tracking-wider">{label}</label>
            {textarea ? (
                <textarea
                    name={name}
                    value={value}
                    onChange={onChange}
                    rows={4}
                    placeholder={placeholder}
                    className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-3 text-lg text-white outline-none transition-colors placeholder:text-neutral-700 resize-none"
                    required={required}
                />
            ) : (
                <input
                    name={name}
                    value={value}
                    onChange={onChange}
                    type={type}
                    placeholder={placeholder}
                    className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-3 text-lg text-white outline-none transition-colors placeholder:text-neutral-700"
                    required={required}
                />
            )}
        </div>
    );
}

function BotTrapFields({
    formKey,
    honeypot,
    captchaToken,
    onChange,
}: {
    formKey: string;
    honeypot: string;
    captchaToken: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
    return (
        <div className="sr-only" aria-hidden="true">
            <label htmlFor={`honeypot-${formKey}`}>Leave this field empty</label>
            <input
                id={`honeypot-${formKey}`}
                type="text"
                name="honeypot"
                value={honeypot}
                onChange={onChange}
                tabIndex={-1}
                autoComplete="off"
            />
            <input type="hidden" name="captchaToken" value={captchaToken} onChange={onChange} />
        </div>
    );
}

interface SelectGroupProps {
    label: string;
    options: string[];
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

function SelectGroup({ label, options, name, value, onChange }: SelectGroupProps) {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-mono text-neutral-400 uppercase tracking-wider">{label}</label>
            <div className="relative">
                <select
                    name={name}
                    value={value}
                    onChange={onChange}
                    className="w-full bg-transparent border-b border-neutral-700 focus:border-red-600 py-3 text-lg text-white outline-none transition-colors appearance-none cursor-pointer"
                    required
                >
                    <option value="" disabled>Select an option</option>
                    {options.map(opt => (
                        <option key={opt} value={opt} className="bg-neutral-900 text-white">{opt}</option>
                    ))}
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500">
                    ▼
                </div>
            </div>
        </div>
    );
}
