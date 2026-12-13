import {styles} from '@/tools/commonStyle';
import {Text, Link} from '@react-pdf/renderer';

export function ItemHeader({
  title,
  url,
}: {
  title: string;
  url: string | undefined;
}) {
  return (
    <>
      {url ? (
        <Link src={url} style={styles.itemTitle}>
          {title}
        </Link>
      ) : (
        <Text style={styles.itemTitle}>{title}</Text>
      )}
    </>
  );
}
