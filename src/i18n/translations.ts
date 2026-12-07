export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Work",
      skills: "Stack",
      experience: "Journey",
      devops: "DevOps",
      contact: "Contact",
    },
    hero: {
      availableForWork: "Available for Work",
      hi: "Hi, I'm",
      name: "Keryakos Alkis Felopater",
      headlineLead: "I engineer",
      headlineHighlight: "scalable products",
      headlineTail: "from pixel to cluster.",
      roles: "Fullstack Developer · Flutter Engineer · DevOps Architect",
      quote: "Building high-craft web platforms, smooth mobile apps, and automated cloud pipelines.",
      viewProjects: "Explore Work",
      downloadFullstackCV: "Fullstack CV",
      downloadFlutterCV: "Flutter CV",
      statusTag: "PROD · HEALTHY · 99.9%",
      featuredLabel: "LATEST DEPLOY",
    },
    about: {
      kicker: "CAPABILITIES",
      title: "Engineering",
      subtitle: "the Future",
      p1: "I am a passionate engineer obsessed with solving complex problems through elegant code and robust infrastructure. My expertise spans fullstack web development, Flutter mobile applications, and Cloud & DevOps engineering.",
      p2: "Whether it's crafting a pixel-perfect modern UI/UX experience, designing automated CI/CD pipelines, or optimizing scalable systems, I bring a product-minded approach to technical execution.",
      stats: [
        { value: 13, suffix: "+", label: "Shipped Systems" },
        { value: 3, suffix: "", label: "Core Disciplines" },
        { value: 1248, suffix: "+", label: "Git Commits" },
        { value: 99, suffix: ".9%", label: "Reliability Focus" },
      ],
      cards: [
        { title: "Fullstack Web", desc: "Building scalable and responsive modern web applications with Next.js & Node.js." },
        { title: "Flutter Mobile", desc: "Creating cross-platform mobile experiences with buttery 60fps animations." },
        { title: "Desktop & POS", desc: "Developing comprehensive offline-first desktop software and Cashier (POS) systems." },
        { title: "Cloud & DevOps", desc: "Automating CI/CD pipelines, orchestrating containers, and managing Linux servers." },
        { title: "Performance", desc: "Optimizing UI/UX, database queries, and resilient system architectures." }
      ]
    },
    experience: {
      kicker: "JOURNEY",
      title: "Experience &",
      subtitle: "Credentials",
      deckHint: "Click any credential card to bring it forward",
      items: [
        { role: "Fullstack Developer", company: "Freelance / Projects", period: "Web & Systems", desc: "Architected and developed scalable web applications using Next.js, React, Node.js, and PostgreSQL. Focused on delivering premium, high-performance user experiences." },
        { role: "Flutter Mobile Developer", company: "Freelance / Projects", period: "iOS & Android", desc: "Built cross-platform mobile applications with complex state management, real-time database integrations, and customized UI components." },
        { role: "DevOps Engineer Trainee", company: "Continuous Learning & Projects", period: "Cloud & CI/CD", desc: "Designed automated CI/CD pipelines, containerized applications using Docker, and managed clusters via Kubernetes on AWS and Linux." }
      ]
    },
    education: {
      title: "Education &",
      subtitle: "Certifications",
      items: [
        { title: "College of Computing and Information Technology", subtitle: "Arab Academy for Science, Technology and Maritime Transport (AASTMT)", date: "Grade: Very Good" },
        { title: "Flutter Course", subtitle: "Information Technology Institute (ITI) - Ministry of Communications and IT", date: "Completed" },
        { title: "DevOps Engineer Certification", subtitle: "Digital Egypt Pioneers Initiative (DEPI) - Ministry of Communications and IT", date: "Certified" },
        { title: "Micro1 Passed Interview & Certificate", subtitle: "Micro1 World-Class Developer Assessment", date: "Certified" }
      ]
    },
    skills: {
      kicker: "TECH ARSENAL",
      title: "Technical",
      subtitle: "Stack",
      desc: "Comprehensive toolset for building scalable web apps, mobile solutions, and robust cloud infrastructure.",
      allTab: "All",
      categories: [
        { title: "Frontend", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js", "HTML5", "CSS3"] },
        { title: "Backend & Database", skills: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Firebase", "Prisma ORM", "REST APIs", "GraphQL"] },
        { title: "Mobile Development", skills: ["Flutter", "Dart", "Provider / Riverpod", "Firebase Auth", "SQLite"] },
        { title: "DevOps & Cloud", skills: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "AWS", "Linux", "Nginx", "Prometheus", "Grafana"] },
        { title: "Tools & Platforms", skills: ["Git & GitHub", "Vercel", "Railway", "Postman", "Figma", "Stripe"] },
        { title: "Languages", skills: ["JavaScript", "TypeScript", "Python", "Dart", "C++"] }
      ]
    },
    projects: {
      kicker: "SELECTED WORK",
      title: "Featured",
      subtitle: "Projects",
      code: "Code",
      live: "Live Demo",
      details: "Case Study",
      autoPlay: "Auto-Rotate",
      pausePlay: "Pause",
      showAll: "Show All Projects",
      hideAll: "Hide Grid View",
      filters: {
        all: "All",
        fullstack: "Fullstack",
        mobile: "Flutter / Desktop",
        devops: "DevOps",
      },
      items: [
        { id: "al-mustashar", category: "mobile", title: "Al-Mustashar Wood ERP", desc: "Offline-first Arabic Desktop ERP for wood trading, batch inventory, invoicing, treasury, and 15+ financial reports.", role: "Desktop / Fullstack Developer" },
        { id: "re3aya", category: "mobile", title: "Re3aya (رِعَايَة) System", desc: "Flutter & Supabase church family registry and educational progression system with centralized web admin dashboard.", role: "Flutter & Fullstack Architect" },
        { id: "educational-platform", category: "fullstack", title: "Educational Platform", desc: "A comprehensive learning management system with robust backend and scalable architecture.", role: "Fullstack Developer" },
        { id: "dokran", category: "fullstack", title: "DOKRAN Store", desc: "Full-featured shopping system with admin dashboard, favorites, cart, and seamless API integration.", role: "Fullstack Developer" },
        { id: "healing-touch", category: "mobile", title: "Healing Touch", desc: "A comprehensive healthcare application connecting patients with specialized medical services.", role: "Mobile Developer" },
        { id: "elda7e7", category: "mobile", title: "Elda7e7 POS", desc: "A comprehensive Desktop Cashier (POS) System with advanced inventory management and sales tracking.", role: "Desktop / Fullstack Developer" },
        { id: "coffee-shop", category: "fullstack", title: "Coffee Shop Web", desc: "A modern web application for a premium coffee shop with an interactive menu and online ordering.", role: "Fullstack Developer" },
        { id: "chicko-web", category: "fullstack", title: "Chicko Web", desc: "A vibrant and dynamic website for a fast-food restaurant chain with a seamless online ordering experience.", role: "Frontend Developer" },
        { category: "mobile", title: "Sugar Mate", desc: "Personalized recommendations and health monitoring for diabetics using Machine Learning.", role: "Mobile Developer" },
        { category: "devops", title: "URL Shortener & Monitoring", desc: "Containerized web service featuring custom Grafana dashboards and Prometheus integration for advanced metrics tracking.", role: "DevOps Engineer" },
        { category: "mobile", title: "Budget App", desc: "Financial management mobile app with tracking and categorization.", role: "Mobile Developer" },
        { category: "devops", title: "DevOps CI/CD Pipeline", desc: "Automated deployment workflow ensuring seamless delivery and testing.", role: "DevOps Engineer" },
        { category: "devops", title: "Kubernetes Deployment", desc: "Container orchestration with scaling, monitoring, and Nginx reverse proxy.", role: "DevOps Engineer" }
      ]
    },
    github: {
      title: "GitHub",
      subtitle: "Activity",
      commits: "Commits",
      prs: "Pull Requests",
      stars: "Stars Earned",
      contributions: "Contributions in last year"
    },
    architecture: {
      kicker: "BLUEPRINTS",
      title: "System",
      subtitle: "Architecture",
      desc: "Explore how data, state, and containers flow in the production systems I engineer. Click any node to inspect.",
      tabs: [
        {
          id: "fullstack",
          label: "Fullstack Web",
          summary: "Edge-cached SSR frontend backed by stateless APIs, relational integrity, and real-time sync.",
          nodes: [
            { title: "Next.js App Router", tag: "FRONTEND", latency: "18ms", desc: "Hybrid SSR/SSG UI with React Server Components, Tailwind v4, and Framer Motion." },
            { title: "Node.js / Express API", tag: "GATEWAY", latency: "24ms", desc: "RESTful & WebSocket endpoints protected with JWT HttpOnly auth and Zod validation." },
            { title: "PostgreSQL + Prisma", tag: "DATABASE", latency: "9ms", desc: "Normalized relational schema with atomic transactions and indexed queries." },
            { title: "Docker + Nginx", tag: "RUNTIME", latency: "3ms", desc: "Containerized microservices with reverse proxy, TLS, and health checks." },
          ],
        },
        {
          id: "flutter",
          label: "Flutter & Offline ERP",
          summary: "60fps cross-platform UI paired with offline-first local storage and cloud synchronization.",
          nodes: [
            { title: "Flutter / Electron UI", tag: "CLIENT", latency: "16ms", desc: "RTL-native Arabic & English interfaces at 60fps across iOS, Android, and Desktop." },
            { title: "BLoC / Zustand State", tag: "STATE", latency: "1ms", desc: "Predictable event-driven state management with zero UI jank." },
            { title: "SQLite Local Engine", tag: "OFFLINE", latency: "2ms", desc: "Instant offline reads/writes with atomic transactions and backup snapshots." },
            { title: "Supabase / Firebase", tag: "CLOUD SYNC", latency: "42ms", desc: "Row-Level Security (RLS), Edge Functions, and real-time cloud replication." },
          ],
        },
        {
          id: "devops",
          label: "DevOps & Observability",
          summary: "Automated CI/CD pipelines shipping immutable containers to monitored Kubernetes clusters.",
          nodes: [
            { title: "GitHub Actions", tag: "CI/CD", latency: "Auto", desc: "Automated lint, unit/E2E Playwright tests, and multi-stage builds on push." },
            { title: "Docker Registry", tag: "CONTAINER", latency: "Layer Cache", desc: "Lightweight production images built deterministically across environments." },
            { title: "Kubernetes + Nginx", tag: "CLUSTER", latency: "Zero-Downtime", desc: "Rolling pod deployments, auto-scaling, and ingress traffic routing." },
            { title: "Prometheus + Grafana", tag: "METRICS", latency: "Real-Time", desc: "Custom dashboards tracking API latency, error rates, and CPU/RAM." },
          ],
        },
      ],
    },
    commandPalette: {
      button: "⌘K",
      placeholder: "Type a command, project, or section...",
      empty: "No matching commands found.",
      copied: "Copied to clipboard!",
      groups: {
        navigation: "Jump to Section",
        projects: "Open Project Case Study",
        actions: "Quick Actions",
      },
      actions: {
        toggleLang: "Switch to Arabic (عربي)",
        copyEmail: "Copy Email (kerooegypt2030@gmail.com)",
        copyPhone: "Copy Phone (+20 127 296 4356)",
        downloadFullstackCv: "Download Fullstack CV (PDF)",
        downloadFlutterCv: "Download Flutter CV (PDF)",
      },
    },
    devops: {
      kicker: "INFRASTRUCTURE",
      title: "Live",
      subtitle: "Pipeline",
      description: "Automated CI/CD pipelines, container orchestration, and cloud deployments.",
      terminalTitle: "deploy.sh — production",
      rerun: "Re-run Pipeline",
      architecture: "Pipeline Stages",
      tryHint: "Try interactive commands:",
    },
    cta: {
      kicker: "LET'S COLLABORATE",
      title: "Got a project worth",
      highlight: "shipping fast?",
      subtitle: "From fullstack web apps to Flutter mobile and DevOps pipelines — let's build it together.",
      scopeLabel: "What are we building?",
      scopes: ["Fullstack Web App", "Flutter Mobile App", "Desktop ERP / POS", "DevOps & Cloud"],
      whatsapp: "Chat on WhatsApp",
      email: "Send an Email",
      copyEmail: "Copy Email",
      copied: "Email Copied!",
    },
    footer: {
      desc: "Fullstack Developer, Flutter Mobile Developer, and DevOps Engineer. Building the future of scalable digital experiences.",
      quickLinks: "Quick Links",
      contact: "Contact",
      designedIn: "Engineered in 2026",
      rights: "All rights reserved.",
      links: ["About", "Projects", "Experience", "Contact"]
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "عني",
      projects: "أعمالي",
      skills: "المهارات",
      experience: "الخبرة",
      devops: "ديف أوبس",
      contact: "تواصل",
    },
    hero: {
      availableForWork: "متاح للعمل",
      hi: "أهلاً، أنا",
      name: "كيرياكوس القس فيلوباتير",
      headlineLead: "ببني",
      headlineHighlight: "أنظمة وتطبيقات",
      headlineTail: "من الفكرة لحد الـ Cloud.",
      roles: "مطور ويب شامل · مطور فلاتر · مهندس ديف أوبس",
      quote: "بناء تطبيقات ويب قابلة للتوسع، تطبيقات موبايل سلسة، وبنية تحتية سحابية مؤتمتة.",
      viewProjects: "استعرض أعمالي",
      downloadFullstackCV: "CV فُل ستاك",
      downloadFlutterCV: "CV فلاتر",
      statusTag: "PROD · HEALTHY · 99.9%",
      featuredLabel: "أحدث مشروع",
    },
    about: {
      kicker: "القدرات",
      title: "هندسة",
      subtitle: "المستقبل",
      p1: "أنا مهندس شغوف بحل المشاكل المعقدة باستخدام كود برمجي نظيف وبنية تحتية قوية. تشمل خبرتي تطوير الويب الشامل، تطبيقات الموبايل باستخدام فلاتر، وهندسة الحوسبة السحابية والديف أوبس.",
      p2: "سواء كان الهدف تصميم واجهات مستخدم حديثة ومثالية، أو تصميم مسارات تلقائية (CI/CD)، أو تحسين الأنظمة القابلة للتوسع، فإنني أقدم نهجاً عملياً يركز على جودة المنتج النهائي.",
      stats: [
        { value: 13, suffix: "+", label: "مشروع ونظام منجز" },
        { value: 3, suffix: "", label: "تخصصات رئيسية" },
        { value: 1248, suffix: "+", label: "تعديل برمجي (Commits)" },
        { value: 99, suffix: ".9%", label: "اعتمادية واستقرار" },
      ],
      cards: [
        { title: "مطور ويب شامل", desc: "بناء تطبيقات ويب حديثة، متجاوبة، وقابلة للتوسع باستخدام Next.js و Node.js." },
        { title: "تطبيقات فلاتر", desc: "إنشاء تطبيقات موبايل عبر الأنظمة المختلفة مع حركات (Animations) سلسة." },
        { title: "تطبيقات الديسكتوب والكاشير", desc: "إنشاء تطبيقات سطح مكتب متكاملة وأنظمة نقاط البيع (POS Systems) تعمل دون إنترنت." },
        { title: "الحوسبة السحابية والديف أوبس", desc: "أتمتة المسارات، إدارة الحاويات (Containers)، وإدارة خوادم لينكس." },
        { title: "تحسين الأداء", desc: "تحسين تجربة المستخدم، استعلامات قواعد البيانات، وبنية الأنظمة." }
      ]
    },
    experience: {
      kicker: "المسيرة",
      title: "الخبرة",
      subtitle: "والشهادات",
      deckHint: "اضغط على أي شهادة لعرضها في المقدمة",
      items: [
        { role: "مطور ويب شامل (Fullstack)", company: "عمل حر / مشاريع", period: "الويب والأنظمة", desc: "تصميم وتطوير تطبيقات ويب قابلة للتوسع باستخدام Next.js، React، Node.js، وقواعد البيانات. مع التركيز على تقديم تجربة مستخدم استثنائية وعالية الأداء." },
        { role: "مطور تطبيقات فلاتر (Flutter)", company: "عمل حر / مشاريع", period: "iOS & Android", desc: "بناء تطبيقات موبايل معقدة مع تكامل لقواعد البيانات في الوقت الفعلي، وتصميم واجهات مخصصة لأنظمة iOS و Android." },
        { role: "متدرب هندسة ديف أوبس (DevOps)", company: "تعلم مستمر / مشاريع", period: "السحابة و CI/CD", desc: "تصميم مسارات CI/CD تلقائية، إدارة التطبيقات باستخدام Docker، وإدارة المجموعات (Clusters) عبر Kubernetes. وصيانة البنية التحتية على AWS ولينكس." }
      ]
    },
    education: {
      title: "التعليم",
      subtitle: "والشهادات",
      items: [
        { title: "كلية الحاسبات وتكنولوجيا المعلومات", subtitle: "الأكاديمية العربية للعلوم والتكنولوجيا والنقل البحري (AASTMT)", date: "بتقدير: جيد جداً" },
        { title: "دورة برمجة فلاتر", subtitle: "معهد تكنولوجيا المعلومات (ITI) - وزارة الاتصالات", date: "مكتملة" },
        { title: "شهادة مهندس ديف أوبس", subtitle: "مبادرة رواد مصر الرقمية (DEPI) - وزارة الاتصالات", date: "معتمدة" },
        { title: "شهادة واجتياز مقابلة Micro1", subtitle: "تقييم المطورين العالمي Micro1", date: "معتمدة" }
      ]
    },
    skills: {
      kicker: "الأدوات",
      title: "ترسانة",
      subtitle: "التقنيات",
      desc: "مجموعة أدوات شاملة لبناء تطبيقات الويب القابلة للتوسع، حلول الموبايل، والبنية التحتية القوية.",
      allTab: "الكل",
      categories: [
        { title: "تطوير الواجهات", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js", "HTML5", "CSS3"] },
        { title: "الخوادم وقواعد البيانات", skills: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Firebase", "Prisma ORM", "REST APIs", "GraphQL"] },
        { title: "تطوير الموبايل", skills: ["Flutter", "Dart", "Provider / Riverpod", "Firebase Auth", "SQLite"] },
        { title: "السحابة والديف أوبس", skills: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "AWS", "Linux", "Nginx", "Prometheus", "Grafana"] },
        { title: "الأدوات والمنصات", skills: ["Git & GitHub", "Vercel", "Railway", "Postman", "Figma", "Stripe"] },
        { title: "لغات البرمجة", skills: ["JavaScript", "TypeScript", "Python", "Dart", "C++"] }
      ]
    },
    projects: {
      kicker: "أعمال مختارة",
      title: "أبرز",
      subtitle: "المشاريع",
      code: "الكود",
      live: "معاينة",
      details: "تفاصيل المشروع",
      autoPlay: "تشغيل تلقائي",
      pausePlay: "إيقاف مؤقت",
      showAll: "عرض كل المشاريع",
      hideAll: "إخفاء الشبكة",
      filters: {
        all: "الكل",
        fullstack: "Fullstack",
        mobile: "Flutter / Desktop",
        devops: "DevOps",
      },
      items: [
        { id: "al-mustashar", category: "mobile", title: "نظام المستشار لتجارة الأخشاب", desc: "تطبيق سطح مكتب متكامل (ERP) يعمل دون إنترنت لإدارة تجارة الأخشاب والمخزون والفواتير والخزينة والتقارير المالية.", role: "مطور ديسكتوب / ويب شامل" },
        { id: "re3aya", category: "mobile", title: "منظومة رِعَايَة (Re3aya)", desc: "تطبيق Flutter ولوحة تحكم ويب لإدارة سجلات الأسر الكنسية والمراحل التعليمية مع Supabase و Firebase.", role: "مهندس فلاتر وويب شامل" },
        { id: "educational-platform", category: "fullstack", title: "Educational Platform", desc: "نظام إدارة تعليم شامل مع واجهة خلفية قوية وبنية قابلة للتوسع.", role: "مطور ويب شامل" },
        { id: "dokran", category: "fullstack", title: "DOKRAN Store", desc: "نظام تسوق إلكتروني متكامل مع لوحة تحكم، مفضلة، سلة مشتريات وتكامل سلس للواجهات البرمجية.", role: "مطور ويب شامل" },
        { id: "healing-touch", category: "mobile", title: "Healing Touch", desc: "تطبيق رعاية صحية شامل يربط المرضى بالخدمات الطبية المتخصصة.", role: "مطور تطبيقات فلاتر" },
        { id: "elda7e7", category: "mobile", title: "Elda7e7 POS", desc: "نظام كاشير (POS) متكامل لتطبيقات سطح المكتب (Desktop) مع إدارة متقدمة للمخزون وتتبع المبيعات.", role: "مطور ديسكتوب / ويب شامل" },
        { id: "coffee-shop", category: "fullstack", title: "Coffee Shop Web", desc: "تطبيق ويب حديث لمقهى متميز مع قائمة تفاعلية والطلب عبر الإنترنت.", role: "مطور ويب شامل" },
        { id: "chicko-web", category: "fullstack", title: "Chicko Web", desc: "موقع إلكتروني حيوي وديناميكي لسلسلة مطاعم وجبات سريعة بتجربة طلب سلسة.", role: "مطور واجهات أمامية" },
        { category: "mobile", title: "Sugar Mate", desc: "تطبيق لتقديم توصيات صحية مخصصة لمرضى السكري باستخدام تعلم الآلة (ML).", role: "مطور تطبيقات فلاتر" },
        { category: "devops", title: "URL Shortener & Monitoring", desc: "خدمة تقصير روابط داخل حاويات مع لوحات تحكم Grafana مخصصة وتتبع الأداء عبر Prometheus.", role: "مهندس ديف أوبس" },
        { category: "mobile", title: "Budget App", desc: "تطبيق موبايل لإدارة الشؤون المالية وتتبع المصروفات.", role: "مطور تطبيقات فلاتر" },
        { category: "devops", title: "DevOps CI/CD Pipeline", desc: "مسار نشر أوتوماتيكي لضمان التوصيل والاختبار السلس للتطبيقات.", role: "مهندس ديف أوبس" },
        { category: "devops", title: "Kubernetes Deployment", desc: "إدارة الحاويات مع ميزات التوسع والمراقبة وإعداد Nginx كوكيل عكسي.", role: "مهندس ديف أوبس" }
      ]
    },
    github: {
      title: "نشاط",
      subtitle: "جيت هاب",
      commits: "تعديل (Commits)",
      prs: "طلبات السحب (PRs)",
      stars: "النجوم الحاصل عليها",
      contributions: "مساهمة في آخر سنة"
    },
    architecture: {
      kicker: "المعمارية",
      title: "كيف تعمل",
      subtitle: "الأنظمة",
      desc: "استكشف تدفق البيانات وإدارة الحالة والحاويات في الأنظمة الإنتاجية اللي ببنيها. اضغط على أي عقدة للتفاصيل.",
      tabs: [
        {
          id: "fullstack",
          label: "تطبيقات الويب (Fullstack)",
          summary: "واجهة أمامية سريعة بتقنية SSR مع خوادم آمنة، قواعد بيانات علائقية، وتحديثات لحظية.",
          nodes: [
            { title: "Next.js App Router", tag: "FRONTEND", latency: "18ms", desc: "واجهات SSR/SSG سريعة باستخدام React Server Components و Tailwind v4 و Framer Motion." },
            { title: "Node.js / Express API", tag: "GATEWAY", latency: "24ms", desc: "نقاط اتصال REST و WebSockets محمية بـ JWT HttpOnly وفحص بيانات Zod." },
            { title: "PostgreSQL + Prisma", tag: "DATABASE", latency: "9ms", desc: "هيكلة بيانات علائقية دقيقة مع معاملات ذرية (Transactions) وفهرسة سريعة." },
            { title: "Docker + Nginx", tag: "RUNTIME", latency: "3ms", desc: "تشغيل داخل حاويات مع Reverse Proxy وشهادات أمان ومراقبة مستمرة." },
          ],
        },
        {
          id: "flutter",
          label: "فلاتر وأنظمة ERP",
          summary: "واجهات سلسة بسرعة 60fps تعمل بدون إنترنت مع مزامنة سحابية آمنة.",
          nodes: [
            { title: "Flutter / Electron UI", tag: "CLIENT", latency: "16ms", desc: "واجهات عربية RTL وإنجليزية أصلية عبر الموبايل والكمبيوتر بسلاسة تامة." },
            { title: "BLoC / Zustand State", tag: "STATE", latency: "1ms", desc: "إدارة حالة دقيقة ومنظمة تمنع أي بطء أو تضارب في البيانات." },
            { title: "SQLite Local Engine", tag: "OFFLINE", latency: "2ms", desc: "قراءة وكتابة فورية دون إنترنت مع نسخ احتياطي آلي وحفظ ذري للمعاملات." },
            { title: "Supabase / Firebase", tag: "CLOUD SYNC", latency: "42ms", desc: "صلاحيات RLS، دوال Edge Functions، ومزامنة سحابية فورية." },
          ],
        },
        {
          id: "devops",
          label: "الديف أوبس والمراقبة",
          summary: "مسارات نشر آلية تنقل الكود من GitHub إلى حاويات Docker و Kubernetes مراقبة بالكامل.",
          nodes: [
            { title: "GitHub Actions", tag: "CI/CD", latency: "تلقائي", desc: "فحص الكود والاختبارات وبناء النسخ تلقائياً فور كل رفع (Push)." },
            { title: "Docker Registry", tag: "CONTAINER", latency: "Layer Cache", desc: "حزم خفيفة وثابتة تضمن نفس بيئة التشغيل بين التطوير والإنتاج." },
            { title: "Kubernetes + Nginx", tag: "CLUSTER", latency: "Zero-Downtime", desc: "تحديث متدرج للحاويات، توسع تلقائي، وتوجيه ذكي لحركة المرور." },
            { title: "Prometheus + Grafana", tag: "METRICS", latency: "لحظي", desc: "لوحات مراقبة لقياس زمن الاستجابة واستهلاك الموارد وتنبيهات فورية." },
          ],
        },
      ],
    },
    commandPalette: {
      button: "⌘K",
      placeholder: "ابحث عن قسم، مشروع، أو أمر سريع...",
      empty: "مفيش نتائج مطابقة.",
      copied: "تم النسخ بنجاح!",
      groups: {
        navigation: "الانتقال السريع",
        projects: "فتح تفاصيل مشروع",
        actions: "أوامر سريعة",
      },
      actions: {
        toggleLang: "التحويل للإنجليزية (EN)",
        copyEmail: "نسخ الإيميل (kerooegypt2030@gmail.com)",
        copyPhone: "نسخ رقم الموبايل (+20 127 296 4356)",
        downloadFullstackCv: "تحميل السيرة الذاتية Fullstack (PDF)",
        downloadFlutterCv: "تحميل السيرة الذاتية Flutter (PDF)",
      },
    },
    devops: {
      kicker: "البنية التحتية",
      title: "مسار",
      subtitle: "مباشر (Pipeline)",
      description: "مسارات CI/CD تلقائية، إدارة الحاويات، ونشر التطبيقات السحابية.",
      terminalTitle: "deploy.sh — الإنتاج",
      rerun: "إعادة تشغيل المسار",
      architecture: "مراحل النشر",
      tryHint: "جرّب أوامر تفاعلية:",
    },
    cta: {
      kicker: "تواصل معي",
      title: "جاهز نبدأ",
      highlight: "مشروعك الجاي؟",
      subtitle: "من تطبيقات الويب والموبايل لحد البنية التحتية على السحابة — خلينا نبني حاجة تشتغل بسرعة وكفاءة.",
      scopeLabel: "إيه نوع المشروع اللي محتاج تبنيه؟",
      scopes: ["تطبيق ويب (Fullstack)", "تطبيق موبايل (Flutter)", "نظام كاشير / ERP", "بنية سحابية و DevOps"],
      whatsapp: "تواصل واتساب",
      email: "ابعت إيميل",
      copyEmail: "نسخ الإيميل",
      copied: "تم نسخ الإيميل!",
    },
    footer: {
      desc: "مطور ويب شامل، مطور تطبيقات فلاتر، ومهندس ديف أوبس. أبني مستقبل التجارب الرقمية القابلة للتوسع.",
      quickLinks: "روابط سريعة",
      contact: "تواصل معي",
      designedIn: "صمم في 2026",
      rights: "جميع الحقوق محفوظة.",
      links: ["عني", "مشاريعي", "الخبرة", "تواصل"]
    }
  }
};
