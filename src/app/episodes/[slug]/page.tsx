import { notFound } from 'next/navigation';
import { episodes } from '@/data/episodes';
import EpisodeDetail from '@/components/episodes/EpisodeDetail';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return episodes.map((ep) => ({ slug: ep.slug }));
}

export function generateMetadata({ params }: Props) {
  const episode = episodes.find((ep) => ep.slug === params.slug);
  if (!episode) return {};
  return {
    title: `${episode.title} — The Stack`,
    description: episode.shortDescription,
  };
}

export default function EpisodeDetailPage({ params }: Props) {
  const episode = episodes.find((ep) => ep.slug === params.slug);

  if (!episode) {
    notFound();
  }

  return <EpisodeDetail episode={episode} />;
}
