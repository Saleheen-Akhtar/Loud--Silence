import '../styles/globals.css';
import ClientLayout from '../components/ClientLayout';

export const metadata = {
  title: 'LOUD SILENCE - Life is a free style',
  description: 'Official portfolio of Loud Silence - Hip-hop artist, multilingual freestyler, and trap-metal visionary.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-inter">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
