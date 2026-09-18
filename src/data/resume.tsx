import { Icons } from "@/components/icons";
import { FileText, HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";

export const DATA = {
  name: "Ziad Elsayed Abo Elenien",
  initials: "ZE",
  url: "https://github.com/Ziad-AboElenien",
  location: "Egypt",
  locationLink: "https://www.google.com/maps/place/Egypt",
  cvDriveUrl: "https://drive.google.com/file/d/1l5Ob8rXgtU7ukVn32Y2-edlLGYpdG3gZ/view?usp=drivesdk",
  description:
    "Frontend Developer building responsive, performant, and user-friendly web applications with React and Next.js.",
  summary:
    "Junior Front-End Developer with a solid foundation in building responsive and user-friendly web interfaces. Hands-on experience with HTML, CSS, JavaScript, React, and Next.js through practical projects. Motivated to learn, grow, and contribute to real-world applications while writing clean, maintainable code.",
  avatarUrl: "/ziad.jpeg",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript", icon: Icons.javascript },
    { name: "Redux", icon: Icons.redux },
    { name: "Tailwind CSS", icon: Icons.tailwindcss },
    { name: "HTML5", icon: Icons.html5 },
    { name: "CSS3", icon: Icons.css3 },
    { name: "Git", icon: Icons.git },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "ziadelsayed202201590@gmail.com",
    tel: "+201007634616",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Ziad-AboElenien",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ziad-3lsayed",
        icon: Icons.linkedin,
        navbar: true,
      },
      CV: {
        name: "CV",
        url: "/cv",
        icon: FileText,
        navbar: true,
      },
      WhatsApp: {
        name: "WhatsApp",
        url: "https://wa.me/201007634616",
        icon: Icons.whatsapp,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:ziadelsayed202201590@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Uneeq Interns",
      href: "",
      badges: [],
      location: "Remote",
      title: "Frontend Developer Intern",
      logoUrl: "",
      start: "Feb 2026",
      end: "Mar 2026",
      description:
        "Contributed to real-world projects in a professional work environment and developed an e-learning platform as part of a collaborative team project.",
    },
    {
      company: "Afaq Wear",
      href: "",
      badges: [],
      location: "Remote",
      title: "Frontend Developer Intern",
      logoUrl: "",
      start: "2025",
      end: "2025",
      description:
        "Trained on collaborative teamwork, applying Git and GitHub for version control, and learned performance optimization techniques and core software engineering principles.",
    },
    {
      company: "Self-Employed",
      href: "",
      badges: [],
      location: "Remote",
      title: "Freelance Frontend Developer",
      logoUrl: "",
      start: "2025",
      end: "2026",
      description:
        "Worked for one year as a freelance frontend developer, delivering responsive and user-friendly web interfaces for various clients using HTML, CSS, JavaScript, and React.",
    },
  ],
  education: [
    {
      school: "October 6 University",
      href: "https://www.o6u.edu.eg/",
      degree: "Bachelor of Computer Science",
      logoUrl: "",
      start: "2022",
      end: "2026",
    },
  ],
  projects: [
    {
      title: "FreshCart",
      href: "https://fresh-cart-brown-six.vercel.app/",
      dates: "E-Commerce Platform",
      active: true,
      description:
        "Full-featured e-commerce platform with 18 pages, 500+ product listings across 15+ categories, complete with cart, wishlist, checkout, and order tracking.",
      technologies: ["Next.js", "Redux", "TanStack Query", "Tailwind CSS", "React Hook Form", "Zod", "Axios"],
      links: [
        {
          type: "Website",
          href: "https://fresh-cart-brown-six.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/freshcart.png",
      video: "",
    },
    {
      title: "Tadrebk",
      href: "https://tadrebk.vercel.app/",
      dates: "Internship Marketplace",
      active: true,
      description:
        "Full-stack internship marketplace connecting students with companies, with JWT authentication, Google One Tap sign-in, role-based dashboards, real-time search & filtering, and PDF resume file-proxy.",
      technologies: ["Next.js 16", "React 19", "Redux Toolkit", "TypeScript", "Tailwind v4"],
      links: [
        {
          type: "Website",
          href: "https://tadrebk.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/tadrebk.png",
      video: "",
    },
    {
      title: "Social Media App",
      href: "https://social-app-delta-taupe.vercel.app/",
      dates: "Web Application",
      active: true,
      description:
        "Full-featured social media platform with secure JWT authentication, supporting posts, comments, and likes interactions with global state management.",
      technologies: ["React", "Redux Toolkit", "React Router", "Tailwind CSS", "Axios", "Formik", "Yup", "JWT"],
      links: [
        {
          type: "Website",
          href: "https://social-app-delta-taupe.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/socialapp.png",
      video: "",
    },
    {
      title: "VoteX",
      href: "https://drive.google.com/file/d/11SYFnPXQXK_DooTxpeWXVDOMngdpx7km/view?usp=drivesdk",
      dates: "Graduation Project",
      active: true,
      description:
        "Web-based intelligent and secure electronic voting system combining blockchain technology and AI to ensure transparent, tamper-resistant elections. Features blockchain-based vote storage, AI-powered biometric voter authentication, and an intelligent chatbot assistant to guide voters through the process.",
      technologies: ["Blockchain", "AI", "Cybersecurity", "Software Engineering"],
      links: [
        {
          type: "Documentation",
          href: "https://drive.google.com/file/d/11SYFnPXQXK_DooTxpeWXVDOMngdpx7km/view?usp=drivesdk",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  certifications: [
    {
      title: "Frontend Developer",
      org: "Digital Egypt Pioneers Initiative (DEPI)",
      location: "In collaboration with EYouth",
      period: "Dec 2025 — Jun 2026",
      description:
        "160+ hours training in React.js, JavaScript ES6+, HTML5, CSS3, and Git, building 3 front-end applications with a 5-member team.",
    },
    {
      title: "Frontend Development Diploma",
      org: "Route Academy",
      location: "6-month program",
      period: "",
      description:
        "Covering HTML5, CSS3, JavaScript ES6+, React.js, Next.js, and Redux with 200+ hours of training and 5+ real-world projects. Recognized as a top performer.",
    },
  ],
  hackathons: [],
} as const;