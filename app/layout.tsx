import type { Metadata } from 'next';

import './globals.css';
import './footer.css';

import { fontVariables } from '@/app/_landing/fonts';
import Analytics from '@/components/shared/Analytics';
import FunnelTracker from '@/components/shared/FunnelTracker';
import MetaPixel from '@/components/shared/MetaPixel';

export const metadata: Metadata = {
  title: 'You’ve Built A Successful Life. But Some Questions Still Don’t Have Clear Answers. · Stutie Gupta',
  description:
    'Personalised Spiritual Guidance That Goes Beyond Conventional Astrology, Numerology & Future Predictions, through Stutie Gupta’s 4D Clarity Method.',
  /* Pre-launch: comes off once the placeholders, legal pages and domain are in. */
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        {children}
        {/* Each renders nothing without its env id. MetaPixel captures
            attribution ABOVE its own pixel guard, on every page. */}
        <MetaPixel />
        <Analytics />
        <FunnelTracker />
      </body>
    </html>
  );
}
