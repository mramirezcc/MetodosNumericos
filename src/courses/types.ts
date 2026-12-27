export interface TopicDefinition {
  slug: string;
  title: string;
  summary: string;
  labKey: string | null;
  status: 'disponible' | 'proximamente';
}

export interface UnitDefinition {
  number: number;
  title: string;
  topics: TopicDefinition[];
}

export interface CourseDefinition {
  slug: string;
  code: string;
  semester: string;
  title: string;
  description: string;
  units: UnitDefinition[];
}
