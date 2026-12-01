import { ExperienceItem } from "@/types";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "orienray",
    missionNumber: "MISSION 02",
    company: "Orienray Solutions",
    role: "Software Developer",
    duration: "April 2026 – Present",
    location: "Hyderabad, India",
    status: "ACTIVE",
    responsibilities: [
      "Contributed to the development and maintenance of a multi-module enterprise application using Java, Spring Boot, React.js and SQL Server.",
      "Developed backend functionality, implemented business logic and integrated RESTful APIs.",
      "Developed frontend components using React.js and integrated them with backend services.",
      "Wrote SQL queries, worked with relational database relationships and resolved application bugs.",
      "Collaborated with developers using Git-based version control and development workflows.",
    ],
    technologies: ["Java", "Spring Boot", "React.js", "SQL Server", "REST APIs", "Git"],
  },
  {
    id: "medha",
    missionNumber: "MISSION 01",
    company: "Medha Edu Tech",
    role: "Java Full Stack Developer Intern",
    duration: "August 2025 – March 2026",
    location: "Hyderabad",
    status: "COMPLETED",
    responsibilities: [
      "Worked on full-stack web application development using Java, Spring Boot and React.js.",
      "Developed and integrated REST APIs.",
      "Implemented interactive frontend components using React.js and JavaScript.",
      "Worked with databases and backend application functionality.",
      "Used Git and GitHub for source code management and collaborative development.",
    ],
    technologies: ["Java", "Spring Boot", "React.js", "JavaScript", "Git", "GitHub"],
  },
];
