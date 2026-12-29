export const profile = {
  name: 'Balaji Kammilla',
  firstName: 'Balaji',
  lastName: 'Kammilla',
  initials: 'BK',
  role: 'Java Backend Developer',
  tagline: 'Spring Boot · RESTful APIs · Cloud & CI/CD',
  rolesCycle: [
    'Java Backend Developer',
    'Spring Boot Engineer',
    'RESTful API Builder',
    'CI/CD & Automation Crafter',
  ],
  location: 'Madanapalle, Andhra Pradesh, India',
  phone: '+91-8096602533',
  email: 'balajikammilla@gmail.com',
  linkedin: 'https://linkedin.com/in/balaji-kammilla-80326126b',
  github: 'https://github.com/BalajiKammilla',
  resumeUrl: `${import.meta.env.BASE_URL}Balaji_Kammilla_Resume.docx`,
  resumeFileName: 'Balaji_Kammilla_Resume.docx',
  greeting: 'Hello, thank you for visiting',
  availability: 'Open to meaningful engineering opportunities & collaborations',
  heroSummary:
    "I build the part of an app you don't see but always rely on. For 3+ years, I've been creating fast, reliable APIs with Java and Spring Boot, backed by PostgreSQL and MySQL. I also know how to work effectively with AI tools like Claude, using them to code faster, test better, and improve code quality. I like turning complex problems into simple, clean solutions.",
  aboutStory: [
    'With 3+ years of hands-on backend engineering experience, I genuinely enjoy the quiet craft behind reliable software: clean domain boundaries, thoughtful database design, predictable error handling, and deployments teams can trust.',
    'At Aptiway Technologies, I have been privileged to shape production services for HuriMoney-Wakati and CNAM-Mobis — working across PostgreSQL, MySQL, role-based access rules, internationalization, third-party integrations, Docker, AWS, and Jenkins CI/CD.',
    'Outside client platforms, I love automating everyday developer friction — like building JARVIS, a voice-activated desktop assistant that monitors Jenkins builds and organizes daily work. I also thoughtfully pair core engineering fundamentals with AI-assisted tools (Claude, GitHub Copilot) to improve speed, clarity, and quality.',
  ],
}

export const stats = [
  {
    value: '3+',
    label: 'Years Experience',
    detail: 'Designing & supporting Java backend services across the SDLC',
  },
  {
    value: '2',
    label: 'Production Platforms',
    detail: 'FinTech & transaction backends shipped at Aptiway Technologies',
  },
  {
    value: '7',
    label: 'Role Tiers Enforced',
    detail: 'Fine-grained visibility rules across KYC & onboarding workflows',
  },
  {
    value: '24/7',
    label: 'Automation Mindset',
    detail: 'Cron schedulers, Jenkins CI/CD pipelines & voice build watchers',
  },
]

export const principles = [
  {
    title: 'Reliability Over Shortcuts',
    description:
      'Every state transition, enum check, and database constraint is designed intentionally so edge cases are prevented before they reach users.',
    accent: 'amber',
    icon: 'ShieldCheck',
  },
  {
    title: 'Polite, Clear API Design',
    description:
      'Consistent response structures, localized messages via X-Language headers, and domain-specific exception handling make APIs a pleasure to consume.',
    accent: 'cyan',
    icon: 'Globe2',
  },
  {
    title: 'Ownership in Production',
    description:
      'From diagnosing PostgreSQL constraints to troubleshooting Docker, EC2, and Jenkins builds, I stay patient, thorough, and collaborative until resolved.',
    accent: 'amber',
    icon: 'Cpu',
  },
  {
    title: 'Continuous, Curious Growth',
    description:
      'I combine solid OOP and SQL fundamentals with modern AI-assisted workflows (Claude & GitHub Copilot) to learn faster and write cleaner code.',
    accent: 'cyan',
    icon: 'Sparkles',
  },
]

export const terminalEndpoints = [
  {
    id: 'about',
    method: 'GET',
    path: '/api/v1/developer/profile',
    status: '200 OK',
    latency: '14ms',
    payload: [
      { key: 'name', value: '"Balaji Kammilla"' },
      { key: 'role', value: '"Java Backend Developer"' },
      { key: 'experience', value: '"3+ years"' },
      { key: 'company', value: '"Aptiway Technologies Pvt Ltd"' },
      { key: 'focus', value: '["Spring Boot", "REST APIs", "FinTech", "CI/CD"]' },
      { key: 'mindset', value: '"Polite, dependable, curious & accountable"' },
    ],
  },
  {
    id: 'stack',
    method: 'GET',
    path: '/api/v1/developer/stack',
    status: '200 OK',
    latency: '11ms',
    payload: [
      { key: 'backend', value: '["Java", "Spring Boot", "Spring Data JPA", "Hibernate"]' },
      { key: 'databases', value: '["PostgreSQL", "MySQL", "Query Optimization"]' },
      { key: 'cloudOps', value: '["Docker", "AWS EC2", "AWS S3", "Jenkins"]' },
      { key: 'integrations', value: '["REST Clients", "SMS APIs", "SMTP / Email APIs"]' },
      { key: 'aiTools', value: '["Claude", "GitHub Copilot"]' },
      { key: 'i18n', value: '"X-Language header localization"' },
    ],
  },
  {
    id: 'values',
    method: 'GET',
    path: '/api/v1/developer/values',
    status: '200 OK',
    latency: '9ms',
    payload: [
      { key: 'communication', value: '"Respectful, transparent & solution-first"' },
      { key: 'apiContract', value: '"Clean error codes & predictable payloads"' },
      { key: 'delivery', value: '"Agile/Scrum with steady production care"' },
      { key: 'status', value: '"Ready to contribute with warmth & rigor"' },
      { key: 'contact', value: `"${profile.email}"` },
    ],
  },
]

export const experiences = [
  {
    id: 'wakati',
    role: 'Java Developer',
    company: 'Aptiway Technologies Pvt Ltd',
    project: 'HuriMoney-Wakati',
    period: 'Sep 2024 – Present',
    duration: 'Current Role',
    accent: 'amber',
    summary:
      'Leading backend enhancements for the Wakati platform — powering user registration, multi-stage KYC onboarding, wallet lifecycle integrity, role-based visibility, multilingual APIs, and Jenkins/Docker deployments.',
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'REST APIs', 'PostgreSQL', 'Docker', 'AWS EC2/S3', 'Jenkins'],
    groups: [
      {
        title: 'Onboarding & KYC Architecture',
        items: [
          'Built resilient user registration and re-registration workflows handling rejected users, duplicate mobile checks, lifecycle states, and database cleanup.',
          'Engineered KYC document management flows for upload, re-upload, promotion, visibility, and status transitions across onboarding stages.',
          'Enforced visibility rules for 7 distinct user roles: Admin, Front Desk, Adjudicator, Receiver, Dealer, Super Dealer, and Partner Agent.',
        ],
      },
      {
        title: 'Data Integrity, APIs & i18n',
        items: [
          'Designed and optimized PostgreSQL queries and persistence logic for Account Holder, User, Wallet, and Document entities with enum-based state validation.',
          'Enforced lifecycle validation rules across Account Holder, Account, and User Wallet entities so operations execute only in valid states.',
          'Applied internationalization (i18n) via user-preferred language / X-Language headers alongside structured error codes and domain-specific exception handling.',
        ],
      },
      {
        title: 'Integrations, Automation & DevOps',
        items: [
          'Integrated external SMS notification services, third-party email APIs, and SMTP configurations for reliable transactional delivery.',
          'Configured cron-based scheduled jobs for automated platform operations.',
          'Administered Jenkins CI/CD pipelines with GitHub and resolved production issues across PostgreSQL, EC2, Docker, and service startup failures.',
        ],
      },
    ],
  },
  {
    id: 'mobis',
    role: 'Java Developer',
    company: 'Aptiway Technologies Pvt Ltd',
    project: 'CNAM-Mobis',
    period: 'Nov 2023 – Jul 2024',
    duration: '9 Months',
    accent: 'cyan',
    summary:
      'Developed and supported scalable RESTful backend services for user and transaction management — focusing on MySQL optimization, secure external SMS communication, and clean request validation.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'REST Clients', 'Postman', 'Eclipse'],
    groups: [
      {
        title: 'Core Services & Persistence',
        items: [
          'Built and maintained scalable RESTful backend APIs in Java and Spring Boot for user and transaction workflows.',
          'Designed and managed MySQL persistence layers with optimized queries across core transaction flows.',
        ],
      },
      {
        title: 'Reliability & Collaboration',
        items: [
          'Integrated external SMS REST services using REST clients for secure, reliable transaction notifications.',
          'Implemented thorough request validation, exception handling, and response transformation for consistent API contracts.',
          'Collaborated closely with cross-functional teams to translate business requirements into dependable features within agreed timelines.',
        ],
      },
    ],
  },
]

export const projects = [
  {
    id: 'hurimoney-wakati',
    title: 'HuriMoney-Wakati',
    subtitle: 'FinTech Onboarding, KYC & Digital Wallet Backend',
    category: 'FinTech Backend',
    period: 'Sep 2024 – Present',
    organization: 'Aptiway Technologies Pvt Ltd',
    accent: 'amber',
    featured: true,
    shortDescription:
      'Production-grade Spring Boot backend powering customer registration, multi-stage KYC verification, 7-tier role visibility, wallet lifecycle safety, and localized APIs.',
    context:
      'Digital financial platforms demand zero ambiguity around identity verification, duplicate accounts, and wallet state transitions. Wakati needed dependable backend workflows that coordinate onboarding smoothly across seven operational roles and multiple languages.',
    highlights: [
      'Registration & re-registration engine safely handling rejected applicants, duplicate mobile numbers, lifecycle cleanup, and re-onboarding.',
      'End-to-end KYC document management covering upload, re-upload, promotion, visibility controls, and status handling.',
      'Fine-grained RBAC visibility rules spanning Admin, Front Desk, Adjudicator, Receiver, Dealer, Super Dealer, and Partner Agent.',
      'Localized REST API responses using X-Language headers with structured error codes and domain-specific exception handling.',
      'PostgreSQL schema & query optimization across Account Holder, User, Wallet, and Document domain entities.',
      'External SMS, third-party email API, SMTP transactional mail, cron-based automation, and Jenkins/Docker/EC2 deployment ownership.',
    ],
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'REST APIs', 'i18n', 'Docker', 'AWS EC2', 'Jenkins'],
    architecture: {
      nodes: [
        { label: 'Multi-Role Clients', sub: '7 RBAC Tiers', color: 'cyan' },
        { label: 'Spring Boot APIs', sub: 'i18n + Validation', color: 'amber' },
        { label: 'KYC & Wallet Core', sub: 'Lifecycle Guards', color: 'amber' },
        { label: 'PostgreSQL', sub: 'Tuned Queries', color: 'cyan' },
        { label: 'SMS / Email / Cron', sub: 'Async Integrations', color: 'amber' },
      ],
    },
    links: {
      label: 'Enterprise Platform (Private Codebase)',
    },
  },
  {
    id: 'cnam-mobis',
    title: 'CNAM-Mobis',
    subtitle: 'User & Transaction Management REST Platform',
    category: 'FinTech Backend',
    period: 'Nov 2023 – Jul 2024',
    organization: 'Aptiway Technologies Pvt Ltd',
    accent: 'cyan',
    featured: true,
    shortDescription:
      'Scalable Java & Spring Boot REST platform delivering clean user and transaction APIs, tuned MySQL persistence, and reliable SMS notification integrations.',
    context:
      'Reliable transaction workflows depend on strict request validation, clear error responses, and timely user notifications. CNAM-Mobis required maintainable REST services backed by fast MySQL queries and dependable third-party messaging.',
    highlights: [
      'Designed and supported RESTful APIs in Java & Spring Boot for user lifecycle and transaction management.',
      'Built MySQL persistence layers with optimized queries to handle growing user and transaction records cleanly.',
      'Integrated external SMS REST clients for secure, dependable transaction notifications and user updates.',
      'Implemented request validation, unified exception handling, and clean response transformation across endpoints.',
      'Partnered with cross-functional teams to turn business goals into timely, production-ready features.',
    ],
    tech: ['Java', 'Spring Boot', 'MySQL', 'RESTful APIs', 'REST Clients', 'Postman', 'Eclipse'],
    architecture: {
      nodes: [
        { label: 'Web / Mobile Clients', sub: 'JSON Requests', color: 'cyan' },
        { label: 'Validation Layer', sub: 'DTO & Rules', color: 'amber' },
        { label: 'Transaction Service', sub: 'Spring Boot', color: 'cyan' },
        { label: 'MySQL Database', sub: 'Optimized SQL', color: 'amber' },
        { label: 'SMS REST Client', sub: 'Notifications', color: 'cyan' },
      ],
    },
    links: {
      label: 'Enterprise Platform (Private Codebase)',
    },
  },
  {
    id: 'jarvis-assistant',
    title: 'JARVIS — Daily Work Assistant',
    subtitle: 'Voice-Activated CI/CD Watcher & Productivity Agent',
    category: 'Automation',
    period: 'Personal Project',
    organization: 'Open Source on GitHub',
    accent: 'amber',
    featured: true,
    shortDescription:
      'A thoughtful local Windows voice assistant ("Hey Jarvis") that tracks Jenkins CI/CD builds in real time, announces FlowDesk updates, and automates attendance & tasks in Excel.',
    context:
      'During busy development sprints, context-switching between Jenkins tabs, task boards, timesheets, and break timers breaks focus. I built JARVIS to run quietly and safely on a local laptop — respecting credentials while automating the repetitive parts of a developer day.',
    highlights: [
      'Real-time Jenkins CI/CD watcher polling every 5 seconds, announcing build starts/completions, and displaying the last 12 console lines on failure.',
      'Safe voice-triggered deployments with job alias mapping and explicit confirmation prompts so similar-sounding names are never mistakenly deployed.',
      '"Hey Jarvis" wake-word voice pipeline adapting to background noise, with natural Windows TTS responses and mic/network health warnings.',
      'Morning launcher logging daily attendance to Excel while opening configured workspace apps and browser tabs automatically.',
      'FlowDesk board watcher announcing new cards and column transitions with encrypted session handling and zero hardcoded server addresses.',
      'Packaged as a standalone Windows executable with a clean config template separating secrets from committed code.',
    ],
    tech: ['Python', 'CustomTkinter', 'Jenkins REST API', 'SpeechRecognition', 'TTS', 'OpenPyXL', 'PyInstaller'],
    architecture: {
      nodes: [
        { label: 'Voice / GUI Input', sub: 'Wake Word Engine', color: 'cyan' },
        { label: 'Agent Core & NLP', sub: 'Safe Parser', color: 'amber' },
        { label: 'Jenkins Watcher', sub: '5s Poll + Logs', color: 'amber' },
        { label: 'FlowDesk Sync', sub: 'Encrypted Auth', color: 'cyan' },
        { label: 'Excel & Timers', sub: 'Work Tracker', color: 'amber' },
      ],
    },
    links: {
      github: 'https://github.com/BalajiKammilla/mini-task-agent',
      label: 'View on GitHub',
    },
  },
]

export const skillCategories = [
  {
    id: 'backend',
    label: 'Languages & Frameworks',
    tagline: 'Strong foundations for clean, maintainable backend architecture.',
    skills: [
      { name: 'Java', note: 'Core & enterprise backend development' },
      { name: 'Spring Boot', note: 'Production microservices & REST apps' },
      { name: 'Spring MVC', note: 'Controller, filter & interceptor flows' },
      { name: 'Spring Data JPA', note: 'Repository & persistence abstractions' },
      { name: 'Hibernate ORM', note: 'Entity mapping & relationship tuning' },
      { name: 'OOP Principles', note: 'Modular, readable domain design' },
    ],
  },
  {
    id: 'apis',
    label: 'API Development',
    tagline: 'Predictable, well-documented contracts teams enjoy integrating.',
    skills: [
      { name: 'RESTful APIs', note: 'Resource-oriented HTTP service design' },
      { name: 'REST Clients', note: 'Reliable third-party API consumption' },
      { name: 'JSON & XML', note: 'Clean serialization & payload mapping' },
      { name: 'API Integration', note: 'SMS gateways, email APIs & webhooks' },
      { name: 'Swagger / OpenAPI', note: 'Clear, interactive API documentation' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    tagline: 'Integrity-first schemas and tuned SQL performance.',
    skills: [
      { name: 'PostgreSQL', note: 'Constraints, enums & production tuning' },
      { name: 'MySQL', note: 'Transaction & user data modeling' },
      { name: 'SQL', note: 'Complex joins, indexing & diagnostics' },
      { name: 'Database Design', note: 'Normalized entity lifecycle schemas' },
      { name: 'Query Optimization', note: 'Eliminating slow paths & bottlenecks' },
      { name: 'pgAdmin & DBeaver', note: 'Inspection & migration support' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Cloud',
    tagline: 'Smooth paths from commit to reliable production.',
    skills: [
      { name: 'Docker', note: 'Consistent containerized builds & runs' },
      { name: 'Docker Desktop', note: 'Local environment parity & testing' },
      { name: 'AWS EC2', note: 'Application hosting & troubleshooting' },
      { name: 'AWS S3', note: 'Document & asset object storage' },
      { name: 'Jenkins', note: 'CI/CD pipelines & job administration' },
      { name: 'GitHub Actions', note: 'Automated workflows & checks' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & AI',
    tagline: 'Modern tooling paired thoughtfully with engineering judgment.',
    skills: [
      { name: 'Git & GitHub', note: 'Clean branching & collaborative reviews' },
      { name: 'Postman', note: 'API testing, collections & verification' },
      { name: 'Maven & Gradle', note: 'Dependency & build lifecycle management' },
      { name: 'IntelliJ IDEA & Eclipse', note: 'Productive Java debugging & refactoring' },
      { name: 'Claude', note: 'AI-assisted design review & code clarity' },
      { name: 'GitHub Copilot', note: 'Faster boilerplate & test coverage' },
    ],
  },
  {
    id: 'practices',
    label: 'Practices',
    tagline: 'The quiet habits that turn working code into dependable software.',
    skills: [
      { name: 'SDLC & Agile/Scrum', note: 'Iterative delivery with team empathy' },
      { name: 'Exception Handling', note: 'Structured domain error codes' },
      { name: 'Input Validation', note: 'Defending API boundaries gracefully' },
      { name: 'Internationalization (i18n)', note: 'X-Language header localization' },
      { name: 'Unit Testing', note: 'Verifying core rules with confidence' },
      { name: 'Production Support', note: 'Calm root-cause debugging & fixes' },
    ],
  },
]

export const education = {
  degree: 'Bachelor of Technology (B.Tech)',
  score: '73%',
  institution: 'Adithya College of Engineering',
  location: 'Madanapalle, Andhra Pradesh – 517325',
  summary:
    'Built a strong analytical foundation in software engineering, object-oriented programming, databases, and collaborative problem solving that guides my backend work every day.',
}

export const collaborationStyle = [
  'Respectful, clear communication with product, QA, and frontend teammates.',
  'Thoughtful error messages and documentation so future developers save time.',
  'Steady composure while tracing production bugs, logs, and deployment failures.',
  'Grateful for feedback and always eager to learn smarter, cleaner patterns.',
]
