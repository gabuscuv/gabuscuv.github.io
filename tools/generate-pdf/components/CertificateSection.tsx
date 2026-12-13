import {ResumeType} from '@/src/data/resume/types';
import {View, Text} from '@react-pdf/renderer';
import {styles} from '../../commonStyle';
import {getFormatYear} from '@/src/utils/dates';
import {CommonSection} from './layout/CommonBox';
import {ItemHeader} from './layout/ItemHeader';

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
          <ItemHeader title={item.Title} url={item.url} />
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
