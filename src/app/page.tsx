import { episodes } from '@/data/episodes';
import Hero from '@/components/home/Hero';
import PodcastIntro from '@/components/home/PodcastIntro';

export default function HomePage() {
  const featured = episodes.find((ep) => ep.isFeatured);

  if (!featured) {
    return <div>No featured episode found.</div>;
  }

  return (
    <>
      <Hero episode={featured} />
      <PodcastIntro />
    </>
  );
}
