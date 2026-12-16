import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import UploadBatch from './UploadBatch';

// Reached only through the unlisted link the admin hands out; never in a search index.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'upload' });
  return { title: t('title'), robots: { index: false, follow: false } };
}

export default async function UploadPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('upload');
  const tg = await getTranslations('guide');

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold">{t('title')}</h1>
          <p className="text-neutral-600 dark:text-neutral-400">{t('intro')}</p>
          <p className="text-sm">
            {/* A plain file in public/, not a page of the app: next/link would route it. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="underline" href={`/guide/${locale}.html`}>
              {tg('link')}
            </a>
          </p>
        </div>
        <div className="self-start sm:self-auto">
          <LanguageSwitcher currentLocale={locale} />
        </div>
      </header>
      <UploadBatch />
    </main>
  );
}
