import {
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJs,
  FaPython,
  FaTools
} from "react-icons/fa";
import { SiMysql, SiPostman } from "react-icons/si";

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" }
];

export const skills = [
  {
    category: "Programming Languages",
    items: [
      { name: "Python", icon: FaPython },
      { name: "SQL", icon: FaDatabase },
      { name: "JavaScript", icon: FaJs }
    ]
  },
  {
    category: "SQL",
    items: [
      { name: "SELECT, WHERE and ORDER BY", icon: FaDatabase },
      { name: "Grouping and HAVING", icon: FaDatabase },
      { name: "Joins and subqueries", icon: FaDatabase },
      { name: "Aggregate functions", icon: FaDatabase },
      { name: "Window functions", icon: FaDatabase }
    ]
  },
  {
    category: "Databases",
    items: [
      { name: "Microsoft SQL Server", icon: FaDatabase },
      { name: "MySQL", icon: SiMysql },
      { name: "Oracle SQL (basics)", icon: FaDatabase }
    ]
  },
  {
    category: "AI Fundamentals",
    items: [
      { name: "AI and machine learning basics", icon: FaTools },
      { name: "Deep learning basics", icon: FaTools },
      { name: "Generative AI and LLMs", icon: FaTools }
    ]
  },
  {
    category: "Web Technologies",
    items: [
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "REST APIs", icon: FaDatabase }
    ]
  },
  {
    category: "Tools",
    items: [
      { name: "PyCharm", icon: FaTools },
      { name: "MySQL Workbench", icon: FaDatabase },
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Postman", icon: SiPostman }
    ]
  }
];

export const projects = [
  {
    title: "Bone Fracture Detection and Classification Using Deep Learning",
    description:
      "An application that identifies and classifies bone fractures in X-ray images using YOLOv5 and OpenCV. Served as team lead for a four-member team and co-authored a related research paper.",
    tech: ["Python", "YOLOv5", "PyTorch", "OpenCV", "Django", "MySQL"],
    github: "https://github.com/ravitejamanthu/BoneFracture",
    demo: ""
  },
  {
    title: "On-Road Vehicle Help Assistance (Breakdown Buddy)",
    description:
      "A web-based vehicle breakdown assistance application built with Flask and MySQL.",
    tech: ["Python", "Flask", "MySQL", "HTML", "CSS"],
    github: "https://github.com/ravitejamanthu/BreakDown-Buddy",
    demo: ""
  }
];
