import '../styles/globals.css';
import SmoothScroll from './providers/SmoothScroll';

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
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}