export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Programmes", href: "/#program-section" },
  { label: "Divisions", href: "/#pricing-section" },
  { label: "About Us", href: "/#about" },
];

export type Program = {
  title: string;
  description: string;
  icon: string;
  image: string;
  alt: string;
};

export const programs: Program[] = [
  {
    title: "Software Engineering",
    description: "Build practical software through hands-on development experience.",
    icon: "code",
    image: "/images/program-software.jpg",
    alt: "Black professionals collaborating around a table with laptops, one screen showing code",
  },
  {
    title: "Artificial Intelligence (AI) and Machine Learning",
    description: "Learn intelligent systems and machine-driven problem solving.",
    icon: "brain",
    image: "/images/program-ai.jpg",
    alt: "Black professional analysing imaging data and charts across two monitors",
  },
  {
    title: "Cybersecurity and Cryptography",
    description: "Protect systems, networks, and data from digital threats.",
    icon: "shield",
    image: "/images/program-cybersecurity.jpg",
    alt: "Black professional wearing a headset working at a multi-monitor operations desk",
  },
  {
    title: "Data Science and Database Management",
    description: "Analyse data and manage databases for smarter decisions.",
    icon: "database",
    image: "/images/program-data.jpg",
    alt: "Black woman analysing data charts on a laptop beside a calculator",
  },
  {
    title: "Cloud Computing and DevOps",
    description: "Deploy and manage modern cloud infrastructure and delivery.",
    icon: "cloud",
    image: "/images/program-cloud.jpg",
    alt: "Black professional holding a laptop beside a glass-walled server room",
  },
  {
    title: "Computer Networks and Distributed Systems",
    description: "Connect systems and understand distributed computing.",
    icon: "network",
    image: "/images/program-networks.jpg",
    alt: "Open server racks with network switches and blue cabling in a data centre",
  },
  {
    title: "Web and Mobile Application Development",
    description: "Design and build websites and mobile applications.",
    icon: "devices",
    image: "/images/program-web-mobile.jpg",
    alt: "Hands coding on a laptop while holding a smartphone displaying an app",
  },
  {
    title: "Human-Computer Interaction (HCI) and UI/UX Design",
    description: "Create intuitive digital experiences people love to use.",
    icon: "palette",
    image: "/images/program-uiux.jpg",
    alt: "Hand-drawn website wireframe sketch on paper beside a keyboard, pencils and sunglasses",
  },
  {
    title: "Computer Graphics and Game Development",
    description: "Create graphics and interactive game experiences.",
    icon: "gamepad",
    image: "/images/program-games.jpg",
    alt: "Black man seen from behind on a sofa holding a game controller in each hand, facing a television",
  },
];

export type PortfolioItem = {
  image: string;
  alt: string;
  title: string;
  caption: string;
};

export const portfolio: PortfolioItem[] = [
  {
    image: "/images/work-online.jpg",
    alt: "A student applying for DHETech industrial training programmes online",
    title: "Apply, Register & Start Training",
    caption: "© 2026 – DHETech",
  },
  {
    image: "/images/work-corporate.jpg",
    alt: "A professional working on a real-life project on a laptop",
    title: "Real-Life Projects & Mentorship",
    caption: "© 2026 – DHETech",
  },
  {
    image: "/images/work-marketing.jpg",
    alt: "A student gaining exposure to the technology industry",
    title: "Guidance & Industry Exposure",
    caption: "© 2026 – DHETech",
  },
];

export type Outcome = { title: string; body: string };

export const outcomes: Outcome[] = [
  {
    title: "Technology Training",
    body: "Revenue from individuals who register for our various programming and technology training programmes.",
  },
  {
    title: "Industrial Training Programmes",
    body: "Fees paid by students participating in our structured IT and SIWES training programmes.",
  },
  {
    title: "Software Development",
    body: "Revenue generated from developing websites, mobile applications, and customised software for clients.",
  },
  {
    title: "Website Hosting and Maintenance",
    body: "Recurring revenue from hosting, maintaining, and managing clients' websites.",
  },
  {
    title: "Corporate Training",
    body: "Technology training and professional development programmes for organisations and businesses.",
  },
  {
    title: "IT Consultancy",
    body: "Revenue from providing technical advice, implementation, and technology-related services.",
  },
];

export const featureColumns: { tone: "light" | "green"; items: string[] }[] = [
  {
    tone: "light",
    items: [
      "Website Design and Development",
      "Mobile Application Development",
      "Software Development",
      "UI/UX Design",
      "Database Development and Management",
    ],
  },
  {
    tone: "green",
    items: [
      "Business Website Management and Hosting",
      "IT Consultancy",
      "Digital Transformation Solutions",
      "Cybersecurity Services",
      "Cloud Solutions and Infrastructure Management",
    ],
  },
];

export type Testimonial = {
  eyebrow: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  tags: [string, string];
};

export const testimonials: Testimonial[] = [
  {
    eyebrow: "Our Vision",
    quote:
      "To become a leading technology and innovation company in Nigeria, recognised for developing skilled technology professionals and providing reliable digital solutions that empower individuals, businesses, and organisations.",
    name: "Our Vision",
    role: "DHETech Nigeria Limited",
    avatar: "/images/avatar-4.jpg",
    tags: ["Vision", "Innovation"],
  },
  {
    eyebrow: "Our Mission",
    quote:
      "To make technology education, practical experience, and professional IT solutions accessible to individuals and businesses while creating opportunities for innovation, employment, entrepreneurship, and economic growth.",
    name: "Our Mission",
    role: "DHETech Nigeria Limited",
    avatar: "/images/avatar-1.jpg",
    tags: ["Mission", "Opportunity"],
  },
  {
    eyebrow: "Our Goal",
    quote:
      "To build an ecosystem where students can learn, develop, collaborate, gain industry experience, and potentially become part of the next generation of technology innovators.",
    name: "Our Goal",
    role: "DHETech Nigeria Limited",
    avatar: "/images/avatar-2.jpg",
    tags: ["Ecosystem", "Future"],
  },
];

export type PricingPlan = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  featured?: boolean;
  features: { label: string; included: boolean }[];
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "DHETech Academy",
    price: "01",
    cadence: "",
    description:
      "Programming, AI, cybersecurity, UI/UX and other technology training.",
    features: [
      { label: "Programming training", included: true },
      { label: "Artificial Intelligence & ML", included: true },
      { label: "Cybersecurity training", included: true },
      { label: "UI/UX Design training", included: true },
      { label: "Data Science training", included: true },
    ],
  },
  {
    name: "DHETech Solutions",
    price: "02",
    cadence: "",
    description:
      "Website development, mobile apps, software and business IT solutions.",
    featured: true,
    features: [
      { label: "Website development", included: true },
      { label: "Mobile applications", included: true },
      { label: "Custom software development", included: true },
      { label: "Hosting & maintenance", included: true },
      { label: "Business IT consultancy", included: true },
    ],
  },
  {
    name: "DHETech Industrial Training",
    price: "03",
    cadence: "",
    description:
      "SIWES, IT placements, mentorship and practical industry experience.",
    features: [
      { label: "SIWES placements", included: true },
      { label: "Structured IT training", included: true },
      { label: "Real-life projects", included: true },
      { label: "Professional mentorship", included: true },
      { label: "Industry exposure", included: true },
    ],
  },
];

export type Faq = { question: string; answer: string; icon: string };

export const faqs: Faq[] = [
  {
    question: "Who can join DHETech programmes?",
    answer:
      "Students, IT trainees, graduates, business owners, and anyone interested in building a career in technology can register for our training and professional development programmes.",
    icon: "/icons/notebook.svg",
  },
  {
    question: "What is industrial training (SIWES/IT) at DHETech?",
    answer:
      "Structured industrial training where students develop practical skills, work on real-life projects, receive professional guidance, and gain exposure to the technology industry.",
    icon: "/icons/diploma.svg",
  },
  {
    question: "Which programmes are launching first?",
    answer:
      "We will start with Web Development, Python Programming, UI/UX Design and Mobile App Development, and expand into AI, cybersecurity and cloud computing as we build our team.",
    icon: "/icons/case.svg",
  },
  {
    question: "Can DHETech help my business go digital?",
    answer:
      "Yes. We design websites and mobile apps, develop software, manage hosting, and provide IT consultancy and digital transformation solutions that help businesses compete effectively.",
    icon: "/icons/cap.svg",
  },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/#about" },
      { label: "Programmes", href: "/#program-section" },
      { label: "What We Do", href: "/#feature-section" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Divisions", href: "/#pricing-section" },
      { label: "FAQ", href: "/#faq-section" },
      { label: "Contact", href: "/contact" },
      { label: "Help Center", href: "/contact" },
      { label: "Support", href: "/contact" },
    ],
  },
];

export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/", icon: "facebook" as const },
  { label: "X", href: "https://x.com/", icon: "x" as const },
  { label: "LinkedIn", href: "https://www.linkedin.com/login", icon: "linkedin" as const },
  { label: "YouTube", href: "https://www.youtube.com/", icon: "youtube" as const },
];

export const aboutCounters = [
  { value: 9, suffix: "", label: "Technology Fields" },
  { value: 10, suffix: "", label: "Digital Services" },
  { value: 6, suffix: "", label: "Revenue Channels" },
  { value: 3, suffix: "", label: "Business Divisions" },
];

export const contactTopics = [
  "Training programmes",
  "SIWES / Industrial Training",
  "Business digital solutions",
  "Partnership & consultancy",
] as const;
