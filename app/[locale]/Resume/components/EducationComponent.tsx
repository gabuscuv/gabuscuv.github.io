'use client';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {ResumeSection} from './layout/ResumeSection';
import {EducationType} from '@/src/data/resume/types';
import {getYearLapse, OnGoingValue} from '@/src/utils/dates';
import {TitleHeader} from './layout/TitleHeaderComponent';

export function Education(props: {
  locale: string;
  Education: Array<EducationType>;
}): ReactNode {
  const t = useTranslations('CommonWords');

  return (
    <ResumeSection title={t('Education')}>
      {props.Education.map(item => (
        <article className="m-3" key={`${item.Title}-${item.IssuerOrg}`}>
          <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
            <TitleHeader
              Title={item.educationType + ': ' + item.Title}
              url={item.Url}
            />

            <p className="text-sm text-gray-500 dark:text-gray-400 md:text-right">
              {item.IssuerOrg}
              {item.Location && ` · ${item.Location}`}
            </p>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            {new Date(item.StartDate).getFullYear()} –{' '}
            {item.EndDate !== OnGoingValue
              ? new Date(item.EndDate).getFullYear()
              : t('OnGoing')}{' '}
            (
            {getYearLapse(
              item.StartDate,
              item.EndDate !== OnGoingValue ? item.EndDate : Date.now(),
            )}{' '}
            {t('years')})
          </p>

          {item.Description}

          {props.locale !== 'es' && item.originalTitle && (
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Original Name (Spanish): {item.originalTitle}
            </p>
          )}
        </article>
      ))}
    </ResumeSection>
  );
}
