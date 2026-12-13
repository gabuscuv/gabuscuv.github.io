import {ResumeType} from '@/src/data/resume/types';
import {View, Text, Link} from '@react-pdf/renderer';
import {styles} from '../../commonStyle';
import {getFormatYear} from '@/src/utils/dates';
import {CommonSection} from './layout/CommonBox';

export function CertificateSection({
  title,
  items,
}: {
  title: string;
  items: ResumeType['Certificate'];
}) {
  return (
    <CommonSection title={title}>
      {items.map((item, index) => (
        <View
          key={`${item.Title}-${index}`}
          style={styles.educationItem}
          wrap={false}
        >
          {item.url ? (
            <Link src={item.url} style={styles.itemTitle}>
              {item.Title}
            </Link>
          ) : (
            <Text style={styles.itemTitle}>{item.Title}</Text>
          )}

          <Text style={styles.itemSubtitle}>
            {item.IssuerOrg} · {item.type}
          </Text>

          <Text style={styles.itemSubtitle}>
            {getFormatYear(item.date, 'en', 'Present')}
          </Text>
        </View>
      ))}
    </CommonSection>
  );
}
