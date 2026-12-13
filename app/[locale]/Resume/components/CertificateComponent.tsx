'use client';
import {useTranslations} from 'next-intl';
import {CertificateType, JobTypeEnum} from '@/src/data/resume/types';
import {ReactNode} from 'react';
import {ResumeSection} from './layout/ResumeSection';
import {TitleHeader} from './layout/TitleHeaderComponent';

export function Certificate(props: {
  locale: string;
  JobTypeEnum: JobTypeEnum;
  certificate: Array<CertificateType>;
}): ReactNode {
  const t = useTranslations('CommonWords');

  const certificates = props.certificate.slice(
    0,
    props.JobTypeEnum !== JobTypeEnum.All ? 3 : undefined,
  );

  return (
    <ResumeSection title={t('Certificates')}>
      {certificates.map(cert => (
        <article className="m-3" key={`${cert.Title}-${cert.IssuerOrg}`}>
          <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
            <TitleHeader Title={cert.Title} url={cert.url} />

            <p className="text-sm text-gray-500 dark:text-gray-400 md:text-right">
              {cert.IssuerOrg}
            </p>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            {new Date(cert.date).getFullYear()}
          </p>
        </article>
      ))}
    </ResumeSection>
  );
}
