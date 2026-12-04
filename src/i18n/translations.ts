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
      downloadCV: "Download CV",
      statusTag: "PROD · HEALTHY · 99.9%",
      featuredLabel: "LATEST DEPLOY",
    },
    about: {
      kicker: "CAPABILITIES",
      title: "Engineering",
      subtitle: "the Future",
      p1: "I am a passionate engineer obsessed with solving complex problems through elegant code and robust infrastructure. My expertise spans fullstack web development, Flutter mobile applications, and Cloud & DevOps engineering.",
      p2: "Whether it's crafting a pixel-perfect modern UI/UX experience, designing automated CI/CD pipelines, or optimizing scalable systems, I bring a product-minded approach to technical execution.",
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
    devops: {
      kicker: "INFRASTRUCTURE",
      title: "Live",
      subtitle: "Pipeline",
      description: "Automated CI/CD pipelines, container orchestration, and cloud deployments.",
      terminalTitle: "deploy.sh — production",
      rerun: "Re-run Pipeline",
      architecture: "Pipeline Stages"
    },
    cta: {
      kicker: "LET'S COLLABORATE",
      title: "Got a project worth",
      highlight: "shipping fast?",
      subtitle: "From fullstack web apps to Flutter mobile and DevOps pipelines — let's build it together.",
      whatsapp: "Chat on WhatsApp",
      email: "Send an Email",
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
      downloadCV: "تحميل السيرة الذاتية",
      statusTag: "PROD · HEALTHY · 99.9%",
      featuredLabel: "أحدث مشروع",
    },
    about: {
      kicker: "القدرات",
      title: "هندسة",
      subtitle: "المستقبل",
      p1: "أنا مهندس شغوف بحل المشاكل المعقدة باستخدام كود برمجي نظيف وبنية تحتية قوية. تشمل خبرتي تطوير الويب الشامل، تطبيقات الموبايل باستخدام فلاتر، وهندسة الحوسبة السحابية والديف أوبس.",
      p2: "سواء كان الهدف تصميم واجهات مستخدم حديثة ومثالية، أو تصميم مسارات تلقائية (CI/CD)، أو تحسين الأنظمة القابلة للتوسع، فإنني أقدم نهجاً عملياً يركز على جودة المنتج النهائي.",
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
    devops: {
      kicker: "البنية التحتية",
      title: "مسار",
      subtitle: "مباشر (Pipeline)",
      description: "مسارات CI/CD تلقائية، إدارة الحاويات، ونشر التطبيقات السحابية.",
      terminalTitle: "deploy.sh — الإنتاج",
      rerun: "إعادة تشغيل المسار",
      architecture: "مراحل النشر"
    },
    cta: {
      kicker: "تواصل معي",
      title: "جاهز نبدأ",
      highlight: "مشروعك الجاي؟",
      subtitle: "من تطبيقات الويب والموبايل لحد البنية التحتية على السحابة — خلينا نبني حاجة تشتغل بسرعة وكفاءة.",
      whatsapp: "تواصل واتساب",
      email: "ابعت إيميل",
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
