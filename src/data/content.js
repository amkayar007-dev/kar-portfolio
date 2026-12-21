import { SiHtml5, SiJavascript, SiReact, SiGit, SiGithub, SiSpringboot, SiPostgresql, SiMysql, SiVite, SiEslint } from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";
import { DiJava } from "react-icons/di";
import { TbPlugConnected } from "react-icons/tb";
import capricoVideo from "../assets/Caprico.webm";
import capricoPoster from "../assets/Caprico.jpg";
import locatorVideo from "../assets/Locator.webm";
import locatorPoster from "../assets/Locator.jpg";
import nativesVideo from "../assets/Natives2.webm";
import nativesPoster from "../assets/Natives2.jpg";
import aboutPhoto from "../assets/IMG_7484-577x1024.jpg";

// All page content lives here. Edit this file; the components just render it.

export const profile = {
  name: "Karabo Moiloa",
  role: "Full-stack web technician",
  github: "https://github.com/amkayar007-dev",
};

export const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "tech", label: "Tech" },
  { id: "about", label: "About" },
];

// Exactly one project should have `latest: true`: it is featured beside the list.
// Optional fields: image (imported asset), liveUrl, repoUrl.
export const projects = [
  {
    id: "1",
    title: "Caprico Vitare",
    description:
      "A landing page for a consulting engineering company. The page features a responsive design and smooth scrolling navigation.",
    stack: ["HTML & CSS", "JavaScript", "React"],
    image: capricoVideo,
    poster: capricoPoster,
  },
  {
    id: "2",
    title: "Navigation simulator",
    description:
      "Real-time geospatial simulation service using Java, Spring Boot, and WebSockets to interpolate route coordinates and stream live driver location updates to a browser client.",
    image: locatorVideo,
    poster: locatorPoster,
    stack: ["Java", "Spring Boot", "WebSockets", "HTML & CSS"],
    repoUrl: "https://github.com/amkayar007-dev/NavigationSimulator",
  },
  {
    id: "3",
    title: "Natives SafetyNett",
    description:
      "SafetyNett is a geospatial application developed to demonstrate the use of backend technologies in building location-based services. The application provides a RESTful backend capable of retrieving and exploring place data through geographic coordinates, proximity searches and geographic boundary queries.",
    image: nativesVideo,
    poster: nativesPoster,
    stack: ["Java", "JavaScript", "React", "HTML & CSS"],
    latest: true,
    repoUrl: "https://github.com/amkayar007-dev/NativesSafetyNettAPI",
  },
];

// Grouped so visitors can scan by area. `Icon` is any react-icons component.
export const techGroups = [
  { label: "Front end", items: [["HTML5", SiHtml5], ["CSS3", FaCss3Alt], ["JavaScript", SiJavascript], ["React", SiReact]] },
  { label: "Back end", items: [["Java", DiJava], ["Spring Boot", SiSpringboot], ["WebSockets", TbPlugConnected], ["PostgreSQL", SiPostgresql], ["MySQL", SiMysql]] },
  { label: "Tools", items: [["Git", SiGit], ["GitHub", SiGithub], ["Vite", SiVite], ["ESLint", SiEslint]] },
];

// Set this to [] to hide "Where I've worked".
export const workplaces = [];

export const about = {
  image: aboutPhoto,
  imageAlt: "An orange Marty Supreme blimp against a blue sky",
  description:
    "I'm a software developer with a passion for backend systems. I currently freelance, building products for small businesses and working to bring technology to communities that have historically been left out of it. I want a career where I can use my creativity to craft elegant solutions and build software that matters. Away from the screen, I enjoy time with family and friends, reading and photography, and taking up a seasonal skill that keeps me challenged.",
  tldr: "Full-stack developer. Creative Guy ;)",
};
