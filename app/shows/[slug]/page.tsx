import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import RibbitFooter from '@/components/RibbitFooter';
import BackToTopButton from '@/components/BackToTopButton';
import ShowDetailClient from '@/components/ShowDetailClient';
import { showsData, getShowBySlug, getAdjacentShows } from '@/data/shows';

interface ShowPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return showsData.map((show) => ({
    slug: show.slug
  }));
}

export async function generateMetadata({ params }: ShowPageProps): Promise<Metadata> {
  const { slug } = await params;
  const show = getShowBySlug(slug);

  if (!show) {
    return {
      title: 'Show Not Found'
    };
  }

  const primaryImage =
    show.media.find((m) => m.type === 'image' && m.src)?.src || '/Loud_silence.jpg';

  return {
    title: `${show.title} (${show.date})`,
    description: show.subtitle,
    openGraph: {
      title: `${show.title} | LOUD SILENCE Live Dossier`,
      description: show.subtitle,
      images: [primaryImage]
    },
    twitter: {
      card: 'summary_large_image',
      title: `${show.title} | LOUD SILENCE`,
      description: show.subtitle,
      images: [primaryImage]
    }
  };
}

export default async function ShowDossierPage({ params }: ShowPageProps) {
  const { slug } = await params;
  const show = getShowBySlug(slug);

  if (!show) {
    notFound();
  }

  const { prev, next } = getAdjacentShows(slug);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-clip flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <ShowDetailClient show={show} prevShow={prev} nextShow={next} />
      </main>
      <BackToTopButton />
      <RibbitFooter />
    </div>
  );
}
