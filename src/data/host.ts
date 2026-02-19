import { Host } from '@/types';

export const host: Host = {
  name: 'Alex Morgan',
  role: 'Host & Creator',
  photoUrl: '/images/placeholder-artwork.webp',
  bio: `Alex Morgan is a software engineer, writer, and recovering framework maximalist with over a decade of experience building products across startups, scale-ups, and large tech companies. After years of noticing that the most interesting conversations about technology happened in hallways and after-conference dinners — never on stage — Alex started The Stack to bring those conversations to everyone.\n\nBefore podcasting, Alex led frontend platform teams, contributed to several open source projects, and wrote extensively about developer experience and web performance. That background shapes the show's focus on practical wisdom over hype: understanding not just what technologies do, but why they exist, what problems they solve, and what trade-offs they carry.\n\nWhen not recording, Alex spends time hiking in the Pacific Northwest, reading about the history of computing, and convincing friends that Rust is actually approachable if you give it a real chance.`,
  socialLinks: [
    {
      platform: 'Twitter / X',
      url: 'https://twitter.com/thestack_pod',
      icon: 'twitter',
    },
    {
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/alexmorgan-thestack',
      icon: 'linkedin',
    },
    {
      platform: 'Spotify',
      url: 'https://open.spotify.com/show/thestack',
      icon: 'spotify',
    },
    {
      platform: 'Apple Podcasts',
      url: 'https://podcasts.apple.com/podcast/the-stack',
      icon: 'apple',
    },
    {
      platform: 'GitHub',
      url: 'https://github.com/thestack-pod',
      icon: 'github',
    },
    {
      platform: 'RSS Feed',
      url: '/feed.xml',
      icon: 'rss',
    },
  ],
};
