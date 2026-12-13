'use client';
import {useTranslations} from 'next-intl';
import {JobTypeEnum, TalksType} from '@/src/data/resume/types';
import {ReactNode} from 'react';
import {ResumeSection} from './layout/ResumeSection';
import {TitleHeader} from './layout/TitleHeaderComponent';
import {selectTalks} from '@/src/utils/resumeUtils';

export function Talks(props: {
  JobTypeEnum: JobTypeEnum;
  talks: Array<TalksType>;
}): ReactNode {
  const t = useTranslations('CommonWords');
  const talks = selectTalks(props.talks, props.JobTypeEnum);

  return (
    <ResumeSection title={t('Talks')}>
      {talks.map(talk => (
        <article className="m-3" key={`${talk.Title}-${talk.location}`}>
          <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
            <TitleHeader Title={talk.Title} url={talk.url} />

            <p className="text-sm text-gray-500 dark:text-gray-400 md:text-right">
              {talk.location}
            </p>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {new Date(talk.date).getFullYear()}
          </p>
          <p>{talk.description}</p>
        </article>
      ))}
    </ResumeSection>
  );
}
