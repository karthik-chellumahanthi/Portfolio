export interface Subject {
  id: string;
  name: string;
  units: string[];
}

export interface Semester {
  id: string;
  name: string;
  subjects: Subject[];
}

export interface Regulation {
  id: string;
  name: string;
  semesters: Semester[];
}
