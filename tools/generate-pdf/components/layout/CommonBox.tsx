import {styles} from '../../../commonStyle';
import {View, Text} from '@react-pdf/renderer';
import {ReactElement, ReactNode} from 'react';

export function CommonSection({
  title,
  children,
}: {
  title: string | ReactElement;
  children: ReactNode;
}) {
  return (
    <View>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}
