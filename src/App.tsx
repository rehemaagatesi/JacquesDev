/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Download, Github, Linkedin, Twitter, Youtube, Code2, Palette, Globe, Megaphone, Calendar, Phone, Mail, MapPin, Quote, X, Search } from "lucide-react";
import Fuse from "fuse.js";
import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import meBg from "./images/me.png";


const stats = [
  { num: 12, text: "Years of experience" },
  { num: 26, text: "Projects completed" },
  { num: 8, text: "Technologies mastered" },
  { num: 500, text: "Code commits" },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
    }
  }
};

const services = [
  { id: "01", title: "Web Development", description: "Building robust and scalable web applications using the latest technologies.", icon: <Code2 /> },
  { id: "02", title: "UI/UX Design", description: "Creating intuitive and visually appealing user interfaces for better engagement.", icon: <Palette /> },
  { id: "03", title: "Logo Design", description: "Crafting unique brand identities that resonate with your audience.", icon: <Globe /> },
  { id: "04", title: "SEO", description: "Optimizing your digital presence to rank higher and reach more customers.", icon: <Megaphone /> },
];

const resumeData = {
  experience: {
    title: "My experience",
    description: "A decade of building software across various industries, focusing on scalable solutions and user-centric design.",
    items: [
      { 
        company: "Tech Solutions Inc.", 
        position: "Senior Full Stack Developer", 
        duration: "2021 - Present",
        responsibilities: [
          "Led a team of 5 developers in redesigning the core enterprise dashboard, resulting in a 40% performance boost.",
          "Implemented microservices architecture using Node.js and Docker to improve system scalability.",
          "Collaborated with UX designers to ensure WCAG accessibility compliance across all web properties."
        ],
        technologies: ["React", "Node.js", "Docker", "Typescript"],
        link: "https://tech-solutions-inc.com"
      },
      { 
        company: "Web Design Studio", 
        position: "Front-end Developer", 
        duration: "2018 - 2021",
        responsibilities: [
          "Developed high-fidelity responsive websites for clients in the fashion and real estate sectors.",
          "Optimized asset delivery pipelines, reducing initial page load times by an average of 1.5 seconds.",
          "Mentored junior developers on best practices for CSS architecture and React component design."
        ],
        technologies: ["React", "Next.js", "Tailwind CSS", "GSAP"],
        link: "#"
      },
      { 
        company: "E-commerce Giant", 
        position: "Junior Web Developer", 
        duration: "2015 - 2018",
        responsibilities: [
          "Assisted in the maintenance and optimization of a high-traffic e-commerce checkout flow.",
          "Contributed to the development of an internal UI library used by over 50 product teams.",
          "Reduced bug reports by 25% by implementing a comprehensive unit testing strategy."
        ],
        technologies: ["JavaScript", "Sass", "Jest", "PHP"],
        link: "#"
      },
    ]
  },
  education: {
    title: "My education",
    description: "Academic background and continuous learning journey, focusing on computer science and professional certifications.",
    items: [
      { institution: "Online Course Platform", degree: "Full Stack Web Development BootCamp", duration: "2023" },
      { institution: "Meta Professional Certificate", degree: "Advanced React & UI/UX Design", duration: "2022" },
      { institution: "University of Tech", degree: "BSc in Computer Science", duration: "2011 - 2015" },
      { institution: "AWS Certification", degree: "Certified Developer - Associate", duration: "2021" },
    ]
  },
  skills: {
    title: "My skills",
    description: "Technologies I use to bring ideas to life, showcasing my level of mastery.",
    items: [
      { name: "Html 5", mastery: 100, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "Css 3", mastery: 95, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "Javascript", mastery: 92, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "Typescript", mastery: 88, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "React.js", mastery: 90, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", mastery: 85, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "Tailwind.css", mastery: 95, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Node.js", mastery: 82, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "MongoDB", mastery: 78, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "Figma", mastery: 75, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    ]
  },
  about: {
    title: "About me",
    description: "Get to know the person behind the code.",
    info: [
      { fieldName: "Name", fieldValue: "Jacques NKINZINGABO" },
      { fieldName: "Phone", fieldValue: "0793483322" },
      { fieldName: "Experience", fieldValue: "12+ Years" },
      { fieldName: "Twitter", fieldValue: "@jacques_dev" },
      { fieldName: "Nationality", fieldValue: "Rwandan" },
      { fieldName: "Email", fieldValue: "nkinzingabo3322@gmail.com" },
      { fieldName: "Freelance", fieldValue: "Available" },
      { fieldName: "Languages", fieldValue: "English, French, Kinyarwanda" },
    ]
  }
};

const projects = [
  {
    num: "01",
    category: "frontend",
    subCategory: "Dashboard",
    title: "Modern Dashboard",
    description: "A comprehensive data visualization dashboard for tracking real-time financial metrics with interactive charts.",
    stack: [
        { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" }, 
        { name: "Tailwind.css", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" }, 
        { name: "Chart.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" }
    ],
    details: {
      challenges: "The primary challenge was managing high volumes of real-time data which caused significant lag in the initial React implementation.",
      solutions: "I implemented custom WebGL rendering for the most data-intensive charts and optimized React re-renders using memo and useMemo. I also integrated a WebSocket-based data stream to keep the UI synchronized without polling.",
      impact: "Reduced dashboard load time from 5 seconds to 800ms and maintained a steady 60fps even with 100k+ data points active in the view."
    },
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2940&auto=format&fit=crop",
    live: "https://modern-dashboard-demo.vercel.app",
    github: "https://github.com/jacques/modern-dashboard",
  },
  {
    num: "02",
    category: "fullstack",
    subCategory: "E-commerce",
    title: "E-commerce Platform",
    description: "Built a scalable e-commerce solution with integrated payment gateways and real-time inventory management.",
    stack: [
        { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" }, 
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" }, 
        { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" }
    ],
    details: {
      challenges: "Handling high-concurrency during flash sales led to race conditions in inventory management and slow response times from the legacy database.",
      solutions: "I implemented a distributed Redis-based locking system to prevent overselling and optimized MongoDB queries with compound indexing. I also introduced a microservices architecture to decouple the checkout process from the product discovery service.",
      impact: "The platform successfully handled 10,000+ concurrent users during a holiday sale without a single drop in system availability or inventory mismatch."
    },
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=3089&auto=format&fit=crop",
    live: "https://shop-next-app.vercel.app",
    github: "https://github.com/jacques/next-shop",
  },
  {
    num: "03",
    category: "ui/ux",
    subCategory: "Mobile App",
    title: "Travel App Concept",
    description: "Designed and prototyped a user-centric travel application focusing on seamless booking experiences.",
    stack: [
        { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" }, 
        { name: "Adobe XD", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg" }, 
        { name: "ProtoPie", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-line.svg" }
    ],
    details: {
      challenges: "Initial research showed that users found the multi-step travel search filters overwhelming, leading to high bounce rates in the early stages of booking.",
      solutions: "I conducted extensive user testing and redesigned the search flow to be progressive and contextual. I also implemented a 'Saved search' feature and automated suggestions based on travel history.",
      impact: "The redesign led to a 25% increase in conversion rates from search results to confirmed bookings and improved user satisfaction scores by 40%."
    },
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop",
    live: "https://travel-concept.framer.website",
    github: "https://github.com/jacques/travel-app-prototype",
  },
  {
    num: "04",
    category: "fullstack",
    subCategory: "SaaS",
    title: "IoT Smart Home",
    description: "A centralized platform to control and monitor smart home devices with real-time energy consumption analytics.",
    stack: [
        { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" }, 
        { name: "Socket.io", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" }, 
        { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" }
    ],
    details: {
      challenges: "Syncing states across multiple devices in real-time while maintaining low battery consumption for edge devices was a major hurdle.",
      solutions: "I optimized the MQTT broker communication and implemented a custom event-driven architecture using Socket.io for the frontend. I also designed a relational schema that allows for efficient time-series data aggregation.",
      impact: "Integrated over 50+ different device types and reduced average command latency to under 150ms globally."
    },
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=2934&auto=format&fit=crop",
    live: "https://smart-home-demo.vercel.app",
    github: "https://github.com/jacques/iot-smart-home",
  },
  {
    num: "05",
    category: "frontend",
    subCategory: "Productivity",
    title: "AI Writing Assistant",
    description: "A sophisticated text editor integrated with large language models to provide real-time suggestions and tone analysis.",
    stack: [
        { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" }, 
        { name: "OpenAI API", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" }, 
        { name: "Tailwind.css", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" }
    ],
    details: {
      challenges: "Maintaining responsiveness in the UI while processing large blocks of text for real-time AI suggestions was the primary technical hurdle. Latency from API calls often made the editor feel 'stuck' during active typing.",
      solutions: "I implemented a debounced background processing system using Web Workers to handle text analysis without blocking the main thread. I also designed a streaming UI that displays partial AI suggestions as they arrive, significantly improving the perceived performance.",
      impact: "Increased user writing speed by 35% on average and helped over 5,000 professional writers maintain a consistent tone across their documents."
    },
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2940&auto=format&fit=crop",
    live: "https://ai-scribe.demo.com",
    github: "https://github.com/jacques/ai-scribe",
  },
  {
    num: "06",
    category: "fullstack",
    subCategory: "Logistics",
    title: "Eco-Track Logistics",
    description: "A fleet management system focused on carbon footprint reduction and route optimization for logistics companies.",
    stack: [
        { name: "Typescript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" }, 
        { name: "Google Maps", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" }, 
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" }
    ],
    details: {
      challenges: "The existing routing algorithms were optimized solely for time, neglecting the complex variables involved in fuel consumption, such as terrain grade and vehicle load.",
      solutions: "Developed a custom routing engine that integrates elevation data and weight-to-drag ratios to calculate the most energy-efficient paths. I also built a real-time tracking dashboard using high-frequency GPS data.",
      impact: "Helped partner logistics firms reduce their fleet-wide fuel consumption by 18% and accurately report Scope 3 emissions for sustainability compliance."
    },
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2940&auto=format&fit=crop",
    live: "https://eco-track-logistics.com",
    github: "https://github.com/jacques/eco-track",
  },
  {
    num: "07",
    category: "ui/ux",
    subCategory: "Wireframing",
    title: "Eco-Home Hub Wireframes",
    description: "Detailed low-fidelity wireframes for a sustainable living application, focusing on user flow and accessibility.",
    stack: [
        { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" }, 
        { name: "Miro", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" }
    ],
    details: {
      challenges: "Mapping out complex energy consumption data in a way that was easy for non-technical users to grasp without overwhelming them.",
      solutions: "I used an iterative wireframing process, starting with core functionality and progressively adding layers of information. I focused on clear hierarchy and intuitive navigation patterns.",
      impact: "Provided a clear roadmap for the development team and reduced design-to-development friction by 30%."
    },
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2940&auto=format&fit=crop",
    live: "#",
    github: "#",
  },
  {
    num: "08",
    category: "ui/ux",
    subCategory: "Prototyping",
    title: "SwiftPay Mobile Prototype",
    description: "High-fidelity interactive prototype of a mobile payment app, featuring smooth transitions and micro-interactions.",
    stack: [
        { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" }, 
        { name: "ProtoPie", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
        { name: "After Effects", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg" }
    ],
    details: {
      challenges: "Creating a seamless 'tap-to-pay' experience that felt secure yet remarkably fast on different screen sizes.",
      solutions: "I built high-fidelity prototypes to test gesture-based interactions and used haptic feedback simulations to enhance the sense of security and confirmation.",
      impact: "Secured stakeholder approval for the final design and helped the QA team identify edge-case interaction bugs before coding started."
    },
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2748&auto=format&fit=crop",
    live: "#",
    github: "#",
  },
];

const testimonials = [
  {
    quote: "Jacques is an exceptional developer who consistently delivers high-quality code. His attention to detail and problem-solving skills are top-notch.",
    name: "Sarah Johnson",
    position: "CEO, TechNova Solutions",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    quote: "Working with Jacques was a pleasure. He understood our requirements perfectly and built a scalable solution that exceeded our expectations.",
    name: "David Chen",
    position: "Product Manager, Global E-com",
    avatar: "https://i.pravatar.cc/150?u=david"
  },
  {
    quote: "A true professional. Jacques not only writes great code but also communicates effectively throughout the project lifecycle.",
    name: "Emily Williams",
    position: "CTO, Creative Minds",
    avatar: "https://i.pravatar.cc/150?u=emily"
  }
];

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [resumeTab, setResumeTab] = useState("experience");
  const [projectFilter, setProjectFilter] = useState("all");
  const [projectSubFilter, setProjectSubFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"category" | "title" | "num">("num");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInChallenges, setSearchInChallenges] = useState(true);
  const [searchInSolutions, setSearchInSolutions] = useState(true);
  const [isCaseSensitive, setIsCaseSensitive] = useState(false);
  const [useOrLogic, setUseOrLogic] = useState(true);
  const [currentProject, setCurrentProject] = useState(0);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [isFiltering, setIsFiltering] = useState(false);

  // Trigger brief visual feedback when filtering
  useEffect(() => {
    setIsFiltering(true);
    const timer = setTimeout(() => setIsFiltering(false), 450);
    return () => clearTimeout(timer);
  }, [projectFilter, projectSubFilter, searchQuery, searchInChallenges, searchInSolutions, isCaseSensitive, useOrLogic]);

  // Contact form state
  const [formData, setFormData] = useState<Record<string, string>>({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    service: "Select a service",
    message: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Show toast notification after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      toast((t) => (
        <div className="flex items-center gap-3">
          <Phone size={20} />
          <span className="text-sm">
            Want to buy Jacques a coffee?{' '}
            <a href="tel:0793483322" className="underline font-bold">Call 0793483322</a>
          </span>
        </div>
      ), {
        duration: 5000,
        position: 'top-center',
      });
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleDownloadCV = () => {
    // Generates a styled HTML "digital card" matching the app's aesthetic
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jacques NKINZINGABO - Digital CV Card</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Inter:wght@400;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; background: #121212; color: #ffffff; margin: 0; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .accent { color: #00ff99; }
        .card-gradient { background: linear-gradient(135deg, #1c1c22 0%, #232329 100%); }
    </style>
</head>
<body class="min-h-screen flex items-center justify-center p-4">
    <div class="card-gradient w-full max-w-sm p-8 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden">
        {/* Ambient background blur */}
        <div class="absolute -top-24 -right-24 w-48 h-48 bg-[#00ff99]/10 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-24 -left-24 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
        
        <div class="relative z-10">
            <header class="mb-10">
                <h1 class="text-4xl font-bold mb-1 tracking-tighter">Jacques <span class="accent">NKINZINGABO</span></h1>
                <p class="text-xs font-bold uppercase tracking-[0.3em] text-[#00ff99]/80 mono italic">Software Developer</p>
            </header>

            <section class="mb-10">
                <h2 class="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 mb-6 mono border-b border-white/5 pb-2">Education & Certs</h2>
                <div class="space-y-4">
                    <div class="flex flex-col">
                        <span class="text-[10px] accent mono font-bold">2023</span>
                        <span class="text-sm font-bold text-white/90">Full Stack Web Development</span>
                    </div>
                    <div class="flex flex-col">
                        <span class="text-[10px] accent mono font-bold">2022</span>
                        <span class="text-sm font-bold text-white/90">Advanced React & UI/UX</span>
                    </div>
                </div>
            </section>

            <section class="mb-10">
                <h2 class="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 mb-6 mono border-b border-white/5 pb-2">Technical Core</h2>
                <div class="flex flex-wrap gap-2">
                    <span class="text-[9px] px-2 py-1 bg-white/5 rounded border border-white/10 font-bold mono">REACT/TS</span>
                    <span class="text-[9px] px-2 py-1 bg-white/5 rounded border border-white/10 font-bold mono">TAILWIND</span>
                    <span class="text-[9px] px-2 py-1 bg-white/5 rounded border border-white/10 font-bold mono">FIREBASE</span>
                    <span class="text-[9px] px-2 py-1 bg-white/5 rounded border border-white/10 font-bold mono">NODE.JS</span>
                </div>
            </section>

            <footer class="pt-8 border-t border-white/10 flex justify-between items-center">
                <div class="text-[10px] text-white/40 mono space-y-1">
                    <p class="tracking-tight italic">jacques@example.com</p>
                    <p class="tracking-widest uppercase">Kigali, Rwanda</p>
                </div>
                <div class="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                    <span class="accent text-sm font-bold">J.</span>
                </div>
            </footer>
        </div>
    </div>
</body>
</html>
    `.trim();

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Jacques_NKINZINGABO_Card.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev: Record<string, string>) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev: Record<string, string>) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const nameRegex = /^[A-Za-z\s]{2,}$/;
    const phoneRegex = /^\+?[\d\s-]{8,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.firstname.trim()) {
      newErrors.firstname = "First name is required.";
    } else if (!nameRegex.test(formData.firstname.trim())) {
      newErrors.firstname = "First name must be at least 2 characters and contain only letters.";
    }

    if (!formData.lastname.trim()) {
      newErrors.lastname = "Last name is required.";
    } else if (!nameRegex.test(formData.lastname.trim())) {
      newErrors.lastname = "Last name must be at least 2 characters and contain only letters.";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address (e.g., name@example.com).";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number (at least 8 digits).";
    }

    if (formData.service === "Select a service") {
      newErrors.service = "Please select a service from the list.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 20) {
      newErrors.message = "Please provide more details (minimum 20 characters).";
    }

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
        service: "Select a service",
        message: ""
      });
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const filteredProjects = (() => {
    // 1. Initial category and subcategory filtering
    const baseFiltered = projects.filter((p) => {
      const categoryMatch = projectFilter === "all" || p.category === projectFilter;
      const subCategoryMatch = projectSubFilter === "all" || p.subCategory === projectSubFilter;
      return categoryMatch && subCategoryMatch;
    });

    if (!searchQuery.trim()) return baseFiltered.sort((a, b) => {
      if (sortOrder === "category") return a.category.localeCompare(b.category);
      if (sortOrder === "title") return a.title.localeCompare(b.title);
      return parseInt(a.num) - parseInt(b.num);
    });

    // 2. Fuzzy Search using Fuse.js
    const fuseOptions = {
      keys: [
        { name: 'title', weight: 1.0 },
        { name: 'description', weight: 0.7 },
        { name: 'subCategory', weight: 0.5 },
        ...(searchInChallenges ? [{ name: 'details.challenges', weight: 0.4 }] : []),
        ...(searchInSolutions ? [{ name: 'details.solutions', weight: 0.4 }] : []),
      ],
      threshold: 0.4, // Adjust for more/less fuzziness
      distance: 100,
      ignoreLocation: true,
      useExtendedSearch: true,
      isCaseSensitive: isCaseSensitive,
      // If OR logic is enabled, we use Fuse's extended search syntax if needed
      // but by default Fuse is already quite flexible.
    };

    const fuse = new Fuse(baseFiltered, fuseOptions);
    const results = fuse.search(searchQuery);
    
    return results.map(r => r.item).sort((a, b) => {
      if (sortOrder === "category") return a.category.localeCompare(b.category);
      if (sortOrder === "title") return a.title.localeCompare(b.title);
      return parseInt(a.num) - parseInt(b.num);
    });
  })();

  const nextProject = () => {
    setCurrentProject((prev: number) => (prev + 1) % filteredProjects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev: number) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleFilterChange = (filter: string) => {
    setProjectFilter(filter);
    setProjectSubFilter("all");
    setCurrentProject(0);
  };

  const handleSubFilterChange = (subFilter: string) => {
    setProjectSubFilter(subFilter);
    setCurrentProject(0);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentProject(0);
  };

  const project = filteredProjects[currentProject] || projects[0];

  return (
    <main className="min-h-screen overflow-x-hidden">
      <Header />
      <Toaster position="top-center" />
      
      {/* Home Section */}
      <section
        id="home"
        className="h-full pt-44 pb-12 xl:pt-56 xl:pb-24 relative overflow-hidden"
      >
        <div className="absolute inset-0 z-0 bg-primary/80" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="container mx-auto h-full px-4 relative z-10">
            <div className="flex flex-col xl:flex-row gap-10 xl:gap-0 items-center xl:items-start justify-between">
              <div className="text-center xl:text-left order-2 xl:order-none">
                <span className="text-xl">Software Developer</span>
                <h1 className="h1 mb-6 mt-2">
                  Hello I'm <br />
                  <span className="text-accent underline decoration-accent/30 underline-offset-8">
                    Jacques NKINZINGABO
                  </span>
                </h1>
                <p className="max-w-[500px] mb-9 text-text-dim">
                  I excel at crafting elegant digital experiences and I am proficient in various programming languages and technologies.
                </p>

                <div className="flex flex-col xl:flex-row items-center gap-8">
                  <button
                    onClick={handleDownloadCV}
                    className="uppercase flex items-center gap-2 border border-accent text-accent px-8 py-3 rounded-full hover:bg-accent hover:text-primary transition-all duration-500 font-bold group"
                  >
                    <span>Download CV</span>
                    <Download className="text-xl group-hover:animate-bounce" />
                  </button>

                  <div className="flex gap-6">
                    {[
                      { icon: Github, url: "https://github.com/rehemaagatesi/JacquesDev" },
                      { icon: Linkedin, url: "#" },
                      { icon: Twitter, url: "#" },
                      { icon: Youtube, url: "#" }
                    ].map((social, idx) => (
                      <a
                        key={idx}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500"
                        title={`Visit ${['GitHub', 'LinkedIn', 'Twitter', 'YouTube'][idx]}`}
                      >
                        <social.icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="order-1 xl:order-none mb-8 xl:mb-0">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: {
                      delay: 0.4,
                      duration: 0.4,
                      ease: "easeIn",
                    },
                  }}
                  className="relative w-[300px] h-[300px] xl:w-[500px] xl:h-[500px]"
                >
                  <div className="absolute inset-0">
                    <img
                      src={meBg}
                      alt="Jacques"
                      className="w-full h-full object-cover rounded-full border-4 border-accent p-2 grayscale hover:grayscale-0 transition-all duration-500"
                    />
                  </div>

                  {/* Buy coffee / Call Jacques callout */}
                  <div className="absolute -bottom-6 -left-6 xl:-bottom-8 xl:-left-10 z-20">
                    <div className="bg-primary/80 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3 shadow-xl">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                          <span className="text-accent text-xl">☕</span>
                        </div>
                        <div className="leading-tight">
                          <p className="text-text-dim text-xs font-bold uppercase tracking-widest">Buy me a coffee</p>
                          <p className="text-sm font-bold text-text-main">
                            Call Jacques
                          </p>
                          <a
                            href="tel:0793483322"
                            className="inline-flex items-center gap-2 mt-1 text-accent underline font-bold"
                          >
                            0793483322
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <motion.svg
                    className="absolute inset-0 w-full h-full"
                    fill="transparent"
                    viewBox="0 0 506 506"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <motion.circle
                      cx="253"
                      cy="253"
                      r="250"
                      stroke="#00ff99"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ strokeDasharray: "24 10 10 10" }}
                      animate={{
                        strokeDasharray: [
                          "15 120 25 25",
                          "16 25 92 72",
                          "4 250 22 22",
                        ],
                        rotate: [120, 360],
                      }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        repeatType: "reverse",
                      }}
                    />
                  </motion.svg>
                </motion.div>
              </div>
            </div>
          </div>

          <div className="container mx-auto px-4 mt-12 mb-12 xl:mb-0">
            <div className="flex flex-wrap gap-6 max-w-[80vw] mx-auto xl:max-w-none">
              {stats.map((item, index) => (
                <div
                  key={index}
                  className="flex-1 flex gap-4 items-center justify-center xl:justify-start"
                >
                  <span className="text-4xl xl:text-6xl font-extrabold">
                    {item.num}
                  </span>
                  <p
                    className={`${item.text.length < 15 ? "max-w-[100px]" : "max-w-[150px]"} leading-snug text-text-dim`}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="container mx-auto px-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px]">
             {services.map((service, index) => (
               <div key={index} className="flex-1 flex flex-col justify-center gap-6 group">
                 <div className="w-full flex justify-between items-center">
                   <div className="text-5xl font-extrabold text-outline text-transparent group-hover:text-outline-hover transition-all duration-500">
                     {service.id}
                   </div>
                   <div className="w-[70px] h-[70px] rounded-full bg-white group-hover:bg-accent transition-all duration-500 flex justify-center items-center group-hover:-rotate-45">
                     <span className="text-primary text-3xl">↓</span>
                   </div>
                 </div>
                 <h2 className="text-[42px] font-bold leading-none text-text-main group-hover:text-accent transition-all duration-500 capitalize">
                   {service.title}
                 </h2>
                 <p className="text-text-dim">{service.description}</p>
                 <div className="border-b border-white/20 w-full"></div>
               </div>
             ))}
          </div>
        </motion.div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="min-h-[80vh] flex items-center justify-center py-12 xl:py-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="container mx-auto px-4"
        >
          <div className="flex flex-col xl:flex-row gap-[60px]">
             {/* menu */}
             <div className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6">
                <h2 className="h2 text-accent">Why hire me?</h2>
                <p className="text-text-dim">I bring a unique blend of technical expertise and creative problem-solving to every project.</p>
                <div className="flex flex-col gap-4">
                   {["experience", "education", "skills", "about"].map((tab) => (
                     <button 
                       key={tab}
                       onClick={() => setResumeTab(tab)}
                       className={`w-full px-4 py-3 rounded-lg text-lg capitalize font-bold transition-all duration-300 ${resumeTab === tab ? "bg-accent text-primary" : "bg-[#27272c] text-white hover:bg-accent/40"}`}
                     >
                       {tab}
                     </button>
                   ))}
                </div>
             </div>
             
             {/* content */}
             <div className="min-h-[70vh] w-full">
                {resumeTab === "experience" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-[30px] text-center xl:text-left">
                    <h3 className="text-4xl font-bold">{resumeData.experience.title}</h3>
                    <p className="max-w-[600px] text-text-dim mx-auto xl:mx-0">{resumeData.experience.description}</p>
                    <div className="flex flex-col gap-6">
                       {resumeData.experience.items.map((item, idx) => (
                         <div key={idx} className="bg-secondary py-8 px-10 rounded-xl flex flex-col gap-4 text-left border border-white/5 hover:border-accent/40 transition-all">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-white/10 pb-4">
                               <div>
                                 <h3 className="text-2xl font-bold text-accent">{item.position}</h3>
                                 <div className="flex items-center gap-3">
                                   <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                                   <p className="text-text-main font-medium">{item.company}</p>
                                 </div>
                               </div>
                               <span className="text-text-dim bg-white/5 px-4 py-1 rounded-full text-sm self-start md:self-center">{item.duration}</span>
                            </div>
                            
                            <ul className="flex flex-col gap-3 mt-2">
                              {item.responsibilities.map((res, i) => (
                                <li key={i} className="flex gap-3 text-text-dim text-sm">
                                  <span className="text-accent">•</span>
                                  {res}
                                </li>
                              ))}
                            </ul>

                            <div className="flex flex-wrap gap-2 mt-4">
                               {item.technologies.map((tech, i) => (
                                 <span key={i} className="text-[10px] uppercase tracking-wider bg-accent/10 text-accent px-2 py-1 rounded">
                                   {tech}
                                 </span>
                               ))}
                            </div>

                            {item.link && item.link !== "#" && (
                               <a 
                                 href={item.link} 
                                 target="_blank" 
                                 rel="noreferrer"
                                 className="text-accent hover:underline text-sm mt-2 inline-flex items-center gap-1"
                               >
                                 View Project <Globe size={14} />
                               </a>
                            )}
                         </div>
                       ))}
                    </div>
                  </motion.div>
                )}
                {resumeTab === "education" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-[30px] text-center xl:text-left">
                    <h3 className="text-4xl font-bold">{resumeData.education.title}</h3>
                    <p className="max-w-[600px] text-text-dim mx-auto xl:mx-0">{resumeData.education.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
                       {resumeData.education.items.map((item, idx) => (
                         <div key={idx} className="bg-secondary p-8 rounded-xl flex flex-col gap-2 text-left border border-white/5 hover:border-accent/40 transition-all">
                            <span className="text-accent text-sm font-mono font-bold">{item.duration}</span>
                            <h3 className="text-xl font-bold max-w-[260px]">{item.degree}</h3>
                            <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
                               <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                               <p className="text-text-dim text-sm">{item.institution}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                  </motion.div>
                )}
                {resumeTab === "skills" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-[30px]">
                     <div className="flex flex-col gap-[30px] text-center xl:text-left mb-4">
                        <h3 className="text-4xl font-bold">{resumeData.skills.title}</h3>
                        <p className="max-w-[600px] text-text-dim mx-auto xl:mx-0">{resumeData.skills.description}</p>
                     </div>
                     <motion.ul 
                       initial="hidden"
                       animate="visible"
                       variants={{
                         visible: {
                           transition: {
                             staggerChildren: 0.1,
                           },
                         },
                       }}
                       className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
                     >
                        {resumeData.skills.items.map((skill, idx) => (
                           <motion.li 
                             variants={{
                                hidden: { opacity: 0, scale: 0.8 },
                                visible: { opacity: 1, scale: 1 },
                             }}
                             key={idx} 
                             className="bg-secondary p-6 rounded-2xl flex flex-col justify-center items-center group relative cursor-pointer border border-white/5 hover:border-accent hover:shadow-[0_0_30px_rgba(0,255,153,0.15)] transition-all duration-500"
                           >
                              <div className="w-20 h-20 bg-primary/50 backdrop-blur-sm rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-all duration-500 overflow-hidden relative">
                                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <img 
                                  src={skill.icon} 
                                  alt={skill.name} 
                                  className="w-12 h-12 grayscale group-hover:grayscale-0 group-hover:drop-shadow-[0_0_8px_rgba(0,255,153,0.5)] transition-all duration-500 z-10" 
                                />
                              </div>
                              <div className="text-center w-full">
                                <span className="text-white font-bold uppercase tracking-wider text-xs block mb-3 group-hover:text-accent transition-colors">{skill.name}</span>
                                <div className="w-full bg-primary/50 h-1.5 rounded-full overflow-hidden">
                                   <motion.div 
                                      initial={{ width: 0 }}
                                      whileInView={{ width: `${skill.mastery}%` }}
                                      viewport={{ once: true }}
                                      transition={{ duration: 1.5, ease: [0.34, 1.56, 0.64, 1], delay: 0.3 + idx * 0.05 }}
                                      className="bg-accent h-full rounded-full"
                                   />
                                </div>
                                <span className="text-[9px] font-mono text-accent mt-2 block opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">{skill.mastery}% Mastery</span>
                              </div>
                           </motion.li>
                        ))}
                     </motion.ul>

                     {/* Education Highlights in Skills */}
                     <motion.div 
                       initial={{ opacity: 0, y: 20 }}
                       whileInView={{ opacity: 1, y: 0 }}
                       viewport={{ once: true }}
                       className="mt-12 pt-8 border-t border-white/10"
                     >
                        <h4 className="text-xl font-bold mb-6 text-accent flex items-center gap-2 text-center xl:text-left">
                          Top Certifications
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           {resumeData.education.items.slice(0, 2).map((edu, i) => (
                              <div key={i} className="flex flex-col gap-1 p-4 bg-[#232329] rounded-lg border border-white/5 hover:border-accent/30 transition-all duration-300">
                                 <span className="text-[10px] text-accent font-bold uppercase tracking-widest">{edu.duration}</span>
                                 <span className="text-sm font-bold text-white">{edu.degree}</span>
                                 <span className="text-[10px] text-text-dim">{edu.institution}</span>
                              </div>
                           ))}
                        </div>
                     </motion.div>
                  </motion.div>
                )}
                {resumeTab === "about" && (
                   <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-[30px] text-center xl:text-left">
                      <h3 className="text-4xl font-bold">{resumeData.about.title}</h3>
                      <p className="max-w-[600px] text-text-dim mx-auto xl:mx-0">{resumeData.about.description}</p>
                      <ul className="grid grid-cols-1 xl:grid-cols-2 gap-y-6 max-w-[620px] mx-auto xl:mx-0">
                         {resumeData.about.info.map((item, idx) => (
                           <li key={idx} className="flex items-center justify-center xl:justify-start gap-4">
                              <span className="text-text-dim">{item.fieldName}</span>
                              <span className="text-xl">{item.fieldValue}</span>
                           </li>
                         ))}
                      </ul>
                   </motion.div>
                )}
             </div>
          </div>
        </motion.div>
      </section>

      {/* Work Section */}
      <section id="work" className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="container mx-auto px-4"
        >
           <div className="flex flex-col gap-8 mb-12">
              <div className="flex flex-col xl:flex-row items-center justify-between gap-8">
                 <h2 className="text-4xl font-bold text-center xl:text-left">Selected Work</h2>
                 
                 {/* Search Bar & Scope */}
                 <div className="flex flex-col gap-4 w-full max-w-[500px]">
                    <div className="relative w-full group/search">
                       <input 
                         type="text" 
                         placeholder="Search projects by title, story, or tech..." 
                         value={searchQuery}
                         onChange={handleSearchChange}
                         className="w-full bg-secondary border border-white/10 rounded-full px-6 py-3 pl-12 pr-12 text-text-main focus:outline-none focus:border-accent transition-all"
                       />
                       <div className="absolute left-5 top-1/2 -translate-y-1/2 text-accent/60">
                         <Search size={18} />
                       </div>
                       {searchQuery && (
                         <button 
                           onClick={() => {
                             setSearchQuery("");
                             setCurrentProject(0);
                           }}
                           className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 text-text-dim hover:text-accent hover:bg-white/10 transition-all"
                           title="Clear search"
                         >
                           <X size={16} />
                         </button>
                       )}
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] font-bold uppercase tracking-widest text-text-dim px-4">
                        <div className="flex items-center gap-4">
                           <span className="opacity-40">Scope:</span>
                           <button 
                             onClick={() => setSearchInChallenges(!searchInChallenges)}
                             className={`flex items-center gap-2 transition-all group ${searchInChallenges ? "text-accent" : "hover:text-text-main"}`}
                           >
                             <div className={`w-3 h-3 rounded-sm border ${searchInChallenges ? "bg-accent border-accent shadow-[0_0_8px_rgba(0,255,153,0.3)]" : "border-white/20"} group-hover:border-accent transition-all`}></div>
                             Challenges
                           </button>
                           <button 
                             onClick={() => setSearchInSolutions(!searchInSolutions)}
                             className={`flex items-center gap-2 transition-all group ${searchInSolutions ? "text-accent" : "hover:text-text-main"}`}
                           >
                             <div className={`w-3 h-3 rounded-sm border ${searchInSolutions ? "bg-accent border-accent shadow-[0_0_8px_rgba(0,255,153,0.3)]" : "border-white/20"} group-hover:border-accent transition-all`}></div>
                             Solutions
                           </button>
                        </div>

                        <div className="flex items-center gap-4">
                           <span className="opacity-40">Flags:</span>
                           <button 
                             onClick={() => setIsCaseSensitive(!isCaseSensitive)}
                             className={`flex items-center gap-2 transition-all group ${isCaseSensitive ? "text-accent" : "hover:text-text-main"}`}
                             title="Toggle Case Sensitivity"
                           >
                             <div className={`w-3 h-3 rounded-sm border ${isCaseSensitive ? "bg-accent border-accent shadow-[0_0_8px_rgba(0,255,153,0.3)]" : "border-white/20"} group-hover:border-accent transition-all`}></div>
                             Case Sensitive
                           </button>
                           <button 
                             onClick={() => setUseOrLogic(!useOrLogic)}
                             className={`flex items-center gap-2 transition-all group ${useOrLogic ? "text-accent" : "hover:text-text-main"}`}
                             title="Match any term (OR) instead of all terms (AND)"
                           >
                             <div className={`w-3 h-3 rounded-sm border ${useOrLogic ? "bg-accent border-accent shadow-[0_0_8px_rgba(0,255,153,0.3)]" : "border-white/20"} group-hover:border-accent transition-all`}></div>
                             OR Match
                           </button>
                        </div>

                       {isFiltering && (
                          <motion.div 
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            className="ml-auto text-accent flex items-center gap-3 bg-accent/5 px-3 py-1 rounded-full border border-accent/10"
                          >
                            <motion.div 
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-3 h-3 border-2 border-accent border-t-transparent rounded-full"
                            />
                            <span className="text-[9px] font-mono tracking-tighter">OPTIMIZING RESULTS...</span>
                          </motion.div>
                       )}
                    </div>
                 </div>
              </div>

              {/* project filter */}
              <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-text-dim whitespace-nowrap">Sort by Category:</span>
                    <div className="flex flex-wrap gap-2">
                      {["all", "frontend", "fullstack", "ui/ux"].map((f) => (
                        <motion.button 
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          key={f}
                          onClick={() => handleFilterChange(f)}
                          className={`px-4 py-1.5 rounded-full border text-xs transition-all duration-300 relative group overflow-hidden ${
                              projectFilter === f 
                                ? "border-accent bg-accent text-primary font-bold shadow-[0_0_15px_rgba(0,255,153,0.3)]" 
                                : "border-white/10 text-text-dim hover:text-accent hover:border-accent/40"
                          }`}
                        >
                          <span className="relative z-10 capitalize">{f}</span>
                          {projectFilter === f && (
                             <motion.div 
                               layoutId="activeFilter"
                               className="absolute inset-0 bg-accent -z-0"
                               transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                             />
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-text-dim">Order:</span>
                    <select 
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value as any)}
                      aria-label="Sort projects by"
                      className="bg-secondary border border-white/10 rounded-md px-3 py-1 text-xs text-text-main focus:outline-none focus:border-accent"
                    >
                      <option value="num">Featured</option>
                      <option value="title">Alphabetical</option>
                      <option value="category">By Category</option>
                    </select>
                  </div>
                </div>

                {/* sub-categories secondary filter */}
                {projectFilter !== "all" && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-wrap justify-center xl:justify-start gap-3 pl-4 border-l border-accent/20"
                  >
                    {Array.from(new Set(projects.filter(p => p.category === projectFilter).map(p => p.subCategory))).concat("all").sort((a, b) => a === "all" ? -1 : b === "all" ? 1 : a.localeCompare(b)).map((sf) => (
                      <button 
                        key={sf}
                        onClick={() => handleSubFilterChange(sf)}
                        className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-md transition-all ${
                          projectSubFilter === sf 
                            ? "bg-accent/20 text-accent border border-accent/30" 
                            : "text-text-dim hover:text-accent bg-white/5 border border-white/5"
                        }`}
                      >
                        {sf}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
           </div>

           {filteredProjects.length > 0 ? (
             <div className={`transition-all duration-700 ease-in-out ${isFiltering ? "opacity-20 blur-md scale-[0.98] grayscale pointer-events-none" : "opacity-100 blur-0 scale-100 grayscale-0"}`}>
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={project.num}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="flex flex-col xl:flex-row gap-[30px]"
                  >
                    <div className="xl:w-[50%] flex flex-col xl:justify-between order-2 xl:order-none">
                      <div className="flex flex-col gap-[30px] h-[50%]">
                         <div className="flex items-center gap-4">
                           {/* outline num */}
                           <div className="text-8xl leading-none font-extrabold text-transparent text-outline">
                              {project.num}
                           </div>
                           {/* category badge */}
                           <div className="flex flex-col gap-1">
                              <div className="bg-accent/10 border border-accent/20 text-accent px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[0.2em] w-fit">
                                 {project.category}
                              </div>
                              <div className="text-[10px] text-text-dim font-mono uppercase tracking-[0.3em] ml-2">
                                 {project.subCategory}
                              </div>
                           </div>
                         </div>
                         {/* project category */}
                         <h2 className="text-[42px] font-bold leading-none text-text-main group-hover:text-accent transition-all duration-500 capitalize">
                            {project.title}
                         </h2>
                         {/* project description */}
                         <p className="text-text-dim">{project.description}</p>
                         {/* View Details Button */}
                         <button 
                            onClick={() => setShowProjectModal(true)}
                            className="flex items-center gap-2 text-accent font-medium self-start group/story transition-all"
                         >
                            <span className="underline underline-offset-4 group-hover:text-accent-hover">View Project Story</span>
                            <motion.span
                              animate={{ x: [0, 5, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              →
                            </motion.span>
                         </button>
                         {/* stack as badges */}
                         <ul className="flex flex-wrap gap-2 mt-2">
                            {project.stack.map((item, index) => (
                              <li key={index} className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full transition-all duration-300 hover:border-accent group/stack hover:bg-accent/5">
                                 {item.icon && <img src={item.icon} alt="" className="w-3 h-3 grayscale group-hover/stack:grayscale-0 transition-all duration-500" />}
                                 <span className="text-[10px] font-bold uppercase tracking-widest text-text-dim group-hover/stack:text-accent transition-all duration-300">{item.name}</span>
                              </li>
                            ))}
                         </ul>
                         {/* border */}
                         <div className="border-b border-white/20"></div>
                         {/* buttons */}
                         <div className="flex items-center gap-4">
                            {/* project links */}
                            <div className="flex gap-4">
                              <a 
                                href={project.live} 
                                target="_blank" 
                                rel="noreferrer"
                                title="Visit live project"
                                className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group/btn hover:bg-accent transition-all duration-500"
                              >
                                <Globe className="text-white group-hover/btn:text-primary" size={30} />
                              </a>
                              <a 
                                href={project.github} 
                                target="_blank" 
                                rel="noreferrer"
                                title="View on GitHub"
                                className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group/btn hover:bg-accent transition-all duration-500"
                              >
                                <Github className="text-white group-hover/btn:text-primary" size={30} />
                              </a>
                            </div>
                            
                            {/* navigation buttons */}
                            {filteredProjects.length > 1 && (
                              <div className="flex items-center gap-2 ml-auto">
                                 <button onClick={prevProject} className="w-[52px] h-[32px] bg-accent text-primary text-[22px] flex justify-center items-center rounded-sm hover:bg-accent-hover transition-all">
                                    ←
                                 </button>
                                 <button onClick={nextProject} className="w-[52px] h-[32px] bg-accent text-primary text-[22px] flex justify-center items-center rounded-sm hover:bg-accent-hover transition-all">
                                    →
                                 </button>
                              </div>
                            )}
                         </div>
                      </div>
                   </div>
                   <div className="xl:w-[50%]">
                       <div className="h-[460px] relative group flex justify-center items-center bg-secondary rounded-xl overflow-hidden shadow-xl border border-white/5 hover:border-accent/30 transition-all duration-500">
                          {isFiltering && (
                             <div className="absolute inset-0 z-20 overflow-hidden pointer-events-none">
                                <motion.div 
                                  initial={{ top: "-10%" }}
                                  animate={{ top: "110%" }}
                                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                  className="absolute left-0 w-full h-24 bg-gradient-to-b from-transparent via-accent/20 to-transparent blur-xl"
                                />
                                <motion.div 
                                  initial={{ top: "-10%" }}
                                  animate={{ top: "110%" }}
                                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                  className="absolute left-0 w-full h-[1px] bg-accent/50"
                                />
                             </div>
                          )}
                          <motion.div 
                            key={`${projectFilter}-${currentProject}-${searchQuery}`}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                            className="w-full h-full relative"
                          >
                             <motion.img 
                               whileHover={{ scale: 1.05 }}
                               transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                               src={project.image} 
                               alt={project.title} 
                               className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-700" 
                             />
                             <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                          </motion.div>
                       </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
             </div>
           ) : (
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="flex flex-col items-center justify-center py-20 bg-secondary rounded-2xl border border-dashed border-white/10"
             >
               <div className="text-accent mb-4">
                 <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-40"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
               </div>
               <h3 className="text-2xl font-bold mb-2">No projects found</h3>
               <p className="text-text-dim">Try adjusting your search or filters to find what you're looking for.</p>
               <button 
                 onClick={() => {setSearchQuery(""); setProjectFilter("all");}}
                 className="mt-6 text-accent hover:underline underline-offset-4"
               >
                 Clear all filters
               </button>
             </motion.div>
           )}
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-primary transition-colors">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="container mx-auto px-4"
        >
          <div className="flex flex-col items-center text-center gap-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">What Clients Say</h2>
            <div className="w-20 h-1 bg-accent rounded-full"></div>
            <p className="text-text-dim max-w-[600px] mt-4">
              I take pride in my work and the relationships I build with my clients. Here's some feedback from people I've had the pleasure to work with.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="bg-secondary p-10 rounded-2xl relative flex flex-col gap-6 border border-white/5 shadow-lg"
              >
                <div className="absolute top-8 right-10 text-accent/20">
                  <Quote size={60} />
                </div>
                <p className="text-text-main italic leading-relaxed z-10">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4 mt-4">
                   <img src={testimonial.avatar} alt={testimonial.name} className="w-14 h-14 rounded-full border-2 border-accent p-1" />
                   <div>
                      <h4 className="text-xl font-bold">{testimonial.name}</h4>
                      <p className="text-accent text-sm font-medium">{testimonial.position}</p>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
          className="container mx-auto px-4"
        >
          <div className="flex flex-col xl:flex-row gap-[30px]">
            <div className="xl:w-[54%] order-2 xl:order-none bg-secondary p-10 rounded-xl shadow-xl border border-white/5">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <h3 className="text-4xl text-accent font-bold">Let's work together</h3>
                <p className="text-text-dim">I'm currently available for new projects. Let's discuss how I can help bring your vision to life.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="flex flex-col gap-1">
                    <input 
                      type="text" 
                      name="firstname"
                      value={formData.firstname}
                      onChange={handleFormChange}
                      placeholder="Firstname" 
                      className={`bg-primary p-4 rounded-lg focus:ring-2 focus:ring-accent outline-none text-text-main border transition-all ${errors.firstname ? "border-red-500" : "border-white/5"}`} 
                    />
                    {errors.firstname && <span className="text-red-500 text-xs ml-1 font-medium">{errors.firstname}</span>}
                  </div>
                  <div className="flex flex-col gap-1">
                    <input 
                      type="text" 
                      name="lastname"
                      value={formData.lastname}
                      onChange={handleFormChange}
                      placeholder="Lastname" 
                      className={`bg-primary p-4 rounded-lg focus:ring-2 focus:ring-accent outline-none text-text-main border transition-all ${errors.lastname ? "border-red-500" : "border-white/5"}`} 
                    />
                    {errors.lastname && <span className="text-red-500 text-xs ml-1 font-medium">{errors.lastname}</span>}
                  </div>
                  <div className="flex flex-col gap-1">
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="Email address" 
                      className={`bg-primary p-4 rounded-lg focus:ring-2 focus:ring-accent outline-none text-text-main border transition-all ${errors.email ? "border-red-500" : "border-white/5"}`} 
                    />
                    {errors.email && <span className="text-red-500 text-xs ml-1 font-medium">{errors.email}</span>}
                  </div>
                  <div className="flex flex-col gap-1">
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleFormChange}
                      placeholder="Phone number" 
                      className={`bg-primary p-4 rounded-lg focus:ring-2 focus:ring-accent outline-none text-text-main border transition-all ${errors.phone ? "border-red-500" : "border-white/5"}`} 
                    />
                    {errors.phone && <span className="text-red-500 text-xs ml-1 font-medium">{errors.phone}</span>}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                    aria-label="Select a service"
                    className={`bg-primary p-4 rounded-lg focus:ring-2 focus:ring-accent outline-none text-text-main border transition-all ${errors.service ? "border-red-500" : "border-white/5"}`}
                  >
                    <option>Select a service</option>
                    <option>Web Development</option>
                    <option>UI/UX Design</option>
                    <option>Logo Design</option>
                  </select>
                  {errors.service && <span className="text-red-500 text-xs ml-1 font-medium">{errors.service}</span>}
                </div>
                <div className="flex flex-col gap-1">
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    rows={6} 
                    placeholder="Type your message here." 
                    className={`bg-primary p-4 rounded-lg focus:ring-2 focus:ring-accent outline-none text-text-main border transition-all ${errors.message ? "border-red-500" : "border-white/5"}`}
                  ></textarea>
                  {errors.message && <span className="text-red-500 text-xs ml-1 font-medium">{errors.message}</span>}
                </div>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-accent text-primary px-8 py-4 rounded-full font-bold max-w-[200px] hover:bg-accent-hover transition-all self-center xl:self-start disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-accent/20"
                >
                  {isSubmitting ? "Sending..." : "Send message"}
                </button>
                {isSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-accent text-center xl:text-left font-medium p-4 bg-accent/10 rounded-lg border border-accent/20"
                  >
                    Message sent successfully! I'll get back to you soon.
                  </motion.div>
                )}
              </form>
            </div>
            
            <div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
               <ul className="flex flex-col gap-10">
                 {[
                   { icon: <Phone />, title: "Phone", value: "(+250) 788 123 456" },
                   { icon: <Mail />, title: "Email", value: "jacques@dev.rw" },
                   { icon: <MapPin />, title: "Address", value: "Kigali, Rwanda" },
                 ].map((item, idx) => (
                   <li key={idx} className="flex items-center gap-6 group">
                     <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-secondary text-accent rounded-md flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all duration-300">
                       {item.icon}
                     </div>
                     <div className="flex-1">
                       <p className="text-text-dim">{item.title}</p>
                       <h3 className="text-xl font-bold">{item.value}</h3>
                     </div>
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="bg-secondary py-20 border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent"></div>
        
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 xl:gap-24">
            {/* Column 1: Brand */}
            <div className="flex flex-col gap-6 font-sans">
              <a href="#" className="flex items-center gap-2 group">
                <h2 className="text-3xl font-bold tracking-tighter">Jacques<span className="text-accent group-hover:animate-pulse">.</span></h2>
              </a>
              <p className="text-text-dim text-sm leading-relaxed max-w-[280px]">
                Crafting exceptional digital experiences through innovative code and creative design strategies since 2018.
              </p>
              <div className="flex gap-4">
                {[
                  { icon: <Github size={18} />, link: "https://github.com/rehemaagatesi/JacquesDev" },
                  { icon: <Linkedin size={18} />, link: "https://linkedin.com/in/umulisa" },
                  { icon: <Twitter size={18} />, link: "https://twitter.com/umulisa" },
                ].map((item, i) => (
                  <a 
                    key={i} 
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-accent/60 hover:text-accent hover:bg-accent/10 transition-all border border-white/5"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-[10px] font-mono">Quick Links</h4>
              <ul className="flex flex-col gap-4">
                {["Home", "Services", "Work", "Resume", "Contact"].map((link) => (
                  <li key={link}>
                    <a 
                      href={`#${link.toLowerCase()}`} 
                      className="text-text-dim hover:text-accent transition-colors text-sm font-medium flex items-center gap-2 group"
                    >
                      <div className="w-0 h-[1px] bg-accent group-hover:w-4 transition-all duration-300"></div>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Services */}
            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-[10px] font-mono">Services</h4>
              <ul className="flex flex-col gap-4">
                {["Web Development", "UI/UX Design", "Content Strategy", "Cloud Solutions"].map((service) => (
                  <li key={service} className="text-text-dim text-sm hover:text-white transition-colors cursor-default flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent/30"></span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="flex flex-col gap-6">
              <h4 className="text-white font-bold uppercase tracking-widest text-[10px] font-mono">Stay Connected</h4>
              <p className="text-text-dim text-sm">Join my tech circle for occasional updates on projects and insights.</p>
              <div className="flex flex-col gap-3">
                <input 
                  type="email" 
                  placeholder="hello@world.com"
                  className="bg-primary border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent transition-all text-white"
                />
                <button className="bg-accent text-primary font-bold py-3 rounded-lg hover:bg-accent-hover transition-all shadow-lg shadow-accent/10 cursor-pointer">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-text-dim text-[10px] font-mono uppercase tracking-[0.1em]">
              © {new Date().getFullYear()} Jacques NKINZINGABO. Built with passion & precision.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-text-dim hover:text-white text-[10px] uppercase tracking-widest transition-colors font-bold font-mono">Privacy Policy</a>
              <a href="#" className="text-text-dim hover:text-white text-[10px] uppercase tracking-widest transition-colors font-bold font-mono">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Project Details Modal */}
      <AnimatePresence>
        {showProjectModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setShowProjectModal(false)}
               className="absolute inset-0 bg-primary/90 backdrop-blur-md"
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="relative bg-secondary w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border border-white/10 p-8 md:p-12 scrollbar-thin scrollbar-thumb-accent"
            >
               <button 
                 onClick={() => setShowProjectModal(false)}
                 className="absolute top-6 right-6 text-white/40 hover:text-accent transition-all cursor-pointer"
               >
                 <X size={32} />
               </button>

               <div className="flex flex-col gap-8">
                 <div className="relative h-[200px] md:h-[350px] rounded-xl overflow-hidden mb-4">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent"></div>
                    <div className="absolute bottom-6 left-6">
                       <span className="text-accent font-mono tracking-widest text-sm uppercase bg-primary/80 backdrop-blur-sm px-3 py-1 rounded">Project Story</span>
                       <h2 className="text-4xl md:text-5xl font-bold mt-2">{project.title}</h2>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 flex flex-col gap-8">
                       <div className="flex flex-col gap-4 group/section bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-accent/20 transition-all">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover/section:bg-accent group-hover/section:text-primary transition-all">
                               <Code2 size={24} />
                            </div>
                            <h4 className="text-xl font-bold text-accent">The Challenge</h4>
                         </div>
                         <p className="text-text-dim text-lg leading-relaxed">{project.details.challenges}</p>
                       </div>

                       <div className="flex flex-col gap-4 group/section bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-accent/20 transition-all">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover/section:bg-accent group-hover/section:text-primary transition-all">
                               <div className="font-bold text-lg">!</div>
                            </div>
                            <h4 className="text-xl font-bold text-accent">The Solution</h4>
                         </div>
                         <p className="text-text-dim text-lg leading-relaxed">{project.details.solutions}</p>
                       </div>

                       <div className="flex flex-col gap-4 group/section bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-accent/20 transition-all">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover/section:bg-accent group-hover/section:text-primary transition-all">
                               <Globe size={24} />
                            </div>
                            <h4 className="text-xl font-bold text-accent">The Impact</h4>
                         </div>
                         <p className="text-text-dim text-lg leading-relaxed">{project.details.impact}</p>
                       </div>
                    </div>

                   <div className="flex flex-col gap-8">
                      <div className="bg-primary/50 p-6 rounded-xl border border-white/5">
                        <div className="flex items-center justify-between mb-4">
                           <h5 className="text-sm font-bold uppercase tracking-widest opacity-40">Tech Stack</h5>
                           <span className="text-[10px] bg-accent/20 text-accent px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter">{project.category}</span>
                        </div>
                        <ul className="flex flex-wrap gap-2">
                          {project.stack.map((item, i) => (
                            <li key={i} className="flex items-center gap-2 bg-secondary px-3 py-1.5 rounded-full border border-white/5 transition-all hover:border-accent group/stack hover:bg-accent/5">
                               {item.icon && <img src={item.icon} alt="" className="w-3 h-3 grayscale group-hover/stack:grayscale-0 transition-all duration-500" />}
                               <span className="text-[10px] font-bold uppercase tracking-widest text-text-dim group-hover/stack:text-accent transition-all duration-300">{item.name}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col gap-4">
                         <a 
                           href={project.live} 
                           target="_blank" 
                           rel="noreferrer"
                           className="w-full bg-accent text-primary px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-accent-hover transition-all"
                         >
                           <Globe size={20} /> Preview Live
                         </a>
                         <a 
                           href={project.github} 
                           target="_blank" 
                           rel="noreferrer"
                           className="w-full border border-white/10 text-text-main px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/5 transition-all"
                         >
                           <Github size={20} /> View Source
                         </a>
                      </div>
                   </div>
                 </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
