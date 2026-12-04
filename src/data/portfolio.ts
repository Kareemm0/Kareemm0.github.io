export type ExperienceCategory = "Full-Time" | "Freelance" | "Part-Time" | "Teaching & Mentoring";

export type ProjectCategory =
  | "On-Demand & Booking"
  | "Lifestyle & Discovery"
  | "E-Commerce"
  | "Enterprise & Operations"
  | "Jobs & Recruitment"
  | "Automotive"
  | "Events & Entertainment"
  | "Media & Entertainment"
  | "Islamic & Utility";

export interface ScreenshotItem {
  src: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  arabicName?: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  platformLabel: string;
  period?: string;
  collaboration?: {
    company: string;
    role: string;
    logo: string;
    logoBg: "light" | "dark" | "cover";
    website: string;
    isClientProduct: boolean;
  };
  featured?: boolean;
  techOrgProject?: boolean;
  iconType: "jiran" | "cafista" | "islamy" | "parajob" | "tot" | "appifymisr" | "compose" | "flutter";
  iconImage?: string;
  accentColor: string;
  features: string[];
  roleSummary: string;
  contributions: string[];
  technologies: string[];
  architecture: string[];
  screenshots: ScreenshotItem[];
  bannerImage?: string;
  links: {
    playStore?: string;
    appStore?: string;
    github?: string;
    driveDemo?: string;
    website?: string;
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  employmentType: string;
  category: ExperienceCategory;
  duration: string;
  location: string;
  website: string;
  logo: string;
  logoBg: "light" | "dark" | "cover";
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  relatedProjectIds: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  skills: {
    name: string;
    detail: string;
    levelNote?: string;
  }[];
}

export interface ContentInsightItem {
  id: string;
  type: "video" | "article";
  title: string;
  subtitle: string;
  category: string;
  date: string;
  durationOrReadTime: string;
  tags: string[];
  thumbnail?: string;
  externalUrl?: string;
  externalLabel?: string;
  references?: {
    title: string;
    url: string;
  }[];
  articleBody?: {
    heading: string;
    paragraphs: string[];
    codeSnippet?: {
      language: string;
      code: string;
    };
  }[];
}

export const personalInfo = {
  name: "Kareem Mohamed",
  title: "Mobile Application Developer",
  cvHeadline: "Mobile Software Engineer",
  specializationsLine: "Flutter | Native Android | iOS",
  specializations: [
    "Flutter & Dart Development",
    "Native Android Development (Kotlin & Jetpack Compose)",
    "iOS Development (Swift & SwiftUI)",
  ],
  location: "Cairo, Egypt",
  email: "Kareemmhammed53@gmail.com",
  phone: "+201026984562",
  phoneHref: "tel:+201026984562",
  alternatePhone: "01008645594",
  alternatePhoneHref: "tel:+201008645594",
  linkedin: "https://www.linkedin.com/in/kareem-mohamed-a9491b205",
  github: "https://github.com/Kareemm0",
  cvDownloadPath: "/cv/Kareem_Mohamed_CV.pdf",
  profilePortrait: "/images/profile/kareem-portrait.jpg",
  profileFull: "/images/profile/kareem.jpeg",
  heroIntro:
    "Mobile Software Engineer with 3 years of professional experience building, maintaining, and publishing production mobile applications on Google Play and the Apple App Store. Focused on Clean Architecture, predictable BLoC/Cubit state management, real-time systems, and native-grade user experiences across Egypt and the GCC market.",
  aboutParagraphs: [
    "Over the past three years, I have engineered and shipped commercial mobile applications across on-demand home services, café discovery, e-commerce, HR operations, smart parking, staffing, and automotive platforms—serving end users and enterprise teams in Egypt and Saudi Arabia.",
    "My core specialization is cross-platform engineering with Flutter and Dart, backed by hands-on native Android development using Kotlin and Jetpack Compose and growing proficiency in Swift and SwiftUI. This multi-stack perspective helps me handle platform channels, store compliance, regional payment gateways (MyFatoorah, Tabby), and real-time Socket.IO and Firebase integrations with confidence.",
    "Beyond shipping production apps at TOT Platform and collaborating as a freelance developer with Tech Org, I teach Flutter engineering at ICTHUB Egypt—guiding developers through Clean Architecture, SOLID principles, debugging workflows, and maintainable state management.",
  ],
  philosophyPillars: [
    {
      title: "Clean Architecture by Default",
      description:
        "Strict separation between UI, domain, and data layers so features stay testable, decoupled, and straightforward to evolve as product requirements grow.",
    },
    {
      title: "Predictable State & Real-Time Reliability",
      description:
        "Structured BLoC and Cubit state transitions paired with resilient Socket.IO and Firebase synchronization across complex, multi-actor user flows.",
    },
    {
      title: "End-to-End Store Ownership",
      description:
        "From Figma handoff and localization (Arabic RTL & English LTR) to Google Play Console, App Store Connect, TestFlight, and CI/CD release pipelines.",
    },
  ],
  education: {
    institution: "Mansoura University",
    degree: "Bachelor of Computer and Information Science",
    department: "Computer Science Department",
    duration: "Sep 2019 – Jul 2023",
    location: "Mansoura, Dakahlia, Egypt",
  },
  languages: [
    { name: "Arabic", proficiency: "Native" },
    { name: "English", proficiency: "Professional Working Proficiency" },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "cross-platform",
    title: "Cross-Platform Development",
    subtitle: "Primary production stack with 3 years of commercial store delivery",
    badge: "Core Specialization",
    skills: [
      {
        name: "Flutter",
        detail: "Custom responsive layouts, RTL/LTR localization, animations, and multi-flavor production builds",
      },
      {
        name: "Dart",
        detail: "Asynchronous streams, strong typing, null safety, and modular package design",
      },
      {
        name: "BLoC / Cubit",
        detail: "Event-driven and Cubit state management for complex booking, wallet, and checkout lifecycles",
      },
    ],
  },
  {
    id: "android",
    title: "Android Development",
    subtitle: "Hands-on native Android engineering for modern declarative interfaces",
    badge: "Native Android",
    skills: [
      {
        name: "Kotlin",
        detail: "Coroutines, idiomatic Kotlin architecture, and native platform integrations",
      },
      {
        name: "Jetpack Compose",
        detail: "Declarative Material 3 UI, state hoisting, and clean multi-layer Android apps",
      },
    ],
  },
  {
    id: "ios",
    title: "iOS Development",
    subtitle: "Expanding native Apple ecosystem capabilities alongside iOS release engineering",
    badge: "Growing Proficiency",
    skills: [
      {
        name: "Swift",
        detail: "Foundational native iOS development, platform configuration, and App Store delivery",
        levelNote: "Growing",
      },
      {
        name: "SwiftUI",
        detail: "Declarative view composition and state-driven iOS interface development",
        levelNote: "Growing",
      },
    ],
  },
  {
    id: "architecture-backend",
    title: "Architecture & Backend Integration",
    subtitle: "Scalable patterns, real-time messaging, geospatial APIs, and GCC payment gateways",
    badge: "Systems & APIs",
    skills: [
      {
        name: "Clean Architecture",
        detail: "Domain use-cases, repository contracts, and independent presentation/data layers",
      },
      {
        name: "MVVM & SOLID Principles",
        detail: "Modular presentation logic and maintainable object-oriented boundaries",
      },
      {
        name: "REST APIs & GraphQL",
        detail: "Authenticated API clients, token refresh interceptors, pagination, and structured error states",
      },
      {
        name: "Socket.IO",
        detail: "Real-time bidirectional in-app chat and live order status synchronization",
      },
      {
        name: "Firebase",
        detail: "Authentication, Firestore real-time sync across mobile/web, and push notifications",
      },
      {
        name: "Payment Gateways & Maps",
        detail: "MyFatoorah & Tabby checkout flows, Google Maps SDK, and geospatial provider lookup",
      },
      {
        name: "Git, CI/CD & Store Ops",
        detail: "Git/GitHub workflows, CI/CD pipelines, Google Play Console, App Store Connect, and TestFlight",
      },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "tot-platform",
    company: "TOT Platform",
    position: "Full-Time Flutter Developer",
    employmentType: "Full-Time · Onsite",
    category: "Full-Time",
    duration: "Apr 2025 – Present",
    location: "Agouza, Giza, Egypt",
    website: "https://www.totplatform.com/",
    logo: "/images/companies/tot.jpg",
    logoBg: "light",
    summary:
      "Building and maintaining enterprise-grade Flutter applications across HR operations, smart parking infrastructure, and B2B digital products.",
    responsibilities: [
      "Engineer and maintain production Flutter applications spanning HR management, smart parking, and enterprise business domains.",
      "Architect core modules for an enterprise HR Management System covering employee profiles, attendance tracking, and daily HR workflows.",
      "Lead frontend mobile development for Mdkhl, a smart parking management application designed to streamline spot reservations and facility operations.",
      "Collaborate with cross-functional Agile product, backend, and QA squads using Git workflows and CI/CD pipelines to ship reliable releases.",
    ],
    achievements: [
      "Established modular Clean Architecture boundaries across enterprise apps to speed up parallel feature delivery.",
      "Streamlined reservation flows in Mdkhl and attendance operations in the HR system for daily organizational use.",
    ],
    technologies: ["Flutter", "Dart", "Clean Architecture", "BLoC / Cubit", "REST APIs", "Git", "CI/CD"],
    relatedProjectIds: ["mdkhl-parking", "hr-management"],
  },
  {
    id: "icthub-egypt",
    company: "ICTHUB Egypt",
    position: "Flutter Instructor",
    employmentType: "Part-Time · Hybrid",
    category: "Teaching & Mentoring",
    duration: "Jul 2026 – Present",
    location: "Cairo, Egypt",
    website: "https://www.icthubeg.com/",
    logo: "/images/companies/icthub.jpeg",
    logoBg: "light",
    summary:
      "Mentoring aspiring and junior developers in modern Flutter engineering, architectural discipline, and real-world app delivery.",
    responsibilities: [
      "Deliver structured, hands-on Flutter and Dart training cohorts for beginner and intermediate developers.",
      "Teach production mobile engineering fundamentals including State Management (BLoC/Cubit), Clean Architecture, and REST API integration.",
      "Guide students in architecting end-to-end mobile applications powered by Firebase services and secure authentication flows.",
      "Conduct live code reviews and debugging sessions focused on clean code habits, SOLID principles, and maintainable project structure.",
    ],
    achievements: [
      "Translated production architecture patterns into practical capstone workflows where students ship complete Firebase-backed Flutter apps.",
    ],
    technologies: ["Flutter", "Dart", "BLoC / Cubit", "Clean Architecture", "REST APIs", "Firebase", "Code Review"],
    relatedProjectIds: ["islamy"],
  },
  {
    id: "tech-org",
    company: "Tech Org (منظمة التقنية)",
    position: "Freelance Mobile Application Developer",
    employmentType: "Freelance Collaboration · Remote",
    category: "Freelance",
    duration: "2025 – Oct 2026",
    location: "Jeddah, Saudi Arabia (Remote)",
    website: "https://tec-org.com/",
    logo: "/images/companies/techorg.jpg",
    logoBg: "cover",
    summary:
      "Collaborated as a Freelance Mobile Application Developer with Tech Org to architect, build, and publish commercial iOS and Android applications serving the Saudi Arabian market.",
    responsibilities: [
      "Engineered and published Jiran (جيران), a dual-role on-demand home services platform connecting Saudi households with local technicians.",
      "Contributed to mobile development for Cafista (كافيستا), a lifestyle discovery platform for cafés, lounges, events, and exclusive offers across KSA.",
      "Implemented interactive Google Maps geospatial discovery, real-time Socket.IO messaging and status tracking, digital wallets, and bilingual Arabic/English interfaces.",
      "Handled production build preparation and dual-store publishing on Google Play and the Apple App Store under Tech Org.",
    ],
    achievements: [
      "Successfully shipped commercial dual-platform applications live on both Google Play and the Apple App Store for GCC users.",
      "Delivered real-time order synchronization and map-driven discovery workflows tailored for Arabic-first user experiences.",
    ],
    technologies: ["Flutter", "Dart", "Clean Architecture", "Cubit", "REST APIs", "Socket.IO", "Google Maps"],
    relatedProjectIds: ["jiran", "cafista"],
  },
  {
    id: "parajob-exp",
    company: "ParaJob",
    position: "Part-Time Flutter Developer",
    employmentType: "Part-Time · Remote",
    category: "Part-Time",
    duration: "Nov 2024 – Apr 2025",
    location: "Cairo, Egypt (Remote)",
    website: "https://para-job.com/",
    logo: "/images/companies/parajob.png",
    logoBg: "dark",
    summary:
      "Developed and refined a cross-platform job-matching mobile application connecting students and job seekers with flexible part-time opportunities.",
    responsibilities: [
      "Developed a cross-platform job-search application connecting candidates with flexible and technical opportunities, published on Google Play and the Apple App Store.",
      "Built and refined job browsing, multi-criteria filtering, and offer discovery flows to simplify navigation and improve candidate-to-role matching.",
    ],
    achievements: [
      "Delivered smooth cross-platform candidate discovery workflows live on both iOS and Android stores.",
    ],
    technologies: ["Flutter", "Dart", "Clean Architecture", "Cubit", "REST APIs"],
    relatedProjectIds: ["parajob"],
  },
  {
    id: "appifymisr",
    company: "AppifyMisr",
    position: "Software Engineer (Flutter Developer)",
    employmentType: "Full-Time · Onsite",
    category: "Full-Time",
    duration: "Nov 2023 – Nov 2024",
    location: "Sheraton, Cairo, Egypt",
    website: "https://appifymisr.com/",
    logo: "/images/companies/appifymisr.png",
    logoBg: "light",
    summary:
      "Architected a full-featured automotive services ecosystem combining workshop scheduling, spare parts, insurance quoting, and an in-app car marketplace.",
    responsibilities: [
      "Architected an end-to-end automotive services mobile application covering complete vehicle maintenance workflows.",
      "Integrated Firebase to synchronize real-time user, booking, and vehicle data across mobile and web platforms.",
      "Implemented dedicated workshop modules including car wash scheduling, oil and filter changes, auto spare parts inventory, and insurance quoting.",
      "Built in-app vehicle marketplace capabilities enabling users to browse, purchase, and rent cars directly.",
    ],
    achievements: [
      "Unified multi-service maintenance booking and a buy/rent vehicle marketplace inside a single cohesive Flutter codebase.",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Clean Architecture", "BLoC / Cubit", "REST APIs"],
    relatedProjectIds: ["automotive-marketplace"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "jiran",
    name: "Jiran",
    arabicName: "جيران",
    tagline: "On-Demand Home Services & Technician Marketplace for Saudi Arabia",
    description:
      "An on-demand home services platform serving both customers and service providers across Saudi Arabia. Jiran unifies technician lookup via interactive Google Maps, instant and scheduled bookings, provider quotations, live Socket.IO chat and status updates, and digital wallet management inside a bilingual Arabic/English experience.",
    category: "On-Demand & Booking",
    platformLabel: "iOS & Android · Live on Stores",
    period: "Aug 2026 – Oct 2026",
    collaboration: {
      company: "Tech Org",
      role: "Freelance Mobile Application Developer",
      logo: "/images/companies/techorg.jpg",
      logoBg: "cover",
      website: "https://tec-org.com/",
      isClientProduct: true,
    },
    featured: true,
    techOrgProject: true,
    iconType: "jiran",
    iconImage: "/images/apps/jiran/logo.png",
    accentColor: "#6D28D9",
    features: [
      "Service category discovery across plumbing, electrical, AC maintenance, and home cleaning",
      "Location-based nearby technician lookup using interactive Google Maps pins and filters",
      "Instant and scheduled service bookings with detailed invoice breakdowns and VAT calculation",
      "Live order lifecycle tracking across Pending Review, Awaiting Payment, Active, Completed, and Cancelled states",
      "Real-time in-app customer–technician chat and status synchronization powered by Socket.IO",
      "Service provider workflows for receiving requests, submitting custom quotations, and availability alerts",
      "Integrated digital wallet supporting top-ups, transaction history, bank account binding, and withdrawals",
      "Full Arabic (RTL) and English (LTR) localization with OTP phone authentication",
    ],
    roleSummary: "Architected and published the cross-platform mobile application in collaboration with Tech Org.",
    contributions: [
      "Architected the Flutter codebase using Clean Architecture and Cubit to cleanly isolate customer and service-provider flows.",
      "Engineered interactive map-based provider discovery, distance indicators, category filtering, and back-in-stock/availability notifications.",
      "Integrated Socket.IO event streams for instant in-app chat and live order status updates across the entire booking lifecycle.",
      "Implemented provider quotation submission, invoice summaries, ratings, and digital wallet balance/withdrawal workflows.",
      "Prepared and published production releases on both Google Play and the Apple App Store.",
    ],
    technologies: ["Flutter", "Dart", "Cubit", "REST APIs", "Socket.IO", "Google Maps", "OTP Auth", "Localization (AR/EN)"],
    architecture: ["Clean Architecture", "Feature-First Modular Layers", "Cubit State Management", "Real-Time Socket Event Bus"],
    screenshots: [
      { src: "/images/apps/jiran/jiran3.png", label: "Interactive Map Discovery (الأقرب إليك)" },
      { src: "/images/apps/jiran/jiran4.png", label: "Technician Filtering & Availability" },
      { src: "/images/apps/jiran/jiran5.png", label: "Instant & Scheduled Orders (طلباتي)" },
      { src: "/images/apps/jiran/jiran1.png", label: "Order Details, Invoice & Rating" },
      { src: "/images/apps/jiran/jiran2.png", label: "Digital Wallet & Transactions (المحفظة)" },
    ],
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.techorg.jiranmobilemobile",
      appStore: "https://apps.apple.com/eg/app/jiran-%D8%AC%D9%8A%D8%B1%D8%A7%D9%86/id6808252192",
    },
  },
  {
    id: "cafista",
    name: "Cafista",
    arabicName: "كافيستا",
    tagline: "Café, Specialty Coffee & Lounge Discovery Platform in KSA",
    description:
      "A lifestyle and venue-discovery application built with Tech Org for Saudi Arabia and the GCC, helping coffee enthusiasts and groups explore nearby cafés and lounges, compare atmospheres, browse local events, unlock exclusive discounts, and read verified community reviews.",
    category: "Lifestyle & Discovery",
    platformLabel: "iOS & Android · Live on Stores",
    collaboration: {
      company: "Tech Org",
      role: "Freelance Mobile Application Developer",
      logo: "/images/companies/techorg.jpg",
      logoBg: "cover",
      website: "https://tec-org.com/",
      isClientProduct: true,
    },
    featured: false,
    techOrgProject: true,
    iconType: "cafista",
    iconImage: "/images/apps/cafista/logo.png",
    accentColor: "#4A1525",
    features: [
      "Curated home feed highlighting top discounts, featured local lounge events, and recommended venues",
      "Interactive map discovery distinguishing cafés, lounges, and active discount pins (e.g., 30% off badges)",
      "Rich venue preview cards on the map with photo carousels, live open/closed status, ratings, and working hours",
      "Category and mood-based filtering across specialty cafés and social lounges",
      "Detailed place profiles featuring community reviews, star ratings, and direct review submission",
      "Bilingual Arabic/English onboarding and localized GCC user experience",
    ],
    roleSummary: "Collaborated as a Freelance Mobile Developer with Tech Org to build and ship core discovery and map experiences.",
    contributions: [
      "Built responsive Flutter discovery interfaces including custom map markers, discount badges, and interactive bottom-sheet venue cards.",
      "Implemented category filtering, search workflows, place profile tabs (overview, offers, reviews), and rating submission flows.",
      "Integrated RESTful backend APIs with Clean Architecture and Cubit state management for smooth pagination and caching.",
      "Supported cross-platform release delivery on Google Play and the Apple App Store with Tech Org.",
    ],
    technologies: ["Flutter", "Dart", "Cubit", "REST APIs", "Google Maps", "Localization (AR/EN)"],
    architecture: ["Clean Architecture", "Cubit State Management", "Repository Pattern"],
    screenshots: [
      { src: "/images/apps/cafista/cafista4.png", label: "Onboarding Experience" },
      { src: "/images/apps/cafista/cafista1.png", label: "Home, Discounts & Events" },
      { src: "/images/apps/cafista/cafista3.png", label: "Map Discovery & Discount Pins" },
      { src: "/images/apps/cafista/cafista5.png", label: "Interactive Venue Preview Card" },
      { src: "/images/apps/cafista/cafista2.png", label: "Place Profile & Community Reviews" },
    ],
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.TechOrg.cafista",
      appStore: "https://apps.apple.com/eg/app/cafista-%D9%83%D8%A7%D9%81%D9%8A%D8%B3%D8%AA%D8%A7/id6804681344",
    },
  },
  {
    id: "islamy",
    name: "Islamy",
    arabicName: "إسلامي",
    tagline: "Comprehensive Daily Islamic Companion — Quran, Prayer Times, Adhkar & Hadith",
    description:
      "A comprehensive Arabic-first Islamic companion crafted with Flutter, Clean Architecture, and BLoC. Islamy brings together accurate location-based prayer timelines with Adhan alerts, a Uthmani Holy Quran Mushaf reader, daily Adhkar progress and audio playback, an indexed 34,000+ Hadith library, an interactive Qibla compass, periodic Salawat voice reminders, and a digital Tasbih.",
    category: "Islamic & Utility",
    platformLabel: "Flutter Showcase · Android & iOS",
    featured: true,
    techOrgProject: false,
    iconType: "islamy",
    iconImage: "/images/apps/islamy/logo.png",
    accentColor: "#0F5132",
    bannerImage: "/images/apps/islamy/islamy2.png",
    features: [
      "Live prayer timeline with next-prayer countdown, Adhan toggle, Hijri calendar, and Cairo/GPS location detection",
      "Holy Quran Mushaf reader with Surah index, Meccan/Medinan badges, bookmarking, and last-read progress tracking",
      "Morning, Evening, and Sleep Adhkar oasis with completion progress bars, repetition counters, and audio playback",
      "Authenticated Hadith library indexing Sahih Al-Bukhari, Sahih Muslim, and 34,000+ verified prophetic narrations with pagination",
      "Interactive Qibla compass displaying exact bearing angle, distance to Makkah, and device calibration guidance",
      "Configurable background audio reminder ('Salawat on the Prophet ﷺ') every 5 to 30 minutes plus an electronic Tasbih counter",
    ],
    roleSummary: "Designed and engineered end-to-end using Flutter, Clean Architecture, and BLoC.",
    contributions: [
      "Architected a modular multi-feature Flutter application using Clean Architecture and BLoC with light and dark theme support.",
      "Built high-legibility Arabic typography views for the Quran Mushaf and vocalized Hadith collections with fast local pagination.",
      "Engineered sensor/bearing Qibla direction UI, live prayer countdown timers, daily Adhkar progress persistence, and periodic audio reminders.",
    ],
    technologies: ["Flutter", "Dart", "BLoC", "Clean Architecture", "Audio Playback", "Location & Sensors", "Local Persistence"],
    architecture: ["Clean Architecture", "BLoC State Management", "Offline-Ready Data Layer"],
    screenshots: [
      { src: "/images/apps/islamy/islamy1.png", label: "Home & Live Prayer Countdown" },
      { src: "/images/apps/islamy/islamy4.png", label: "Holy Quran Index & Last Read" },
      { src: "/images/apps/islamy/islamy5.png", label: "Quran Mushaf Page Reader" },
      { src: "/images/apps/islamy/islamy6.png", label: "Daily Adhkar & Audio Progress" },
      { src: "/images/apps/islamy/islamy7.png", label: "Hadith Library (34,000+ Hadiths)" },
      { src: "/images/apps/islamy/islamy8.png", label: "Sahih Al-Bukhari Paginated Reader" },
      { src: "/images/apps/islamy/islamy9.png", label: "Interactive Qibla Compass" },
      { src: "/images/apps/islamy/islamy10.png", label: "Periodic Audio Salawat Reminder" },
      { src: "/images/apps/islamy/islamy11.png", label: "Electronic Tasbih Counter" },
      { src: "/images/apps/islamy/islamy3.png", label: "Quick Access & Hadith of the Day" },
    ],
    links: {
      driveDemo: "https://drive.google.com/file/d/1Xp_3z8Piz7MgMdzCKz8MoT2g3gFrFnCv/view?usp=sharing",
    },
  },
  {
    id: "parajob",
    name: "ParaJob",
    tagline: "Cross-Platform Part-Time & Flexible Job Matching Platform",
    description:
      "A published cross-platform recruitment and flexible-staffing mobile application connecting candidates and university students with part-time and technical job opportunities tailored to their schedules.",
    category: "Jobs & Recruitment",
    platformLabel: "iOS & Android · Live on Stores",
    period: "Nov 2024 – Apr 2025",
    collaboration: {
      company: "ParaJob",
      role: "Part-Time Flutter Developer",
      logo: "/images/companies/parajob.png",
      logoBg: "dark",
      website: "https://para-job.com/",
      isClientProduct: true,
    },
    iconType: "parajob",
    iconImage: "/images/companies/parajob.png",
    accentColor: "#2563EB",
    features: [
      "Candidate job feed with role requirements, shift schedules, and compensation details",
      "Multi-criteria job search and category filtering for rapid opportunity discovery",
      "Streamlined application and offer discovery workflows matching candidates with employers",
      "Cross-platform iOS and Android experience published on the App Store and Google Play",
    ],
    roleSummary: "Part-Time Flutter Developer building and refining candidate-facing mobile flows.",
    contributions: [
      "Developed cross-platform mobile features in Flutter and Dart for both Android and iOS releases.",
      "Built and refined job browsing, filtering, and offer discovery screens to improve navigation clarity and candidate matching speed.",
    ],
    technologies: ["Flutter", "Dart", "Cubit", "REST APIs", "Clean Architecture"],
    architecture: ["Clean Architecture", "Cubit State Management"],
    screenshots: [],
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.sha8alny.shaghalny",
      appStore: "https://apps.apple.com/eg/app/parajob/id6468668018",
      website: "https://para-job.com/",
    },
  },
  {
    id: "shahm-workshop-manager",
    name: "Shahm – Workshop Manager",
    tagline: "Automotive Workshop Operations & Multi-Branch Management",
    description:
      "Shahm – Workshop Manager is a full-featured Flutter mobile application built for automotive service center owners and managers to streamline daily workshop operations. It enables multi-branch workshop management, real-time order tracking from check-in to completion via QR code scanning, service & pricing customization, staff management, and instant push notifications—all wrapped in a clean, RTL-ready Arabic/English interface.",
    category: "Enterprise & Operations",
    platformLabel: "Flutter · Android & iOS",
    featured: true,
    iconType: "flutter",
    iconImage: "/images/apps/shahm/logo.png",
    accentColor: "#0EA5E9",
    features: [
      "Manage multiple automotive service center branches from one app",
      "Track service orders from customer check-in through completion with QR code scanning",
      "Customize workshop services and pricing",
      "Manage workshop staff and receive instant push notifications",
      "Arabic and English interface with RTL support",
    ],
    roleSummary: "Built a Flutter workshop management app for automotive service center owners and managers.",
    contributions: [
      "Implemented multi-branch workshop management and daily operations flows.",
      "Built QR code scanning workflows for tracking orders from check-in to completion.",
      "Added service and pricing customization, staff management, and push notifications.",
      "Delivered an Arabic and English interface with right-to-left layout support.",
    ],
    technologies: ["Flutter", "Dart", "QR Code Scanning", "Push Notifications", "Arabic & English Localization"],
    architecture: ["Flutter", "Mobile Workshop Management"],
    screenshots: [
      { src: "/images/apps/shahm/wm1.jpg", label: "Workshop Manager" },
      { src: "/images/apps/shahm/wm2.png", label: "Workshop Overview" },
      { src: "/images/apps/shahm/wm3.png", label: "Service Orders" },
      { src: "/images/apps/shahm/wm4.png", label: "Order Tracking" },
      { src: "/images/apps/shahm/wm5.png", label: "Workshop Services" },
      { src: "/images/apps/shahm/wm6.png", label: "Staff Management" },
      { src: "/images/apps/shahm/wm7.png", label: "Branch Management" },
      { src: "/images/apps/shahm/wm8.png", label: "Workshop Settings" },
    ],
    links: {
      github: "https://github.com/Kareemm0/workshop_manager",
    },
  },
  {
    id: "movieapp",
    name: "MovieApp",
    tagline: "Native iOS Streaming & Trailer Discovery",
    description:
      "A modern iOS movie and TV discovery app built with SwiftUI and SwiftData. Features concurrent TMDB API feeds, automated YouTube trailer playback via WKWebView, debounced live search across movies and TV shows, and persistent offline watchlist management.",
    category: "Media & Entertainment",
    platformLabel: "Native iOS · SwiftUI",
    featured: true,
    iconType: "flutter",
    accentColor: "#7C3AED",
    features: [
      "Concurrent movie and TV discovery feeds powered by the TMDB API",
      "Automated YouTube trailer playback using WKWebView",
      "Debounced live search across movies and TV shows",
      "Persistent offline watchlist management with SwiftData",
    ],
    roleSummary: "Built a native iOS movie and TV discovery experience with SwiftUI and SwiftData.",
    contributions: [
      "Built responsive native interfaces with SwiftUI and Observation (@Observable).",
      "Loaded discovery feeds concurrently using Swift Concurrency (async/await).",
      "Integrated TMDB and YouTube Data API workflows, including trailer playback in WKWebView.",
      "Implemented debounced search and persistent offline watchlists with SwiftData.",
    ],
    technologies: [
      "Swift",
      "SwiftUI",
      "SwiftData",
      "Observation (@Observable)",
      "Swift Concurrency (async/await)",
      "WebKit (WKWebView)",
      "REST APIs (TMDB & YouTube Data API)",
      "MVVM",
    ],
    architecture: ["MVVM", "SwiftUI", "SwiftData Persistence", "Swift Concurrency"],
    screenshots: [
      { src: "/images/apps/movieapp/movie1.png", label: "Movie Discovery" },
      { src: "/images/apps/movieapp/movie2.png", label: "TV Show Discovery" },
      { src: "/images/apps/movieapp/movie3.png", label: "Movie Details" },
      { src: "/images/apps/movieapp/movie4.png", label: "Trailer Playback" },
      { src: "/images/apps/movieapp/movie5.png", label: "Live Search" },
      { src: "/images/apps/movieapp/movie6.png", label: "Watchlist" },
      { src: "/images/apps/movieapp/movie7.png", label: "Show Details" },
    ],
    links: {
      github: "https://github.com/Kareemm0/MovieApp",
    },
  },
  {
    id: "eshop-compose",
    name: "E-Shop App",
    tagline: "Native Android E-Commerce App for Perfumes & Electronics",
    description:
      "A native Android e-commerce application built from the ground up with Kotlin and Jetpack Compose for browsing and purchasing perfumes and consumer electronics, featuring regional GCC installment and card checkout gateways.",
    category: "E-Commerce",
    platformLabel: "Native Android · Kotlin & Compose",
    period: "May 2026",
    iconType: "compose",
    accentColor: "#10B981",
    features: [
      "Declarative Jetpack Compose catalog browsing for perfumes and electronics",
      "Cart management and multi-step checkout flows",
      "Integrated MyFatoorah payment gateway for regional card and wallet payments",
      "Integrated Tabby buy-now-pay-later (BNPL) split-payment checkout",
    ],
    roleSummary: "Sole Android Engineer designing and implementing the native Kotlin & Jetpack Compose codebase.",
    contributions: [
      "Developed the native Android UI layer using Jetpack Compose and unidirectional data flow.",
      "Integrated MyFatoorah and Tabby SDKs/APIs to provide flexible GCC online payment options.",
      "Structured the project strictly around Clean Architecture to decouple UI, domain use-cases, and data repositories.",
    ],
    technologies: ["Kotlin", "Jetpack Compose", "Clean Architecture", "MyFatoorah", "Tabby", "REST APIs"],
    architecture: ["Clean Architecture", "MVVM / Unidirectional State Flow"],
    screenshots: [],
    links: {},
  },
  {
    id: "mdkhl-parking",
    name: "Mdkhl Parking System",
    tagline: "Smart Parking Reservation & Daily Facility Operations App",
    description:
      "A smart parking management mobile application built at TOT Platform to simplify parking spot reservations, entry/exit coordination, and day-to-day parking facility operations.",
    category: "Enterprise & Operations",
    platformLabel: "Enterprise Mobile · TOT Platform",
    period: "Apr 2025 – Present",
    collaboration: {
      company: "TOT Platform",
      role: "Lead Frontend Flutter Developer",
      logo: "/images/companies/tot.jpg",
      logoBg: "light",
      website: "https://www.totplatform.com/",
      isClientProduct: true,
    },
    iconType: "tot",
    iconImage: "/images/companies/tot.jpg",
    accentColor: "#1D4ED8",
    features: [
      "Simplified parking reservation workflows with real-time slot availability",
      "Daily operational tools for managing active parking sessions and turnover",
      "Responsive cross-platform interface built for fast check-in and operator clarity",
    ],
    roleSummary: "Led frontend Flutter development within TOT Platform's Agile engineering team.",
    contributions: [
      "Led frontend mobile architecture and feature implementation in Flutter and Dart.",
      "Collaborated closely with backend and QA engineers through Git workflows and CI/CD pipelines.",
    ],
    technologies: ["Flutter", "Dart", "Clean Architecture", "BLoC / Cubit", "REST APIs", "CI/CD"],
    architecture: ["Clean Architecture", "BLoC / Cubit State Management"],
    screenshots: [],
    links: {
      website: "https://www.totplatform.com/",
    },
  },
  {
    id: "hr-management",
    name: "HR Management System",
    tagline: "Enterprise Employee Data & Attendance Tracking Application",
    description:
      "An enterprise human-resources mobile platform developed at TOT Platform to centralize employee records, streamline attendance check-ins, and digitize recurring HR workflows.",
    category: "Enterprise & Operations",
    platformLabel: "Enterprise Mobile · TOT Platform",
    period: "Apr 2025 – Present",
    collaboration: {
      company: "TOT Platform",
      role: "Full-Time Flutter Developer",
      logo: "/images/companies/tot.jpg",
      logoBg: "light",
      website: "https://www.totplatform.com/",
      isClientProduct: true,
    },
    iconType: "tot",
    iconImage: "/images/companies/tot.jpg",
    accentColor: "#2563EB",
    features: [
      "Structured employee profile and organizational directory modules",
      "Real-time attendance tracking, shift logs, and leave request workflows",
      "Role-aware mobile screens designed for employees and HR administrators",
    ],
    roleSummary: "Architected core Flutter modules for employee data and attendance workflows at TOT Platform.",
    contributions: [
      "Architected reusable domain and presentation modules for employee management and attendance tracking.",
      "Maintained high code quality across iterative Agile sprints with automated CI/CD builds.",
    ],
    technologies: ["Flutter", "Dart", "Clean Architecture", "BLoC / Cubit", "REST APIs"],
    architecture: ["Clean Architecture", "Modular Feature Packages"],
    screenshots: [],
    links: {
      website: "https://www.totplatform.com/",
    },
  },
  {
    id: "dream-home",
    name: "Dream Home",
    tagline: "Location-Based Skilled Craft Workers & Home Maintenance Marketplace",
    description:
      "A service marketplace mobile application connecting homeowners with skilled craft workers through geospatial discovery and structured request-tracking workflows.",
    category: "On-Demand & Booking",
    platformLabel: "Cross-Platform · Flutter",
    period: "Jun 2025",
    iconType: "flutter",
    accentColor: "#0EA5E9",
    features: [
      "Location-based search to discover nearby craft workers by trade specialty",
      "End-to-end order workflow allowing providers to accept, reject, and update incoming service requests",
      "Real-time status updates and user authentication backed by Firebase",
    ],
    roleSummary: "Designed and built the cross-platform marketplace application.",
    contributions: [
      "Designed and implemented customer discovery and provider order-management screens in Flutter.",
      "Structured state management with Cubit and Clean Architecture backed by Firebase services.",
    ],
    technologies: ["Flutter", "Dart", "Clean Architecture", "Cubit", "Firebase", "Location & Maps"],
    architecture: ["Clean Architecture", "Cubit State Management"],
    screenshots: [],
    links: {},
  },
  {
    id: "two-be",
    name: "Two Be",
    tagline: "Arabic RTL E-Commerce App with MyFatoorah & Tabby Checkout",
    description:
      "Two Be is an Arabic RTL e-commerce mobile application built with Flutter, BLoC/Cubit, and Clean Architecture. Designed around a deep navy (#193A66) and crisp white (#FFFFFF) visual identity with Cairo typography, it delivers a smooth shopping experience featuring user authentication, banner & category discovery, product wishlisting, real-time cart management, and integrated checkout via MyFatoorah and Tabby.",
    category: "E-Commerce",
    platformLabel: "Flutter · Arabic RTL E-Commerce",
    period: "Mar 2025",
    featured: true,
    iconType: "flutter",
    iconImage: "/images/apps/twobe/logo.webp",
    accentColor: "#193A66",
    features: [
      "Arabic RTL shopping interface built around a deep navy (#193A66) and crisp white (#FFFFFF) identity with Cairo typography",
      "User authentication with email/password and social sign-in flows",
      "Promotional banner carousels, category discovery, and best-selling product feeds",
      "Product wishlisting and real-time cart item & quantity management",
      "Integrated online checkout powered by MyFatoorah and Tabby payment gateways",
    ],
    roleSummary: "Designed and engineered the cross-platform Flutter e-commerce application with Clean Architecture and BLoC/Cubit.",
    contributions: [
      "Architected the codebase using Clean Architecture and BLoC/Cubit state management across authentication, catalog, wishlist, and cart modules.",
      "Crafted a cohesive Arabic RTL UI system using #193A66 deep navy and #FFFFFF surfaces paired with Cairo typography.",
      "Implemented real-time cart state management and integrated MyFatoorah and Tabby checkout workflows.",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "BLoC / Cubit",
      "Clean Architecture",
      "MyFatoorah",
      "Tabby",
      "Arabic RTL",
      "REST APIs",
    ],
    architecture: ["Clean Architecture", "BLoC / Cubit State Management", "Repository Pattern"],
    screenshots: [
      { src: "/images/apps/twobe/2b2.jpg", label: "Home, Banners & Category Discovery" },
      { src: "/images/apps/twobe/2b3.jpg", label: "Cart Management & Tabby / MyFatoorah Checkout" },
      { src: "/images/apps/twobe/2b1.jpg", label: "User Authentication & Sign-In" },
    ],
    links: {
      github: "https://github.com/Kareemm0/two_be",
    },
  },
  {
    id: "automotive-marketplace",
    name: "Automotive Services & Car Marketplace",
    tagline: "Vehicle Maintenance Workshops, Spare Parts & Car Buy/Rent Ecosystem",
    description:
      "A full-featured automotive super-app engineered at AppifyMisr combining scheduled workshop maintenance, spare parts inventory, insurance quoting, and a direct buy-and-rent car marketplace.",
    category: "Automotive",
    platformLabel: "Cross-Platform · AppifyMisr",
    period: "Nov 2023 – Nov 2024",
    collaboration: {
      company: "AppifyMisr",
      role: "Software Engineer (Flutter Developer)",
      logo: "/images/companies/appifymisr.png",
      logoBg: "light",
      website: "https://appifymisr.com/",
      isClientProduct: true,
    },
    iconType: "appifymisr",
    iconImage: "/images/companies/appifymisr.png",
    accentColor: "#EA580C",
    features: [
      "Workshop service modules for car wash scheduling, oil & filter changes, and periodic maintenance",
      "Auto spare parts catalog and in-app vehicle insurance quoting flows",
      "Integrated vehicle marketplace enabling users to browse, buy, and rent cars directly",
      "Real-time Firebase data synchronization across mobile and web platforms",
    ],
    roleSummary: "Architected the Flutter mobile application and Firebase synchronization layer at AppifyMisr.",
    contributions: [
      "Architected multi-module maintenance and car rental/purchase flows inside a unified Flutter codebase.",
      "Integrated Firebase for real-time cross-platform synchronization between mobile clients and web dashboards.",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Clean Architecture", "BLoC / Cubit", "REST APIs"],
    architecture: ["Clean Architecture", "Real-Time Cloud Sync"],
    screenshots: [],
    links: {
      website: "https://appifymisr.com/",
    },
  },
  {
    id: "workshop-dashboard",
    name: "Workshop Service Provider Dashboard",
    tagline: "Enterprise Workshop Routing & QR-Driven Service Order Tracking",
    description:
      "An enterprise operational dashboard application engineered to manage daily automotive workshop operations, technician assignments, service routing, and QR-verified job tracking.",
    category: "Enterprise & Operations",
    platformLabel: "Enterprise Tablet & Mobile · Flutter",
    period: "Oct 2024",
    iconType: "flutter",
    accentColor: "#6366F1",
    features: [
      "Daily workshop queue management, employee task assignments, and service bay routing",
      "Real-time QR code scanning to initiate, verify, and track service orders accurately",
      "Operational status boards built with responsive Flutter layouts",
    ],
    roleSummary: "Engineered the enterprise Flutter dashboard and QR order-tracking workflow.",
    contributions: [
      "Built multi-stage service routing and technician assignment modules using Clean Architecture and Cubit.",
      "Implemented real-time camera QR scanning to eliminate manual order lookup errors.",
    ],
    technologies: ["Flutter", "Dart", "Clean Architecture", "Cubit", "QR Scanning", "REST APIs"],
    architecture: ["Clean Architecture", "Cubit State Management"],
    screenshots: [],
    links: {},
  },
  {
    id: "ajylona",
    name: "Ajyalona",
    arabicName: "أجيالنا",
    tagline: "Bani Gazy Summer Festival Mobile App",
    description:
      "A cross-platform Flutter application built for the Bani Gazy Summer Festival, designed to connect attendees with festival events, ticket reservations, live news updates, and youth podcast/media content.",
    category: "Events & Entertainment",
    platformLabel: "Flutter · Live Festival & Media App",
    period: "Sep 2024",
    featured: true,
    iconType: "flutter",
    iconImage: "/images/apps/ajyalona/logo.png",
    accentColor: "#D93848",
    features: [
      "Event discovery and in-app ticket reservation workflows across concerts, expos, and sports",
      "Real-time festival news feed with category filtering (Festival, Culture, Youth, Sports) and social sharing",
      "Integrated festival video highlights powered by video_player",
      "New Generation Platform youth podcast episodes, playlists, and multi-platform streaming links",
      "Global search and full bilingual support (Arabic & English)",
    ],
    roleSummary: "Architected and developed the official cross-platform Flutter festival and media application.",
    contributions: [
      "Structured the codebase with Clean Architecture, flutter_bloc (Cubit), get_it dependency injection, and functional error handling via dartz.",
      "Configured declarative routing with go_router and typed REST networking with dio.",
      "Implemented event ticket reservation flows, categorized news sharing, podcast episode browsing, and native video playback with video_player.",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Clean Architecture",
      "flutter_bloc (Cubit)",
      "go_router",
      "dio",
      "get_it",
      "dartz",
      "video_player",
      "Arabic & English",
    ],
    architecture: ["Clean Architecture", "flutter_bloc (Cubit)", "go_router Navigation", "get_it DI & dartz"],
    screenshots: [
      { src: "/images/apps/ajyalona/ajyalona1.png", label: "Home, Video Highlights & Feed" },
      { src: "/images/apps/ajyalona/ajyalona2.png", label: "Events Program & Ticket Reservations" },
      { src: "/images/apps/ajyalona/ajyalona3.png", label: "Live Festival News & Category Filters" },
      { src: "/images/apps/ajyalona/ajyalona4.png", label: "New Generation Podcast & Episodes" },
    ],
    links: {
      github: "https://github.com/Kareemm0/AJYLONA",
    },
  },
];

export const videosAndArticles: ContentInsightItem[] = [
  {
    id: "islamy-app-walkthrough",
    type: "video",
    title: "Islamy (إسلامي) — Full Flutter App Build & UI Walkthrough",
    subtitle:
      "Hands-on walkthrough and build showcase of Islamy, demonstrating Clean Architecture, BLoC state management, Uthmani Quran Mushaf rendering, Qibla compass calibration, and periodic audio reminders.",
    category: "App Showcase & Build",
    date: "2026",
    durationOrReadTime: "Interactive Build & Demo",
    tags: ["Flutter", "BLoC", "Clean Architecture", "Arabic UI"],
    thumbnail: "/images/apps/islamy/islamy12.png",
    externalUrl: "https://drive.google.com/file/d/1Xp_3z8Piz7MgMdzCKz8MoT2g3gFrFnCv/view?usp=sharing",
    externalLabel: "Open Build / Showcase on Google Drive",
  },
  {
    id: "icthub-flutter-sessions",
    type: "video",
    title: "Production Flutter Engineering: BLoC, Clean Architecture & Live Code Reviews",
    subtitle:
      "Training curriculum and live debugging sessions delivered as a Flutter Instructor at ICTHUB Egypt—guiding developers from state management fundamentals to end-to-end Firebase applications.",
    category: "Teaching & Mentorship · ICTHUB Egypt",
    date: "Jul 2026 – Present",
    durationOrReadTime: "Live Cohort Sessions",
    tags: ["Mentorship", "BLoC / Cubit", "Firebase", "SOLID"],
    externalUrl: "https://www.linkedin.com/in/kareem-mohamed-a9491b205",
    externalLabel: "Follow Session Updates on LinkedIn",
  },
  {
    id: "article-clean-architecture-cubit",
    type: "article",
    title: "Structuring Scalable Flutter Apps with Clean Architecture & Cubit",
    subtitle:
      "Practical blueprint from shipping commercial GCC and enterprise apps: isolating domain use-cases, keeping Cubits lean, and preventing API DTO leakage into Flutter widgets.",
    category: "Architecture Deep-Dive",
    date: "2026",
    durationOrReadTime: "5 min read",
    tags: ["Clean Architecture", "Cubit", "Flutter", "SOLID"],
    articleBody: [
      {
        heading: "Why Layer Boundaries Matter After Launch",
        paragraphs: [
          "Across commercial projects like Jiran, 2B, and enterprise systems at TOT Platform, the hardest mobile bugs rarely come from UI layout—they come from tightly coupled state and network logic when requirements evolve mid-sprint.",
          "Separating every feature into Presentation (Widgets + Cubits), Domain (Entities + Repository Contracts + Use Cases), and Data (DTO Models + Remote/Local Data Sources) ensures backend contract adjustments never ripple directly into screen trees.",
        ],
      },
      {
        heading: "Keeping Cubits Focused on UI State",
        paragraphs: [
          "A Cubit should coordinate user intent and emit immutable states—not parse raw JSON, manage HTTP headers, or hold navigation contexts. Injecting focused domain repositories keeps state transitions deterministic and unit-testable.",
        ],
        codeSnippet: {
          language: "dart",
          code: `class OrdersCubit extends Cubit<OrdersState> {
  OrdersCubit(this._getOrdersUseCase) : super(const OrdersState.initial());

  final GetOrdersUseCase _getOrdersUseCase;

  Future<void> loadOrders(OrderFilter filter) async {
    emit(const OrdersState.loading());
    final result = await _getOrdersUseCase(filter);
    result.fold(
      (failure) => emit(OrdersState.error(failure.message)),
      (orders)  => emit(OrdersState.loaded(orders)),
    );
  }
}`,
        },
      },
      {
        heading: "Key Takeaways From Teaching & Code Reviews",
        paragraphs: [
          "When reviewing student and junior codebases at ICTHUB Egypt, the single highest-leverage improvement is introducing explicit Failure types at the repository boundary so loading, empty, and retryable error states are handled consistently across every screen.",
        ],
      },
    ],
  },
  {
    id: "article-realtime-socketio-flutter",
    type: "article",
    title: "Real-Time Order Lifecycles & In-App Chat in Flutter with Socket.IO",
    subtitle:
      "Lessons learned building bidirectional customer–technician communication and live order status synchronization in Jiran without memory leaks or duplicate listeners.",
    category: "Real-Time Systems",
    date: "2026",
    durationOrReadTime: "6 min read",
    tags: ["Socket.IO", "Dart Streams", "Jiran", "Real-Time"],
    articleBody: [
      {
        heading: "Dual-Role Synchronization Challenges",
        paragraphs: [
          "In an on-demand home services marketplace like Jiran, a single booking moves through quotation submission, acceptance, active technician dispatch, completion, and invoicing—while both customer and technician exchange messages in real time.",
          "Relying on REST polling introduces noticeable lag and unnecessary battery drain. Wrapping Socket.IO inside a dedicated lifecycle-aware service exposes clean Dart Broadcast Streams to feature Cubits.",
        ],
      },
      {
        heading: "Decoupling Socket Events From Widgets",
        paragraphs: [
          "Never attach socket listeners inside StatefulWidget.initState(). Instead, manage connection auth, room joins, reconnection backoff, and event deserialization in the data layer, exposing typed domain events via StreamSubscription.",
        ],
        codeSnippet: {
          language: "dart",
          code: `abstract interface class OrderRealtimeRepository {
  Stream<OrderStatusEvent> watchOrderUpdates(String orderId);
  Stream<ChatMessageEntity> watchOrderChat(String orderId);
  Future<void> sendMessage(SendMessageParams params);
}`,
        },
      },
      {
        heading: "Reconciling REST Snapshots With Live Events",
        paragraphs: [
          "Whenever connectivity drops and reconnects—common on mobile networks—always fetch the authoritative REST snapshot upon socket reconnection so missed intermediate transitions are immediately reconciled in the UI.",
        ],
      },
    ],
  },
  {
    id: "article-gcc-payments-mobile",
    type: "article",
    title: "Integrating MyFatoorah & Tabby Payments in Flutter and Jetpack Compose",
    subtitle:
      "Field guide to implementing card wallets and Buy-Now-Pay-Later (BNPL) checkout flows reliably for Saudi Arabian e-commerce applications.",
    category: "Payments & FinTech",
    date: "2026",
    durationOrReadTime: "4 min read",
    tags: ["MyFatoorah", "Tabby", "Kotlin", "Jetpack Compose", "Flutter"],
    articleBody: [
      {
        heading: "Designing Resilient Mobile Checkout Flows",
        paragraphs: [
          "Delivering e-commerce apps for the KSA market—both in Flutter (2B Application) and natively with Kotlin & Jetpack Compose (E-Shop App)—requires supporting local payment preferences including Mada/Apple Pay via MyFatoorah and split installments via Tabby.",
          "Payment SDKs involve WebView redirects, 3DS challenges, and app-process backgrounding. Treating the mobile callback only as a UI hint while verifying final payment status against your backend webhook state prevents double charges and orphaned carts.",
        ],
      },
      {
        heading: "Unified Payment Abstraction Across Layers",
        paragraphs: [
          "By modeling checkout providers behind a unified PaymentGateway strategy in the domain layer, adding Tabby BNPL alongside MyFatoorah required zero changes to cart calculation or order confirmation screens.",
        ],
      },
    ],
  },
  {
    id: "article-geidea-pax-app-to-app-payments",
    type: "article",
    title: "Building a Production-Grade App-to-App Payment Integration with Geidea & Pax Android POS",
    subtitle:
      "A complete production case study covering certified Pax A920 hardware, Geidea mada App-to-App IPC, backend settlement, crash recovery, concurrency controls, and 14 verified scenarios across 93 automated checks.",
    category: "Payments & FinTech",
    date: "2026",
    durationOrReadTime: "12 min read",
    tags: ["Geidea", "Pax A920", "Flutter", "Kotlin", "Mada", "PCI-DSS", "ZATCA", "POS"],
    references: [
      {
        title: "Geidea POS App-to-App Integration Guide",
        url: "/references/geidea/Geidea_POS_AppToApp_Integration_Guide.pdf",
      },
      {
        title: "MDKHL POS Geidea Integration Code Guide",
        url: "/references/geidea/MDKHL_POS_Geidea_Integration_Code_Guide.pdf",
      },
    ],
    articleBody: [
      {
        heading: "The Challenge and Integration Architecture",
        paragraphs: [
          "Integrating card-present payments on Android POS terminals is rarely as simple as calling a REST API. Certified Pax A920 banking hardware, SAMA ECR v1.08, PCI-DSS, ZATCA Phase 2 E-Invoicing, 4G dropouts, and mid-transaction crashes all shape the design. The mobile app must orchestrate checkout without touching raw card data.",
          "This Smart Parking integration connects a Flutter POS Keeper app with Geidea’s certified Saudi mada financial app (com.pax.edc) through App-to-App Android IPC. It achieved 14/14 passing scenarios (93/93 automated checks). The flow is: exit camera detects an UnPaid invoice; POST /api/Keeper/pos/start locks it Pending; the app dispatches com.pax.edc.PURCHASE; Pax mada performs EMV/NFC and SAMA processing; the Keeper journals the result and calls pos/complete; the backend settles the invoice; a WebSocket relay opens the exit barrier; and ZATCA Phase 2 signs the e-invoice QR.",
          "Online customer payments use a backend-registered Geidea session (POST /api/mobile/payment/invoice/{invoiceId}/session) and the native checkout SDK (net.geidea:PGW-SDK:1.0.0 on Android / GeideaPaymentSDK.xcframework on iOS), with authoritative settlement through HTTPS webhooks. In-person POS payments use Zero-Secret Financial Isolation: the Keeper has no Geidea merchant keys, API passwords, or card-processing libraries. The pre-provisioned com.pax.edc app owns the EMV slot, NFC antenna, encrypted PIN pad, and thermal printer.",
        ],
      },
      {
        heading: "Step 1: Discover and Verify the Payment App",
        paragraphs: [
          "Following Geidea’s Integration Guide for Pax Android Terminal v1.08, the Kotlin platform plugin queries PackageManager before showing POS card checkout. Confirm com.pax.edc is installed and can handle com.pax.edc.PURCHASE. If it is missing, such as on an uncertified consumer phone used for development, disable card checkout and surface hardware diagnostic telemetry.",
        ],
        codeSnippet: {
          language: "kotlin",
          code: `val manager = applicationContext?.packageManager
manager.getPackageInfo("com.pax.edc", PackageManager.GET_ACTIVITIES)`,
        },
      },
      {
        heading: "Step 2: Format Amounts Independently of Locale",
        paragraphs: [
          "The mada app expects Intent.EXTRA_TEXT as a decimal SAR string such as 6.90. Standard String.format or double.toString() can emit 6,90 on Arabic-configured Android devices, which crashes the terminal. Convert integer halalas with BigDecimal to get locale-independent output.",
        ],
        codeSnippet: {
          language: "kotlin",
          code: `val amountText = BigDecimal(amountMinorUnits).movePointLeft(2).toPlainString()`,
        },
      },
      {
        heading: "Step 3: Dispatch the Purchase Intent",
        paragraphs: [
          "The Kotlin plugin constructs an explicit purchase Intent with the formatted amount, backend-generated ORDER_ID, receipt printing preference, and kiosk home-button lock. It launches the mada app with startActivityForResult and request code 0x5054.",
        ],
        codeSnippet: {
          language: "kotlin",
          code: `val intent = Intent("com.pax.edc.PURCHASE").apply {
    type = "text/plain"
    putExtra(Intent.EXTRA_TEXT, amountText)       // e.g. "6.90"
    putExtra("ORDER_ID", referenceId)             // e.g. "MAD260000082"
    putExtra("CUSTOMER_RECEIPT_FLAG", true)       // Auto-print thermal receipt
    putExtra("HOME_BUTTON_STATUS", false)         // Lock home button during tap
}
currentActivity.startActivityForResult(Intent.createChooser(intent, null), 0x5054)`,
        },
      },
      {
        heading: "Step 4: Process EMV/NFC and SAMA Payments",
        paragraphs: [
          "Android backgrounds the Flutter app and brings com.pax.edc to the foreground. The customer taps a contactless card or Apple Pay, or inserts an EMV chip. The mada app contacts the Saudi national banking switch (mada/SAMA), validates the PIN or cryptogram, settles funds, and prints the customer receipt.",
        ],
      },
      {
        heading: "Step 5: Parse the Result and Preserve Transaction Proof",
        paragraphs: [
          "When the terminal finishes, onActivityResult returns status Approved, Declined, or Aborted. The result JSON contains the transaction proof, including RRN, authorization code, PAN, card scheme, entry mode, STAN, terminal ID, amount, ORDER_ID, response code, and response description.",
          `Example terminal result: { "rrn": "261111123733", "auth_code": "221422", "pan": "4424631234561041", "card_scheme": "MADA", "entry_mode": "CONTACTLESS", "stan": "000101", "terminal_id": "SIMA920-0001", "amount": "000000000690", "ORDER_ID": "MAD260000082", "resp_code": "000", "res_desc": "APPROVED" }`,
        ],
        codeSnippet: {
          language: "json",
          code: `{
  "rrn": "261111123733",
  "auth_code": "221422",
  "pan": "4424631234561041",
  "card_scheme": "MADA",
  "entry_mode": "CONTACTLESS",
  "stan": "000101",
  "terminal_id": "SIMA920-0001",
  "amount": "000000000690",
  "ORDER_ID": "MAD260000082",
  "resp_code": "000",
  "res_desc": "APPROVED"
}`,
        },
      },
      {
        heading: "Step 6: Recover a Transaction Without Charging Again",
        paragraphs: [
          "If the terminal battery dies, the app crashes, or Android drops the IPC result after the card has been charged, retrying the purchase risks a duplicate charge. Geidea’s Section 10 recovery route uses TRANSACTION_DETAILS_BY_ORDER_ID with request code 0x5055. The terminal looks up ORDER_ID in its local database and returns the prior approved proof without activating the card reader.",
        ],
        codeSnippet: {
          language: "kotlin",
          code: `val intent = Intent("com.pax.edc.TRANSACTION_DETAILS_BY_ORDER_ID").apply {
    type = "text/plain"
    putExtra("ORDER_ID", orderId)
}
currentActivity.startActivityForResult(intent, 0x5055)`,
        },
      },
      {
        heading: "End-to-End Backend Synchronization and Crash-Proofing",
        paragraphs: [
          "Every POS transaction follows an atomic distributed protocol. For idempotent pre-authorization (POST /api/Keeper/pos/start), the app sends a client-generated UUID v4 clientRequestId, invoiceId, discount, and terminalId. The ASP.NET Core backend calculates exact VAT and halalas (amountMinorUnits), locks the SQL Server invoice to Pending (2), creates a Pending (0) payment record, and issues a unique ORDER_ID such as MAD260000082.",
          "Before calling the backend to settle, PosPaymentRecordStore persists the terminal approval JSON to local flash memory. If 4G drops, the proof is not lost. For settlement and audit (POST /api/Keeper/pos/complete), the app submits the RRN, approval code, masked PAN, SAMA response code, and device metadata. The backend moves Payment to Success (1) and Invoice to Paid (0), strips card expiry from PosTerminalResults, sends a WebSocket relay command to open the physical parking barrier (gateOpened: true), and requests a ZATCA Phase 2 cryptographic Base64 TLV QR code for the thermal receipt.",
        ],
      },
      {
        heading: "Cross-Channel Concurrency: Distributed Mutex Locking",
        paragraphs: [
          "Drivers can pay online in the Customer Mobile App while approaching the exit, so online and POS channels share one authoritative SQL Server ledger. Whichever channel reaches /session or pos/start first acquires the invoice lock (InvoiceType = Pending (2)). The slower channel is rejected with PaymentPending, preventing card entry during another payment.",
          "If the driver already paid online, pos/start returns outcome: AlreadyPaid with paymentNumber and paidAt. The POS locks the card reader and gives the keeper a button to raise the barrier directly.",
        ],
      },
      {
        heading: "Real-World Edge Cases and Empirical Verification",
        paragraphs: [
          "The automated suite replicated terminal behavior and verified 14/14 scenarios (93/93 checks). S02 Retry Idempotency: resending pos/complete returns HTTP 200 with gateOpened: false and creates no duplicate rows or barrier pulses. S03 Amount Mismatch: if a misconfigured terminal charges 147.00 SAR instead of 0.75 SAR, the backend settles because funds moved and stamps flags = [AmountMismatch] for finance audit.",
          "S04/S05 Declined (051) / Aborted: cancel payment, revert invoice to UnPaid, and keep the barrier closed for another tap. S06 IPC Result Lost: recover approval using TRANSACTION_DETAILS_BY_ORDER_ID without charging again. S08 Late Approval After Decline: leave the Cancelled payment unchanged, add a second audit row flagged DuplicateCharge for refund, and keep the invoice unpaid.",
          "S09 Terminal Echoes Alien Order ID: settle because funds moved, but flag OrderMismatch in PosTerminalResults. S10 Contradiction (declined + code 000): honor status = declined, cancel payment, and flag CodeMismatch. S11 SAMA Code 400 Approval: accept response code 400 as valid alongside 000. S12 Entry-Gate Manual Checkout: process payment and mark invoice Paid, but ensure gateOpened = false so an entry barrier never opens on checkout.",
        ],
      },
      {
        heading: "Key Takeaways for Mobile and FinTech Engineers",
        paragraphs: [
          "Isolate PCI scope with App-to-App IPC: let the bank-certified com.pax.edc application own the hardware, PIN pad, and SAMA switch communication. Never trust locale-dependent money formatting: convert integer minor units with BigDecimal to avoid comma-separator crashes in non-English locales.",
          "Design for crash recovery first: persist terminal proofs locally before network calls and use TRANSACTION_DETAILS_BY_ORDER_ID so a dropped IPC callback never becomes a double charge. Build defensive audit flags: when money moves with unexpected metadata—amount mismatches, alien order IDs, or contradictory status codes—settle safely and flag the case for reconciliation rather than silently failing.",
        ],
      },
    ],
  },
];
