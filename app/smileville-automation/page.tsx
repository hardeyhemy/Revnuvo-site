import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Smileville Video Automation',
  description:
    'A private video-production and YouTube distribution tool that prepares and uploads video content to the Smileville YouTube channel. Uploads are private by default and publishing is controlled by the account owner.',
  openGraph: {
    title: 'Smileville Video Automation',
    description:
      'Private video-production and YouTube distribution. Uploads are private by default; publishing requires separate explicit authorisation.',
    url: 'https://revnuvo.site/smileville-automation/',
    type: 'website',
  },
};

const uploadFeatures = [
  {
    title: 'OAuth 2.0 authentication',
    body: 'Authenticates the authorised Google account through Google OAuth 2.0 before any YouTube operation runs.',
  },
  {
    title: 'Video uploads',
    body: 'Uploads finished videos to the authorised YouTube channel through the YouTube Data API.',
  },
  {
    title: 'Titles, descriptions and tags',
    body: 'Submits the video title, description and tags that accompany each upload.',
  },
  {
    title: 'Thumbnails and subtitles',
    body: 'Uploads thumbnail images and subtitle files together with the video content.',
  },
  {
    title: 'Upload and processing status',
    body: 'Checks video upload and processing status so nothing is left in an unknown state.',
  },
  {
    title: 'Minimum permissions only',
    body: 'The application requests only the permissions necessary for these functions — nothing broader.',
  },
];

const steps = [
  {
    step: '1',
    title: 'Prepare',
    body: 'Video content is produced and prepared for distribution to the Smileville YouTube channel.',
  },
  {
    step: '2',
    title: 'Upload — private by default',
    body: 'Videos are uploaded to YouTube through the authorised Google account. Every upload is configured as private.',
  },
  {
    step: '3',
    title: 'Founder-controlled publishing',
    body: 'The account owner reviews the private upload. Public publishing requires separate explicit authorisation — uploads are never published automatically.',
  },
];

export default function SmilevilleAutomationPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Private by default
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Smileville <span className="text-red-600">Video Automation</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            Smileville Video Automation is a private video-production and YouTube
            distribution tool used to prepare and upload video content to the
            Smileville YouTube channel.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              How it works
            </a>
            <Link
              href="/smileville-privacy/"
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold transition-colors hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>

      {/* Purpose */}
      <section className="border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            What the application does
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 p-6 dark:border-gray-800">
              <h3 className="text-lg font-semibold">Video production</h3>
              <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
                The application prepares video content for distribution —
                packaging each video with its title, description, tags,
                thumbnail and subtitle files before anything reaches YouTube.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 dark:border-gray-800">
              <h3 className="text-lg font-semibold">YouTube distribution</h3>
              <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
                Distribution happens through Google&apos;s OAuth 2.0
                authentication and the YouTube Data API, against the authorised
                Smileville YouTube channel and no other destination.
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-3xl leading-relaxed text-gray-600 dark:text-gray-400">
            Google account authorisation and YouTube API data are used
            exclusively to provide the application&apos;s video-production and
            distribution functionality. Google user data is never sold, used for
            advertising, or used to develop or train general-purpose
            artificial intelligence models.
          </p>
        </div>
      </section>

      {/* YouTube upload functionality */}
      <section className="border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            YouTube upload functionality
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-gray-600 dark:text-gray-400">
            With the account owner&apos;s permission, the application uses
            Google OAuth 2.0 and the YouTube Data API to:
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {uploadFeatures.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-gray-200 p-5 transition-colors hover:border-red-600/50 dark:border-gray-800"
              >
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            How it works
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-gray-200 p-6 dark:border-gray-800"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">
                  {s.step}
                </span>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy commitments */}
      <section className="border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Privacy and control
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-6">
              <h3 className="font-semibold text-emerald-700 dark:text-emerald-400">
                Private-by-default uploads
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Video uploads are configured as private by default. A new upload
                is not visible to the public on YouTube.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-6 dark:border-gray-800">
              <h3 className="font-semibold">Founder-controlled publishing</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Public publishing requires separate explicit authorisation from
                the account owner. Nothing goes public without that step.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-6 dark:border-gray-800">
              <h3 className="font-semibold">Credentials stay protected</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                OAuth credentials and access tokens are stored securely within
                the application&apos;s authorised operating environment and are
                never exposed through this website.
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-3xl leading-relaxed text-gray-600 dark:text-gray-400">
            Users may revoke the application&apos;s Google account access at any
            time through their Google Account security settings, and may request
            deletion of locally stored application credentials and associated
            account data.
          </p>
        </div>
      </section>

      {/* Privacy policy callout */}
      <section>
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="rounded-2xl border border-gray-200 p-8 text-center dark:border-gray-800 md:p-12">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Read the privacy policy
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-600 dark:text-gray-400">
              How the application accesses, uses and protects information
              obtained through Google services — including storage, sharing,
              retention and your controls.
            </p>
            <Link
              href="/smileville-privacy/"
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-red-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              Smileville Privacy Policy
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
