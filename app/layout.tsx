import '../styles/globals.css';
import SmoothScrollProvider from '../components/SmoothScrollProvider';

export const metadata = {
  title: 'LOUD SILENCE - Life is a free style',
  description: 'Official portfolio of Loud Silence - Hip-hop artist, multilingual freestyler, and trap-metal visionary.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-inter">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}