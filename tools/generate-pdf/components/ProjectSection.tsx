import {View, Text, StyleSheet} from '@react-pdf/renderer';
import {ProjectSelection} from '@/src/utils/resumeUtils';
import {techStack} from '@/src/data/techStack';
import {CommonSection} from './layout/CommonBox';
import {ReactElement} from 'react';
import {ItemHeader} from './layout/ItemHeader';

type ProjectSectionProps = {
  title: ReactElement | string;
  projects: ProjectSelection;
  maxProjects?: number;
  includeHidden?: boolean;
};

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 12,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#aab0b8',
  },
  sectionLink: {
    fontSize: 8,
    color: '#334fc5',
    textDecoration: 'none',
  },
  section: {
    marginBottom: 8,
  },
  project: {
    marginBottom: 6,
  },
  heading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 1,
  },
  title: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    flexGrow: 1,
  },
  year: {
    fontSize: 8,
    color: '#646b75',
    marginLeft: 8,
  },
  summary: {
    fontSize: 9,
    lineHeight: 1.25,
    marginTop: 2,
  },
  technologies: {
    fontSize: 8,
    color: '#59616d',
    lineHeight: 1.2,
    marginTop: 2,
  },
});

export function ProjectSection({title, projects}: ProjectSectionProps) {
  return (
    <CommonSection title={title}>
      {projects.projects.map(item => (
        <View key={item.id} style={styles.project} wrap={false}>
          <View style={styles.heading}>
            <ItemHeader title={item.name} url={item.url} />
            <Text style={styles.year}>{item.year}</Text>
          </View>

          {item.summary && <Text style={styles.summary}>{item.summary}</Text>}

          {item.techStack.length > 0 && (
            <Text style={styles.technologies}>
              {item.techStack
                .map(tech => techStack[tech]?.fullName ?? tech)
                .join(' · ')}
            </Text>
          )}
        </View>
      ))}
    </CommonSection>
  );
}
