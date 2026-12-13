import {TalksType} from '@/src/data/resume/types';
import {View, Text, Link} from '@react-pdf/renderer';
import {styles} from '../../commonStyle';
import {getFormatYear} from '@/src/utils/dates';
import {CommonSection} from './layout/CommonBox';

export function TalksSection({
  title,
  items,
}: {
  title: string;
  items: Array<TalksType>;
}) {
  return (
    <CommonSection title={title} >
      {items.map((item, index) => (
        <View
          key={`${item.Title}-${index}`}
          style={styles.educationItem}
          wrap={false}
        >
          <View>
            {item.url ? (
              <Link src={item.url} style={styles.itemTitle}>
                {item.Title}
              </Link>
            ) : (
              <Text style={styles.itemTitle}>{item.Title}</Text>
            )}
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
