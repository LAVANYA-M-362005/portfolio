import React from "react";

// FontAwesome Icons
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, 
  FaJava, FaPython, FaGitAlt, FaGithub, 
  FaLinkedin, FaTwitter 
} from "react-icons/fa";

// Simple Icons
import { 
  SiSpringboot, SiExpress, SiMysql, SiMongodb, 
  SiCplusplus, SiC, SiVscodium, SiPostman, 
  SiFigma, SiVercel 
} from "react-icons/si";

import { GiMaterialsScience } from "react-icons/gi";

// -------------------- NAV ITEMS --------------------
export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// -------------------- SKILLS DATA --------------------
export const skillsData = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
      { name: "ReactJS", icon: <FaReact className="text-blue-400" /> },
      { name: "Material UI", icon: <GiMaterialsScience className="text-blue-400" /> },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node JS", icon: <FaNodeJs className="text-green-400" /> },
      { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
      { name: "ExpressJS", icon: <SiExpress className="text-gray-300" /> },
      { name: "SQL", icon: <SiMysql className="text-blue-500" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "C++", icon: <SiCplusplus className="text-blue-500" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
      { name: "C", icon: <SiC className="text-gray-500" /> },
      { name: "Java", icon: <FaJava className="text-red-500" /> },
      { name: "Python", icon: <FaPython className="text-yellow-400" /> },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-red-500" /> },
      { name: "GitHub", icon: <FaGithub className="text-white" /> },
      { name: "VS Code", icon: <SiVscodium className="text-blue-500" /> },
      { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
      { name: "Figma", icon: <SiFigma className="text-pink-500" /> },
      { name: "Vercel", icon: <SiVercel className="text-black" /> },
    ],
  },
];

// -------------------- PROJECTS --------------------
// -------------------- PROJECTS --------------------
export const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description: "A responsive personal portfolio built with React and CSS.",
    tech: ["React", "CSS", "Vite"],
    image: "https://images.pexels.com/photos/18512790/pexels-photo-18512790.jpeg?cs=srgb&dl=pexels-markus-winkler-1430818-18512790.jpg&fm=jpg",
    github: "https://github.com/username/portfolio",
    demo: "https://yourwebsite.com",
  },
  {
    id: 2,
    title: "E-commerce Website",
    description: "Online shopping platform with product pages, cart and checkout integration.",
    tech: ["React", "Node.js", "MongoDB"],
    image: "https://news4masses.com/wp-content/uploads/2020/12/Food-e-commerce-1068x712.jpg",
    github: "https://github.com/username/ecommerce",
    demo: "https://your-ecommerce-demo.com",
  },
  {
    id: 3,
    title: "Expense Tracker App",
    description: "A personal finance tracker to record expenses, budgets and analytics.",
    tech: ["React", "Express", "Firebase"],
    image: "https://e0.pxfuel.com/wallpapers/965/212/desktop-wallpaper-get-income-expense-tracker.jpg",
    github: "https://github.com/username/expense-tracker",
    demo: "https://expense-demo.com",
  },
  {
    id: 4,
    title: "Plant Disease Detection AI",
    description: "AI-based image classification system for detecting plant leaf diseases.",
    tech: ["Python", "TensorFlow", "Flask"],
    image: "https://www.aci-bd.com/assets/images/rnd/2023/uai.jpg",
    github: "https://github.com/username/plant-disease-ai",
    demo: "https://plant-ai-demo.com",
  },
];


// -------------------- SOCIAL LINKS --------------------
export const socialLinks = [
  { name: "GitHub", url: "https://github.com/username", icon: <FaGithub /> },
  { name: "LinkedIn", url: "https://linkedin.com/in/username", icon: <FaLinkedin /> },
  { name: "Twitter", url: "https://twitter.com/username", icon: <FaTwitter /> },
];