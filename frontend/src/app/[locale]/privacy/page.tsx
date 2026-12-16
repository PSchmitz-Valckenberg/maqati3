import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

const REPOSITORY = 'https://github.com/PSchmitz-Valckenberg/maqati3';

// Every statement on this page describes what the code does. When the code changes what is
// stored or who receives it, this page changes with it.
const SECTIONS = ['upload', 'admin', 'processors', 'cookies', 'retention', 'rights'] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privacy' });
  return { title: t('title') };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('privacy');

  return (
    <main className="mx-auto max-w-2xl space-y-8 px-4 py-16">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">{t('title')}</h1>
        <p className="text-neutral-600 dark:text-neutral-400">{t('intro')}</p>
      </header>
      {SECTIONS.map((section) => (
        <section key={section} className="space-y-2">
          <h2 className="text-xl font-semibold">{t(`${section}.title`)}</h2>
          <p>{t(`${section}.text`)}</p>
        </section>
      ))}
      <p>
        <a className="underline" href={`${REPOSITORY}/issues`}>
          {t('contact')}
        </a>
      </p>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">{t('updated')}</p>
    </main>
  );
}
