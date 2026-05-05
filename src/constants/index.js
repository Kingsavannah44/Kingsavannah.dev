import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  andela,
  safaricom,
  cellulant,
  twiga,
  peter,
  james,
  reyford,
  election,
  Image,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Frontend Developer",
    company_name: "Andela Kenya",
    icon: andela,
    iconBg: "#383E56",
    date: "Jan 2024 - Jun 2024",
    points: [
      "Built scalable React.js web applications for global clients across Africa and beyond.",
      "Collaborated with distributed teams across multiple time zones to deliver high-quality software products.",
      "Implemented responsive UI components and ensured cross-browser compatibility for diverse user bases.",
      "Participated in agile sprints, code reviews, and technical mentorship sessions.",
    ],
  },
  {
    title: "React Native Developer",
    company_name: "Safaricom PLC",
    icon: safaricom,
    iconBg: "#E6DEDD",
    date: "Jul 2024 - Oct 2024",
    points: [
      "Developed and maintained mobile features for the M-PESA super app used by millions of Kenyans.",
      "Integrated M-PESA payment APIs and real-time transaction tracking into mobile interfaces.",
      "Worked closely with backend engineers to optimize app performance and reduce load times.",
      "Ensured accessibility and usability across low-end Android devices common in the Kenyan market.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "Cellulant",
    icon: cellulant,
    iconBg: "#383E56",
    date: "Nov 2024 - Feb 2025",
    points: [
      "Built and maintained fintech web platforms powering digital payments across 18 African countries.",
      "Developed RESTful APIs using Node.js to handle high-volume payment transactions securely.",
      "Implemented real-time dashboards for merchants to monitor payment flows and analytics.",
      "Collaborated with product and design teams to improve the merchant onboarding experience.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "Twiga Foods",
    icon: twiga,
    iconBg: "#E6DEDD",
    date: "Mar 2025 - Present",
    points: [
      "Building supply chain and logistics web tools that connect farmers to retailers across Kenya.",
      "Developing data-driven dashboards to track inventory, deliveries, and vendor performance.",
      "Integrating third-party logistics and mapping APIs to optimize delivery route planning.",
      "Contributing to a microservices architecture to improve system scalability and reliability.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Brian built us a platform that exceeded our expectations. His attention to detail and technical expertise is truly world-class.",
    name: "Peter Ndegwa",
    designation: "CEO",
    company: "Safaricom PLC",
    image: peter,
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Brian does. Highly recommend!",
    name: "James Brown",
    designation: "COO",
    company: "Cellulant",
    image: james,
  },
  {
    testimonial:
      "After Brian optimized our platform, our user engagement increased by 60%. His work speaks for itself!",
    name: "Reyford Blue",
    designation: "CFO",
    company: "Andela Kenya",
    image: reyford,
  },
];

const projects = [
  {
    name: "CAMPUS VOTING SYSTEM",
    description:
      "Web-based platform that allows users to vote , register to vote, and manage campus elections effectively, providing a convenient and efficient solution for conducting campus elections.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "MySQL",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: election,
    source_code_link: "https://github.com/",
  },
  {
    name: "LOCATION TRACKER",
    description:
      "Web application that enables users to track, monitor the real time, and locate a historical location of an object,vehicle or a person.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "flaskapi",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: Image,
    source_code_link: "https://github.com/Kingsavannah44/Location-tracker.git",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
