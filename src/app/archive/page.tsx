import type { Metadata } from 'next';
import Archive from '../components/Archive/Archive';

export const metadata: Metadata = {
  title: 'All projects | Prince Kyei',
  description: 'Every project by Prince Kyei, with live sites and source code.',
  openGraph: {
    title: 'All projects | Prince Kyei',
    description: 'Every project by Prince Kyei, with live sites and source code.',
    url: '/archive',
    siteName: 'Prince Kyei Portfolio',
    type: 'website',
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630 }],
  },
};

export default function ArchivePage() {
  return (
    <main id="main">
      <Archive />
    </main>
  );
}
