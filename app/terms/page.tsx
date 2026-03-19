export default function TermsPage() {
    return (
        <main className="min-h-screen bg-black text-white px-4 md:px-8 py-24">
            <div className="max-w-4xl mx-auto space-y-8">
                <h1 className="font-oswald text-5xl md:text-6xl uppercase">Terms of Use</h1>
                <p className="text-neutral-300 leading-relaxed">
                    By using this website, you agree to use it lawfully and not abuse form submissions, automated bots,
                    or any security controls in place.
                </p>
                <section className="space-y-3">
                    <h2 className="font-oswald text-2xl uppercase">Acceptable Use</h2>
                    <ul className="list-disc list-inside text-neutral-400 space-y-1">
                        <li>No spam or malicious content in forms</li>
                        <li>No attempts to disrupt or overload the site</li>
                        <li>Respect intellectual property on all media and branding assets</li>
                    </ul>
                </section>
                <section className="space-y-3">
                    <h2 className="font-oswald text-2xl uppercase">Changes</h2>
                    <p className="text-neutral-400">These terms may be updated from time to time without prior notice.</p>
                </section>
            </div>
        </main>
    );
}
