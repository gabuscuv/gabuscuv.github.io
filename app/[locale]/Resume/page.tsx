import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {ResumeBuilder} from './ResumeBuilder';
import {ResumeContent} from '@/src/data/resume/Resume';
import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {pick} from 'lodash';
import {routing} from '@/i18n/routing';

// @ts-expect-error -- TypeScript will validate that only known `params`
// are used in combination with a given `pathname`. Since the two will
// always match for the current route, we can skip runtime checks.
export default async function Resume({params}): Awaited<ReactNode> {
  let {locale} = await params;
  if (typeof locale !== 'string' || !hasLocale(routing.locales, locale)) {
    locale = 'en';
  }
  setRequestLocale(locale);
  const messages = await getMessages(locale);
  const t = await getTranslations('Resume');
  const resume = await ResumeContent(locale, t);

  return (
    <>
      {/* eslint:ignore */}
      <NextIntlClientProvider
        messages={
          // … and provide the relevant messages
          pick(messages, ['Resume.QuestionModal', 'CommonWords'])
        }
      >
        <ResumeBuilder locale={locale} resume={resume} />
      </NextIntlClientProvider>
    </>
  );
}
