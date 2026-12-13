import {EducationType} from '@/src/data/resume/types';
import {View, Text} from '@react-pdf/renderer';
import {styles} from '../../commonStyle';
import {Locale} from '@/tools/generate-cv';
import {CommonSection} from './layout/CommonBox';
import {ItemHeader} from './layout/ItemHeader';
import {getFormatYear} from '@/src/utils/dates';

function formatDateRange(item: EducationType, locale: Locale) {
  const start = item.StartDate
    ? getFormatYear(item.StartDate, locale, 'CHANGE')
    : '';

  const end = item.EndDate ? getFormatYear(item.EndDate, locale, 'CHANGE') : '';

  return [start, end].filter(Boolean).join(' – ');
}

export function EducationSection({
  locale,
  title,
  items,
}: {
  locale: Locale;
  title: string;
  items: EducationType[];
}) {
  return (
    <CommonSection title={title}>
      {items.map((item, index) => {
        const dateRange = formatDateRange(item, locale);

        const institution = [item.IssuerOrg, item.Location]
          .filter(Boolean)
          .join(' · ');

        return (
          <View
            key={`${item.Title}-${index}`}
            style={styles.educationItem}
            wrap={false}
          >
            <View style={styles.educationHeading}>
              <View style={styles.educationTitle}>
                <ItemHeader
                  title={[item.educationType, item.Title]
                    .filter(Boolean)
                    .join(': ')}
                  url={item.Url}
                />
              </View>

              {dateRange && <Text style={styles.year}>{dateRange}</Text>}
            </View>

            {institution && (
              <Text style={styles.educationInstitution}>{institution}</Text>
            )}

            {locale !== 'es' && item.originalTitle && (
              <Text style={styles.itemDescription}>
                Spanish title: {item.originalTitle}
              </Text>
            )}

            {item.EFramework && (
              <Text style={styles.educationFramework}>{item.EFramework}</Text>
            )}

            {item.techStack?.length > 0 && (
              <Text style={styles.technologies}>
                {item.techStack.join(' · ')}
              </Text>
            )}
          </View>
        );
      })}
    </CommonSection>
  );
}
