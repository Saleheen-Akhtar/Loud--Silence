export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-black text-white px-4 md:px-8 py-24">
            <div className="max-w-4xl mx-auto space-y-8">
                <h1 className="font-oswald text-5xl md:text-6xl uppercase">Privacy Policy</h1>
                <p className="text-neutral-300 leading-relaxed">
                    We only collect contact details you submit through booking/demo forms so we can respond to inquiries.
                    We do not sell your personal information.
                </p>
                <section className="space-y-3">
                    <h2 className="font-oswald text-2xl uppercase">What We Collect</h2>
                    <ul className="list-disc list-inside text-neutral-400 space-y-1">
                        <li>Name and email address</li>
                        <li>Submission details (booking/demo messages)</li>
                        <li>Basic anti-abuse metadata (IP for rate-limiting and security)</li>
                    </ul>
                </section>
                <section className="space-y-3">
                    <h2 className="font-oswald text-2xl uppercase">Contact</h2>
                    <p className="text-neutral-400">For privacy requests, email us through the contact form on this site.</p>
                </section>
            </div>
        </main>
    );
}
