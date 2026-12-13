import {TalksType} from '@/src/data/resume/types';
import {View, Text} from '@react-pdf/renderer';
import {styles} from '../../commonStyle';
import {getFormatYear} from '@/src/utils/dates';
import {CommonSection} from './layout/CommonBox';
import {ItemHeader} from './layout/ItemHeader';

export function TalksSection({
  title,
  items,
}: {
  title: string;
  items: Array<TalksType>;
}) {
  return (
    <CommonSection title={title}>
      {items.map((item, index) => (
        <View
          key={`${item.Title}-${index}`}
          style={styles.educationItem}
          wrap={false}
        >
          <View>
            <ItemHeader title={item.Title} url={item.url} />
            <Text style={styles.itemSubtitle}>
              {item.location} · {getFormatYear(item.date, 'en', 'Present')}
            </Text>
          </View>
          <View>
            {item.description && (
              <Text style={styles.summary}>{item.description}</Text>
            )}
          </View>
        </View>
      ))}
    </CommonSection>
  );
}
