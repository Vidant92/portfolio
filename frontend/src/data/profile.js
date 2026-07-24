import {
  SiLeetcode,
  SiGithub,
  SiGeeksforgeeks,
  SiCodeforces,
  SiX
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { Mail, Phone } from "lucide-react";

export const profile = {
  name: "Vidant Bhardwaj",
  initials: "VB",
  status: "Final Year B.Tech CS Student · Open to SDE / Full-Stack Internships",
  headline: "Final Year B.Tech Computer Science Student",
  heroIntro:
    "Final-year CS student specializing in full-stack architecture, high-throughput APIs, and AI integration. 500+ DSA problems solved, hackathon finalist, building production-ready web platforms.",
  aboutQuote:
    "Engineering elegant systems for complex problems.",
  about: [
    "I'm a final-year B.Tech Computer Science student at IMS Engineering College. My engineering focus spans full-stack web platforms, scalable Node & Java backends, and practical AI applications including computer vision and automated document intelligence.",
    "With 500+ DSA problems solved across LeetCode & GeeksforGeeks and multiple national hackathon finals under my belt, I thrive on delivering clean, resilient code engineered for performance and real-world scale."
  ],
  currentlyLearning: "System Design & distributed systems fundamentals",
  location: "Ghaziabad, Uttar Pradesh, India",
  email: "bhardwajvidant39@gmail.com",
  phone: "+91 7703866734",
  highlights: [
    { value: "500+", label: "DSA problems solved", caption: "across LeetCode & GfG" },
    { value: "1548", label: "LeetCode rating", caption: "Weekly Contest 402, rank 4939" },
    { value: "2", label: "Hackathon finals", caption: "HRIT · SRM national round" },
    { value: "8.45", label: "CGPA", caption: "B.Tech CSE, IMS Engineering College" }
  ]
};

export const milestones = {
  achievements: [
    {
      title: "500+ DSA Problems Solved",
      org: "LeetCode & GeeksforGeeks",
      date: "Ongoing"
    },
    {
      title: "1548 Rated · Weekly Contest Rank 4939",
      org: "LeetCode Weekly Contest 402",
      date: "2026"
    },
    {
      title: "Top 9 Finalist",
      org: "HRIT College Hackathon",
      date: "2025"
    },
    {
      title: "National Hackathon Finalist",
      org: "SRM Institute of Science & Technology, Delhi-NCR",
      date: "2025"
    },
    {
      title: "Rank 287 / 10,590+ participants",
      org: "CodeQuezt Coding Challenge · Naukri Campus",
      date: "2025"
    }
  ],
  education: [
    {
      institution: "IMS Engineering College",
      degree: "B.Tech, Computer Science & Engineering",
      duration: "2023 — 2027",
      grade: "CGPA: 8.45 / 10"
    },
    {
      institution: "Sainik School Sujanpur Tira",
      degree: "Class XII",
      duration: "2023",
      grade: "Grade A"
    },
    {
      institution: "Sainik School Sujanpur Tira",
      degree: "Class X",
      duration: "2021",
      grade: "Grade A"
    }
  ]
};

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/vidant-bhardwaj-b64970380/", icon: FaLinkedin },
  { name: "LeetCode", href: "https://leetcode.com/u/vidant/", icon: SiLeetcode },
  { name: "GitHub", href: "https://github.com/Vidant92", icon: SiGithub },
  { name: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/profile/vidant39?tab=activity", icon: SiGeeksforgeeks },
  { name: "Codeforces", href: "https://codeforces.com/profile/bhardwajvidant39", icon: SiCodeforces },
  { name: "Twitter", href: "https://x.com/vidant92", icon: SiX }
];

export const contactMethods = [
  { name: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { name: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone }
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Coding", href: "#coding-profiles" },
  { label: "Contact", href: "#contact" }
];
