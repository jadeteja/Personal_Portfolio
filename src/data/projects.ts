import { ProjectItem } from "@/types";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "hospital-management-system",
    code: "PRJ-01",
    title: "Hospital Management System",
    category: "Enterprise Application",
    description:
      "Contributed to a multi-module hospital management application supporting healthcare workflows and business operations.",
    context:
      "Enterprise healthcare application built to coordinate clinical and administrative workflows across multiple modules while maintaining relational data integrity.",
    contributions: [
      "Backend functionality and business logic implementation",
      "REST API integrations across modules",
      "Frontend enhancements using React.js",
      "Database-related operations and SQL queries",
      "Relational database relationships and schema coordination",
      "Application troubleshooting and bug resolution",
    ],
    features: [
      "Multi-module enterprise architecture",
      "Structured healthcare workflow support",
      "Relational database persistence with SQL Server",
      "RESTful service layer connecting frontend and backend",
    ],
    stack: ["Java", "Spring Boot", "React.js", "SQL Server", "REST APIs", "Git"],
    accentColor: "#82D9FF",
  },
  {
    slug: "southcolours",
    code: "PRJ-02",
    title: "SouthColours",
    category: "Live E-commerce Application",
    description:
      "Developed a full-stack e-commerce application with separate customer and administration modules.",
    context:
      "Production e-commerce platform designed with dedicated interfaces for shoppers and store administrators, complete with online payment processing.",
    contributions: [
      "Designed and implemented separate customer and administration experiences",
      "Built product management workflows for store operations",
      "Integrated Razorpay payment gateway for checkout",
      "Connected React.js frontend with Java backend services",
    ],
    features: [
      "Product management",
      "Customer workflows",
      "Razorpay payment gateway integration",
      "Separate customer and administration experiences",
    ],
    stack: ["React.js", "Java", "Razorpay"],
    liveUrl: "https://southcolours.in/",
    accentColor: "#8175FA",
  },
  {
    slug: "consultancy-job-portal",
    code: "PRJ-03",
    title: "Consultancy Job Portal",
    category: "Live Project",
    description:
      "Developed a consultancy website with job posting and job management functionality.",
    context:
      "Full-stack recruitment and consultancy portal enabling job listings, candidate applications, and direct communication.",
    contributions: [
      "Implemented job posting and job management workflows",
      "Built student application workflows",
      "Integrated WhatsApp redirection for direct communication",
      "Developed full-stack features using Java, Spring Boot, and React.js",
    ],
    features: [
      "Job posting",
      "Job management",
      "Student application workflows",
      "WhatsApp redirection for direct communication",
    ],
    stack: ["Java", "Spring Boot", "React.js"],
    liveUrl: "https://consultancy-dev.vercel.app/",
    accentColor: "#82D9FF",
  },
];
