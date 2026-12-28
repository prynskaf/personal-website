import type { Metadata } from 'next';
import Archive from '../components/Archive/Archive';

export const metadata: Metadata = {
  title: 'All projects | Prince Kyei',
  description: 'Every project by Prince Kyei, with live sites and source code.',
};

export default function ArchivePage() {
  return (
    <main id="main">
      <Archive />
    </main>
  );
}
