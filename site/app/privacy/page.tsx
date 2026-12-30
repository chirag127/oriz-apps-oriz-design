import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { ORIGIN, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy policy',
  description:
    'How Oriz Design handles your data: colors, images and logos are processed in your browser and are never uploaded.',
  path: '/privacy/',
});

export default function PrivacyPage() {
  return (
    <article className="max-w-3xl space-y-6">
      <Breadcrumbs
        items={[{ title: 'Oriz', href: `${ORIGIN}/` }, { title: 'Design', href: '/' }, { title: 'Privacy' }]}
      />
      <h1 className="text-3xl font-bold tracking-tight">Privacy policy</h1>
      <p className="text-muted-foreground">Last updated: 30 December 2026.</p>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Your files stay on your device</h2>
        <p>
          Every design tool runs inside your browser. Images you drop into the image palette, color-blind
          simulator or favicon generator are read with a canvas on your device. They are never uploaded.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Fonts from Google Fonts</h2>
        <p>
          The font pairs page loads font files from Google Fonts only after you press Load previews. Google
          then receives your IP address and browser details, as with any font request.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Optional AI assist</h2>
        <p>
          The brand kit page has an optional AI assist button. After you agree to AI use, your description and
          a palette instruction are sent to eligible providers according to your Oriz AI settings, or to an
          on-device model. A provider may be tried after another fails. Some services may store or read prompts,
          so do not enter private data. The offline palette works without AI.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Analytics and ads</h2>
        <p>
          Analytics and advertising are inactive on Oriz Design. This site does not load analytics or ad
          scripts, and there is no analytics or advertising consent banner or footer preference control.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Software notices</h2>
        <p>
          <a className="underline" href="/design/THIRD_PARTY_NOTICES.txt">Third-party software notices</a>
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Contact</h2>
        <p>
          Questions about privacy can be raised on the project&apos;s{' '}
          <a className="underline" href="https://github.com/chirag127/oriz-design/issues">
            GitHub issues page
          </a>
          .
        </p>
      </section>
    </article>
  );
}
