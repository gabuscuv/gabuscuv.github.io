import {EducationType} from '@/src/data/resume/types';
import {View, Text} from '@react-pdf/renderer';
import {styles} from '../../commonStyle';
import {Locale} from '@/tools/generate-cv';
import {CommonSection} from './layout/CommonBox';
import {ItemHeader} from './layout/ItemHeader';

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
      {items.map((item, index) => (
        <View
          key={`${item.Title}-${index}`}
          style={styles.educationItem}
          wrap={false}
        >
          <ItemHeader title={item.Title} url={item.Url} />
          <Text style={styles.itemSubtitle}>
            {item.IssuerOrg}
            {item.Location ? ` · ${item.Location}` : ''}
          </Text>

          {item.originalTitle && (
            <Text style={styles.itemDescription}>{item.originalTitle}</Text>
          )}

          {item.EFramework && (
            <Text style={styles.itemSubtitle}>{item.EFramework}</Text>
          )}

          {item.techStack.length > 0 && (
            <Text style={styles.technologies}>
              {item.techStack.join(' · ')}
            </Text>
          )}
        </View>
      ))}
    </CommonSection>
  );
}
