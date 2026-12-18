import type { Regulation } from './types';
// JNTUK Notes structured regulation-semester-subject hierarchy based on screenshots
export const JNTUK_DATABASE: Regulation[] = [
  {
    id: "r23",
    name: "Regulation R-23",
    semesters: [
      {
        id: "sem-1-1",
        name: "Semester 1-1",
        subjects: [
          { id: "maths1", name: "Linear Algebra & Calculus", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"] },
          { id: "chem", name: "Engineering Chemistry", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"] },
          { id: "bse", name: "Basic Civil & Mechanical Engg", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"] }
        ]
      },
      {
        id: "sem-1-2",
        name: "Semester 1-2",
        subjects: [
          { id: "maths2", name: "Differential Equations", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"] },
          { id: "phy", name: "Engineering Physics", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"] },
          { id: "it", name: "IT Workshop", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"] }
        ]
      },
      {
        id: "sem-2-1",
        name: "Semester 2-1",
        subjects: [
          { id: "dsa", name: "Data Structures & Algorithms", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"] },
          { id: "dbms", name: "Database Management Systems", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"] },
          { id: "java", name: "Object Oriented Programming (Java)", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"] }
        ]
      },
      {
        id: "sem-3-2",
        name: "Semester 3-2",
        subjects: [
          { id: "ml", name: "Machine Learning", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"] },
          { id: "bda", name: "Big Data Analytics (BDA)", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"] },
          { id: "cc", name: "Cloud Computing", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"] },
          { id: "dv", name: "Data Visualization", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"] },
          { id: "dm", name: "Disaster Management", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"] },
          { id: "nosql", name: "NOSQL Databases", units: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"] }
        ]
      }
    ]
  },
  {
    id: "r20",
    name: "Regulation R-20",
    semesters: [
      {
        id: "sem-r20-3-2",
        name: "Semester 3-2",
        subjects: [
          { id: "r20-ml", name: "Machine Learning", units: ["Unit 1", "Unit 2", "Unit 3"] },
          { id: "r20-iot", name: "Internet of Things", units: ["Unit 1", "Unit 2", "Unit 3"] }
        ]
      }
    ]
  }
];
