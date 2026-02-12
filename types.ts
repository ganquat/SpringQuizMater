export interface Student {
  id: string;
  name: string;
  exam: string;
  status: 'Online' | 'Offline' | 'Focus Lost' | 'Audio';
  statusColor: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  duration: string;
  icon: string;
  colorClass: string;
}

export interface QuestionSet {
  id: string;
  title: string;
  questions: number;
  duration: string;
  updated: string;
  status: 'Active' | 'Draft' | 'Archived';
  icon: string;
  bgClass: string;
  textClass: string;
}
