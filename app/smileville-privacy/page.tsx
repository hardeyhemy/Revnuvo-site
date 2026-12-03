import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Smileville Video Automation Privacy Policy',
  description:
    'How Smileville Video Automation accesses, uses and protects information obtained through Google services.',
  openGraph: {
    title: 'Smileville Video Automation Privacy Policy',
    description:
      'How Smileville Video Automation accesses, uses and protects information obtained through Google services.',
    url: 'https://revnuvo.site/smileville-privacy/',
    type: 'website',
  },
};

export default function SmilevillePrivacyPage() {
  return (
    <main className="container mx-auto max-w-3xl px-4 py-16 md:py-24">
      <Link
        href="/smileville-automation/"
        className="text-sm font-medium text-red-600 hover:text-red-700"
      >
        &larr; Back to Smileville Video Automation
      </Link>

      <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-xl font-semibold">Smileville Video Automation</p>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Effective date: December 3, 2026
      </p>

      <h2 className="mt-10 text-2xl font-semibold">1. Introduction</h2>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        Smileville Video Automation is a private video-production and YouTube
        distribution tool used to prepare and upload video content to the
        Smileville YouTube channel.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        This policy explains how the application accesses, uses and protects
        information obtained through Google services.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">2. Information We Access</h2>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        With the account owner&apos;s permission, the application uses
        Google&apos;s OAuth 2.0 authentication and YouTube Data API to:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-gray-600 dark:text-gray-400">
        <li>Authenticate the authorised Google account.</li>
        <li>Upload videos to the authorised YouTube channel.</li>
        <li>Submit video titles, descriptions and tags.</li>
        <li>Upload thumbnails and subtitle files.</li>
        <li>Check video upload and processing status.</li>
      </ul>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        The application requests only the permissions necessary for these
        functions.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">3. How We Use Information</h2>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        Google account authorisation and YouTube API data are used exclusively
        to provide the application&apos;s video-production and distribution
        functionality.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        We do not sell Google user data, use it for advertising, or use it to
        develop or train general-purpose artificial intelligence models.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">4. Storage and Security</h2>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        OAuth credentials and access tokens are stored securely within the
        application&apos;s authorised operating environment.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        Access tokens are used to perform actions explicitly authorised by the
        account owner.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        We apply reasonable technical and organisational safeguards to protect
        credentials and production data from unauthorised access.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">
        5. Sharing of Information
      </h2>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        We do not sell or share Google user data with advertising networks, data
        brokers or unrelated third parties.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        Information is transmitted to Google where necessary to authenticate the
        account and perform requested YouTube operations.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">
        6. User Control and Consent
      </h2>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        The account owner controls whether videos are uploaded and whether they
        are published.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        Video uploads are configured as private by default. Public publishing
        requires separate explicit authorisation.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        Users may revoke the application&apos;s Google account access through
        their Google Account security settings.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">
        7. Data Retention and Deletion
      </h2>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        OAuth credentials are retained only while required to provide the
        authorised functionality.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        The account owner may request deletion of locally stored application
        credentials and associated account data.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        Uploaded videos remain subject to the account owner&apos;s YouTube
        channel settings and YouTube&apos;s policies.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">
        8. Third-Party Services
      </h2>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        The application uses Google OAuth 2.0 and YouTube Data API services.
        Their use is also subject to Google&apos;s applicable terms and privacy
        policies.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        Google Privacy Policy:{' '}
        <a
          href="https://policies.google.com/privacy"
          className="font-medium text-red-600 underline underline-offset-2 hover:text-red-700"
          rel="noopener noreferrer"
        >
          https://policies.google.com/privacy
        </a>
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        YouTube API Services Terms of Service:{' '}
        <a
          href="https://developers.google.com/youtube/terms/api-services-terms-of-service"
          className="font-medium text-red-600 underline underline-offset-2 hover:text-red-700"
          rel="noopener noreferrer"
        >
          https://developers.google.com/youtube/terms/api-services-terms-of-service
        </a>
      </p>

      <h2 className="mt-10 text-2xl font-semibold">
        9. Changes to This Policy
      </h2>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        This policy may be updated when application functionality or
        data-handling practices change. The latest version will be published on
        this page.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">10. Contact</h2>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        For privacy questions or data-related requests:
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        Email:{' '}
        <a
          href="mailto:tijaniismael62@gmail.com"
          className="font-medium text-red-600 underline underline-offset-2 hover:text-red-700"
        >
          tijaniismael62@gmail.com
        </a>
      </p>
      <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
        Application: Smileville Video Automation
      </p>
    </main>
  );
}
