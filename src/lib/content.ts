export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Programmes", href: "/#program-section" },
  { label: "Divisions", href: "/#pricing-section" },
  { label: "About Us", href: "/#about" },
  { label: "Blog", href: "/blog" },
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
    alt: "A team collaborating around a laptop on a project",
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
      { label: "Blog", href: "/blog" },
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

export type BlogPostBody = {
  type: "heading" | "paragraph" | "cta";
  text: string;
  level?: 2 | 3;
};

export type BlogPost = {
  title: string;
  description: string;
  slug: string;
  date: string;
  category: string;
  tags: string[];
  readingTime: string;
  coverImage: string;
  coverImageAlt: string;
  coverImageWidth: number;
  coverImageHeight: number;
  featured: boolean;
  body: BlogPostBody[];
};

export const blogPosts: BlogPost[] = [
  {
    title: "Best Place to Learn Web Development Around UI Ibadan",
    description:
      "Looking for the best place to learn web development around UI Ibadan? DHETech Nigeria Limited offers hands-on web development training near the University of Ibadan, with mentorship, real projects, and practical skills for students and graduates.",
    slug: "best-place-to-learn-web-development-around-ui",
    date: "2026-12-18",
    category: "Web Development",
    tags: ["web development", "Ibadan", "UI", "training"],
    readingTime: "5 min read",
    coverImage: "/images/hero-classroom.jpg",
    coverImageAlt:
      "A mentor guiding a learner through code on a laptop in a training room",
    coverImageWidth: 1080,
    coverImageHeight: 720,
    featured: true,
    body: [
      {
        type: "heading",
        level: 2,
        text: "Why location matters when you learn web development",
      },
      {
        type: "paragraph",
        text:
          "If you are searching for the best place to learn web development around UI Ibadan, you are likely balancing studies, work, or family with the need for practical digital skills. A training centre close to the University of Ibadan in Agbowo UI means you can attend classes without long commutes, fit training around your schedule, and still get hands-on instruction.",
      },
      {
        type: "paragraph",
        text:
          "Web development is not something you learn by watching videos alone. You need a structured programme, mentorship, real-life projects, and feedback on your code. That is what separates a training centre from a tutorial.",
      },
      {
        type: "heading",
        level: 2,
        text: "What to look for in a web development programme",
      },
      {
        type: "paragraph",
        text:
          "Look for a curriculum that covers both frontend and backend development, practical projects you can show employers, and instructors who have actually built for clients. At DHETech Nigeria Limited, our Software Engineering and Web and Mobile Application Development programmes are built around hands-on experience, industry-relevant skills, and professional development.",
      },
      {
        type: "cta",
        text:
          "Ready to start? Visit us at No 16, Adegbite Street, off Ayotoz Hotel Street, Agbowo UI, Ibadan, or contact us to ask about our web development training programmes.",
      },
    ],
  },
  {
    title: "Web Development Training in Ibadan: What to Expect and Where to Start",
    description:
      "Considering web development training in Ibadan? Learn what to expect from a practical programme, who it is for, and how to get started with DHETech Nigeria Limited in Agbowo UI.",
    slug: "web-development-training-ibadan",
    date: "2026-12-17",
    category: "Web Development",
    tags: ["web development", "Ibadan", "training"],
    readingTime: "6 min read",
    coverImage: "/images/program-web-mobile.jpg",
    coverImageAlt:
      "Hands coding on a laptop with a smartphone showing an app beside it",
    coverImageWidth: 960,
    coverImageHeight: 408,
    featured: true,
    body: [
      {
        type: "heading",
        level: 2,
        text: "What web development training covers",
      },
      {
        type: "paragraph",
        text:
          "Web development training teaches you how to design and build websites and web applications. That includes frontend development — what users see and interact with — and backend development — the servers, databases, and logic that make a site work. A good programme also teaches version control, deployment, and how to work on real projects.",
      },
      {
        type: "heading",
        level: 2,
        text: "Who web development training is for",
      },
      {
        type: "paragraph",
        text:
          "Students and recent graduates who want a career in technology, business owners who want to understand how their websites are built, and anyone switching into tech can all benefit. You do not need a computer science degree to start; you need commitment and a programme that emphasizes practice.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to get started in Ibadan",
      },
      {
        type: "paragraph",
        text:
          "DHETech Nigeria Limited is based in Agbowo UI, Ibadan, close to the University of Ibadan. Our web development training combines structured lessons with mentorship and practical projects. Whether you want to build for yourself or start a career, we can help you take the first step.",
      },
      {
        type: "cta",
        text:
          "Explore our Software Engineering and Web and Mobile Application Development programmes, or send us a message to ask about upcoming intakes.",
      },
    ],
  },
  {
    title: "SIWES Industrial Training in Ibadan: Placement, Mentorship, and Real Projects",
    description:
      "SIWES industrial training in Ibadan helps students build practical skills before graduation. DHETech Nigeria Limited offers structured IT training, real-life projects, and professional mentorship in Agbowo UI.",
    slug: "siwes-industrial-training-ibadan",
    date: "2026-12-16",
    category: "Industrial Training",
    tags: ["SIWES", "industrial training", "Ibadan", "IT"],
    readingTime: "5 min read",
    coverImage: "/images/work-corporate.jpg",
    coverImageAlt: "A professional working on a laptop in an office",
    coverImageWidth: 1080,
    coverImageHeight: 608,
    featured: false,
    body: [
      {
        type: "heading",
        level: 2,
        text: "What SIWES industrial training is",
      },
      {
        type: "paragraph",
        text:
          "SIWES — the Students Industrial Work Experience Scheme — is structured industrial training that helps students develop practical skills before graduation. Instead of only theory, students work on real-life projects, receive professional guidance, and gain exposure to the technology industry.",
      },
      {
        type: "heading",
        level: 2,
        text: "Why SIWES placement matters",
      },
      {
        type: "paragraph",
        text:
          "Many technology programmes require industrial training for graduation. A good SIWES placement bridges the gap between classroom learning and workplace expectations. It gives you something to show employers and confidence that you can apply what you have learned.",
      },
      {
        type: "heading",
        level: 2,
        text: "SIWES industrial training in Ibadan at DHETech",
      },
      {
        type: "paragraph",
        text:
          "DHETech Nigeria Limited offers SIWES and IT placements in Agbowo UI, Ibadan. Students receive structured IT training, mentorship, real-life projects, and industry exposure — the same elements listed in our Industrial Training programme. If you are a student looking for an industrial training placement near the University of Ibadan, we are here to help.",
      },
      {
        type: "cta",
        text:
          "Ask us about SIWES placement and industrial training intakes by visiting our centre or contacting us directly.",
      },
    ],
  },
  {
    title: "Tech Skills to Learn in Ibadan, Nigeria in 2026",
    description:
      "From web development to UI/UX design, cybersecurity, and cloud computing — here are the tech skills to learn in Ibadan, Nigeria in 2026, and where to start.",
    slug: "tech-skills-to-learn-in-ibadan-nigeria",
    date: "2026-12-15",
    category: "Career",
    tags: ["tech skills", "Ibadan", "career", "Nigeria"],
    readingTime: "7 min read",
    coverImage: "/images/work-marketing.jpg",
    coverImageAlt: "A smiling student with a laptop on a campus bench",
    coverImageWidth: 1080,
    coverImageHeight: 810,
    featured: false,
    body: [
      {
        type: "heading",
        level: 2,
        text: "Tech skills worth learning in 2026",
      },
      {
        type: "paragraph",
        text:
          "Technology changes fast, but some skills remain in demand across industries: web development, UI/UX design, data analysis, cybersecurity, cloud computing, and mobile application development. Choosing where to start depends on your goal — building websites, designing interfaces, protecting systems, or managing data.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to choose your first tech skill",
      },
      {
        type: "paragraph",
        text:
          "If you enjoy building things and seeing immediate results, web development is a strong starting point. If you prefer visual design and user experience, consider UI/UX. If you are interested in systems and security, cybersecurity and cloud computing are worth exploring. The key is to start with one skill and build depth before moving to the next.",
      },
      {
        type: "heading",
        level: 2,
        text: "Where to learn tech skills in Ibadan",
      },
      {
        type: "paragraph",
        text:
          "You do not need to leave Ibadan to learn practical technology skills. DHETech Nigeria Limited in Agbowo UI offers training across web development, software engineering, AI and machine learning, cybersecurity, data science, cloud computing, computer networks, UI/UX design, and computer graphics — nine technology fields in one location.",
      },
      {
        type: "cta",
        text:
          "See our full list of programmes, or contact us to discuss which tech skill fits your goal.",
      },
    ],
  },
];
