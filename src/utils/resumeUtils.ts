import {
  BulletCategory,
  CertificateType,
  type CompanyType,
  IExperienceBullet,
  JobTypeEnum,
  type JobsType,
  TalksType,
} from '../data/resume/types';
import {points} from '@/src/utils/points';
import {getYearLapse, OnGoingValue} from '@/src/utils/dates';
import {_Translator} from 'use-intl/core';
import {ProjectData} from '../data/projects/types';
import {bulletCategoryWeights} from '../data/resume/BulletpointsTypePoints';
import {certificateTypesByRole} from '../data/resume/CertificatesCategory';
import {MIN_JOB_SCORE} from '../data/resume/JobTypePoints';

export type Locale = 'en' | 'es';

interface SummaryType {
  workTimeExperience: string;
  counts: {
    matching: {
      companies: number;
      positions: number;
    };
    displayed: {
      companies: number;
      positions: number;
    };
    total: {
      companies: number;
      positions: number;
    };
  };
}

export type ExperienceSelection = {
  companies: CompanyType[];
  summary: SummaryType;
};

export type ProjectSelection = {
  projects: ProjectData[];
  careerTimeExperience: string;
  selectedProjectCount: number;
  matchingProjectCount: number;
  totalProjectCount: number;
};

type CompanyWithSelectedJobs = {
  company: CompanyType;
  jobs: JobsType[];
  score: number;
};

export function getResumeFileName(locale: string, JobEnum: JobTypeEnum) {
  return (
    (locale === 'es' ? 'cv' : 'resume') +
    `-BustilloDelCuvilloGabriel-${locale}-` +
    (JobEnum === JobTypeEnum.All
      ? 'dev'
      : JobTypeEnum[JobEnum].toLocaleLowerCase()) +
    '.pdf'
  );
}

export function getWorkEntriesHeader(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: _Translator<Record<string, any>, 'CommonWords'>,
  summary: SummaryType,
): string {
  const counts = summary.counts;
  return `${t('Work Experience')} (${counts.displayed.companies} ${t('of')} ${counts.total.companies} ${t('Companies')} - ${counts.matching.positions} ${t('of')} ${counts.total.positions} ${t('JobPositions')}) - ${summary.workTimeExperience} ${t('years')}`;
}

export function getProjectEntriesHeader(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: _Translator<Record<string, any>, 'CommonWords'>,
  experience: ProjectSelection,
): string {
  return `${t('Projects')} (${experience.selectedProjectCount} ${t('of')} ${experience.totalProjectCount} ${t('Projects')}) - ${experience.careerTimeExperience} ${t('years')}`;
}

/** Most recent end date first; ongoing positions come first. */
export function sortJobsChronologically(a: JobsType, b: JobsType): number {
  const endA = a.EndDate === OnGoingValue ? Infinity : a.EndDate;
  const endB = b.EndDate === OnGoingValue ? Infinity : b.EndDate;

  return endB - endA;
}

export function selectTalks(
  talks: TalksType[],
  role: JobTypeEnum,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  maxTalks = 3,
) {
  return talks
    .sort((a, b) => b.date - a.date || a.Title.localeCompare(b.Title))
    .slice(0, role !== JobTypeEnum.All ? maxTalks : undefined);
}

/**
 * Select, rank and sort companies and their jobs.
 *
 * All: preserve input company order and include all jobs.
 * Specific role: rank companies by their best matching jobs,
 * prioritize ongoing experience, and limit the number of
 * displayed companies and jobs per company.
 */
export function selectExperience(
  workExperience: CompanyType[],
  role: JobTypeEnum,
  maxCompanies = 3,
  maxJobsPerCompany = 2,
): ExperienceSelection {
  const isAll = role === JobTypeEnum.All;

  const entries: CompanyWithSelectedJobs[] = workExperience
    .map(company => {
      const jobs = selectJobs(company.Jobs, role, maxJobsPerCompany);

      const score = jobs.length
        ? Math.max(...jobs.map(job => points(role, job)))
        : 0;

      return {company, jobs, score};
    })
    .filter(entry => isAll || entry.jobs.length > 0);

  const rankedCompanies = isAll
    ? entries
    : entries.toSorted((a, b) => {
        const aOngoing = a.jobs.some(job => job.EndDate === OnGoingValue);
        const bOngoing = b.jobs.some(job => job.EndDate === OnGoingValue);

        // Keep current experience first.
        if (aOngoing !== bOngoing) {
          return aOngoing ? -1 : 1;
        }

        // Then rank by relevance to the selected resume.
        return b.score - a.score;
      });

  const selectedEntries = isAll
    ? rankedCompanies
    : rankedCompanies.slice(0, maxCompanies);

  const companies = selectedEntries.map(({company, jobs}) => ({
    ...company,
    Jobs: jobs,
  }));

  // Count actual matches, independently of forced ongoing positions.
  const countPositions = (companies: CompanyType[]) =>
    companies.reduce((total, company) => total + company.Jobs.length, 0);

  const matchingCompanies = workExperience.filter(company =>
    company.Jobs.some(job => points(role, job) >= MIN_JOB_SCORE[role]),
  );

  const matchingPositions = workExperience.reduce(
    (total, company) =>
      total +
      company.Jobs.filter(job => points(role, job) >= MIN_JOB_SCORE[role])
        .length,
    0,
  );

  return {
    companies,
    summary: {
      workTimeExperience: getCurrentWorkTime(workExperience),
      counts: {
        matching: {
          companies: isAll ? workExperience.length : matchingCompanies.length,
          positions: isAll ? countPositions(workExperience) : matchingPositions,
        },
        displayed: {
          companies: companies.length,
          positions: countPositions(companies),
        },
        total: {
          companies: workExperience.length,
          positions: countPositions(workExperience),
        },
      },
    },
  };
}

/**
 * Select a company's jobs for the requested resume profile.
 *
 * All: preserve the original order and include every job.
 * Specific role: filter by relevance, rank by score, and limit results.
 *
 * Bullet categories describe the strength of evidence for each competency,
 * not the relevance of a job to a particular role.
 */
export function selectJobs(
  jobs: JobsType[],
  role: JobTypeEnum,
  maxJobsPerCompany = 2,
  maxBulletPoints = 3,
): JobsType[] {
  const isAll = role === JobTypeEnum.All;

  if (isAll) {
    return jobs;
  }

  const scoredJobs = jobs.map((job, index) => {
    const scoredBullets = job.BulletPoints.map((bullet, bulletIndex) => ({
      bullet,
      index: bulletIndex,
      score: pointsForBullet(role, bullet),
    }))
      .filter(({score}) => score > 0)
      .toSorted((a, b) => {
        const difference = b.score - a.score;
        return difference !== 0 ? difference : a.index - b.index;
      });

    const jobScore = points(role, job);

    const relevantBullets = scoredBullets.slice(0, 3);

    const bulletScore =
      relevantBullets.length === 0
        ? 0
        : relevantBullets.reduce((sum, {score}) => sum + score, 0) /
          relevantBullets.length;

    return {
      job,
      index,
      jobScore,
      score: jobScore * 0.75 + bulletScore * 0.25,
      scoredBullets,
    };
  });

  const limit = Math.max(0, maxJobsPerCompany);

  if (limit === 0) {
    return [];
  }

  const currentJob = scoredJobs.find(({job}) => job.EndDate === OnGoingValue);

  const rankedJobs = scoredJobs
    .filter(({jobScore}) => jobScore >= MIN_JOB_SCORE[role])
    .toSorted((a, b) => {
      // Prefer exact role matches.
      const aExact = a.job.JobType === role;
      const bExact = b.job.JobType === role;

      if (aExact !== bExact) {
        return aExact ? -1 : 1;
      }

      // Then rank by combined relevance.
      const difference = b.score - a.score;

      return difference !== 0 ? difference : a.index - b.index;
    });

  const toSelectedJob = (
    entry: (typeof scoredJobs)[number],
    bulletLimit: number,
    fallback = false,
  ): JobsType => {
    const bullets = entry.scoredBullets
      .slice(0, bulletLimit)
      .map(({bullet}) => bullet);

    return {
      ...entry.job,
      BulletPoints:
        bullets.length > 0
          ? bullets
          : fallback
            ? entry.job.BulletPoints.slice(0, 1)
            : [],
    };
  };

  const selected: JobsType[] = [];

  // Always reserve the first position for the ongoing job.
  if (currentJob) {
    const isRelevant = currentJob.jobScore >= MIN_JOB_SCORE[role];

    selected.push(
      toSelectedJob(currentJob, isRelevant ? maxBulletPoints : 1, true),
    );
  }

  // Fill the remaining slots with relevant experience.
  for (const entry of rankedJobs) {
    if (entry.job.EndDate === OnGoingValue) {
      continue;
    }

    if (selected.length >= limit) {
      break;
    }

    selected.push(toSelectedJob(entry, maxBulletPoints));
  }

  return selected;
}

function pointsForBullet(role: JobTypeEnum, bullet: IExperienceBullet): number {
  const weights = bulletCategoryWeights[role];

  if (!weights) {
    return 0;
  }

  const entries = Object.entries(bullet.categories) as [
    BulletCategory,
    number,
  ][];

  const totalWeight = entries.reduce(
    (sum, [category]) => sum + (weights[category] ?? 0),
    0,
  );

  if (totalWeight === 0) {
    return 0;
  }

  return (
    entries.reduce(
      (sum, [category, strength]) => sum + strength * (weights[category] ?? 0),
      0,
    ) / totalWeight
  );
}

export function selectProjects(
  initialDate: number,
  projects: ProjectData[],
  role: JobTypeEnum,
  maxProjects = 6,
  includeHidden = false,
): ProjectSelection {
  if (role === JobTypeEnum.WebDev) {
    return {
      careerTimeExperience: getCodingTimeSinceFirstJob(),
      projects: [],
      selectedProjectCount: 0,
      matchingProjectCount: 0,
      totalProjectCount: projects.length,
    };
  }
  const visibleProjects = projects.filter(
    project => includeHidden || !project.hiddenbydefault,
  );

  const matchingProjects =
    role === JobTypeEnum.All
      ? visibleProjects.filter(e => e.projecttype !== 'Game')
      : visibleProjects
          .map(project => ({
            project,
            score: points(role, project),
          }))
          .filter(({score}) => score > 0)
          .toSorted((a, b) => b.score - a.score)
          .map(({project}) => project);

  const selectedProjects = matchingProjects
    .slice(0, maxProjects)
    .toSorted(sortProjectsChronologically);

  return {
    projects: selectedProjects,
    careerTimeExperience: getCodingTimeSinceFirstJob(),
    selectedProjectCount: selectedProjects.length,
    matchingProjectCount: matchingProjects.length,
    totalProjectCount: visibleProjects.length,
  };
}

function sortProjectsChronologically(a: ProjectData, b: ProjectData): number {
  return b.year - a.year || a.name.localeCompare(b.name);
}

export function getCodingTimeSinceFirstJob() {
  return getYearLapse(Date.parse('2017'), Date.now());
}

export function selectCertificates(
  certificates: Array<CertificateType>,
  role: JobTypeEnum,
) {
  return role === JobTypeEnum.All
    ? certificates
    : certificates.filter(
        certificate =>
          certificateTypesByRole[role]?.includes(certificate.type) ?? false,
      );
}

export function getCurrentWorkTime(workExperience: Array<CompanyType>): string {
  return (
    workExperience
      .map(
        e => ((e.EndDate !== 0 ? e.EndDate : Date.now()) - e.StartDate) / 1000,
      )
      .reduce((a, b) => a + b, 0) / 31536000
  ).toFixed(2);
}
