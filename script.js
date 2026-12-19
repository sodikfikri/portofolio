(() => {
  "use strict";

  const TRANSLATIONS = {
    en: {
      "nav.skip": "Skip to main content",
      "nav.role": "Product Lead & Engineer",
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.education": "Education",
      "nav.contact": "Contact",
      "nav.print": "Print PDF",

      "hero.status": "Product Team Lead @ InterActive Technologies Corp",
      "hero.title":
        'Bridging <span class="text-gradient">Product Strategy</span> &amp; Full-Stack Web Engineering.',
      "hero.subtitle":
        "I’m <strong>Moh. Sodik Fikri</strong> — a Software Engineer turned Product Leader with 7+ years of experience building scalable web applications, leading cross-functional Scrum teams, and turning complex business requirements into reliable products.",
      "hero.ctaPrimary": "Let's Collaborate",
      "hero.ctaSecondary": "Explore Career Journey",
      "hero.replay": "Replay Build",
      "hero.location": "Surabaya & Probolinggo, East Java, Indonesia",

      "swarm.building": "3 agents building page...",
      "swarm.skip": "Skip · Esc",
      "swarm.agent1": "Sodik · Product Lead",
      "swarm.agent2": "Frontend · Next.js/TS",
      "swarm.agent3": "Backend · Node/Laravel",

      "snapshot.role": "Product Team Lead & Software Engineer",
      "snapshot.yrs": "Yrs",
      "snapshot.expLabel": "Engineering & Product (2019–Present)",
      "snapshot.leadLabel": "Appointed Product Team Lead",
      "snapshot.gpaLabel": "B.Sc. Informatics GPA (Nurul Fikri)",
      "snapshot.stackLabel": "Next.js, TS, React/Remix & Node.js",
      "snapshot.coreLabel": "Core Intersection",

      "about.kicker": "01 / PROFILE",
      "about.title": "Engineering Depth Meets Product Ownership",
      "about.lead":
        "From writing my first production PHP & JavaScript systems in 2019 to leading product teams today, my focus has stayed consistent: deliver clean, user-centered software that drives measurable business value.",
      "about.summaryTitle": "Executive Summary",
      "about.summaryP1":
        "I am a web development professional and Product Team Lead with a proven track record of building, optimizing, and leading web applications tailored to real client and business specifications.",
      "about.summaryP2":
        "Because I grew up in full-stack software engineering—spanning Next.js, React.js (Remix), TypeScript, Node.js, Express, Socket.io, Laravel, Yii, and CodeIgniter—I bridge the gap between product vision, Scrum execution, UI/UX standards, and backend system reality.",
      "about.h1":
        "End-to-end delivery from UI mockups to backend APIs and responsive UX optimization",
      "about.h2":
        "Cross-functional team collaboration using Scrum and iterative product development",
      "about.h3":
        "Adaptable across enterprise finance, POS, real-time messaging, and back-office platforms",
      "about.pillar1Title": "Product & Team Leadership",
      "about.pillar1Desc":
        "Guiding product roadmaps, sprint cadence with Scrum, stakeholder alignment, and translating business goals into clear, shippable engineering milestones.",
      "about.pillar2Title": "Full-Stack Web Architecture",
      "about.pillar2Desc":
        "Hands-on engineering across modern Next.js/TypeScript/React frontends, Node.js/Express & real-time Socket.io APIs, and robust PHP frameworks (Laravel, Yii, CodeIgniter) backed by MySQL.",

      "exp.kicker": "02 / CAREER TIMELINE",
      "exp.title": "Professional Experience",
      "exp.filterAll": "All Roles",
      "exp.filterLead": "Product & Leadership",
      "exp.filterEng": "Engineering",
      "exp.currentBadge": "Current Company",

      "exp.c1.loc": "Surabaya / Indonesia · 2 yrs 7 mos",
      "exp.c1.r1Title": "Product Team Lead",
      "exp.c1.r1Date": "Apr 2025 – Present · 1 yr 9 mos",
      "exp.c1.r1Desc":
        "Leading product development direction, team coordination, and Scrum execution—aligning engineering deliverables with business objectives and brand standards.",
      "exp.c1.r2Title": "Software Engineer & Web Project Leader",
      "exp.c1.r2Date": "Jun 2024 – Present · 2 yrs 7 mos",
      "exp.c1.b1":
        "Planned end-to-end website development, converting design mockups into production web experiences using Next.js, TypeScript, HTML, CSS, JavaScript, jQuery, AJAX, and JSON.",
      "exp.c1.b2":
        "Provided front-end architecture and engineering support to craft visually consistent interfaces aligned with brand guidelines.",
      "exp.c1.b3":
        "Enhanced user experience by implementing responsive layouts and optimizing front-end website performance.",

      "exp.c2.role": "Web Developer",
      "exp.c2.loc": "South Jakarta, Indonesia · 8 mos",
      "exp.c2.b1": "Built a Point of Sale (POS) frontend application using React.js (Remix).",
      "exp.c2.b2": "Engineered a real-time chat API and messaging service powered by Socket.io.",
      "exp.c2.b3": "Developed backend REST API systems with Node.js and Express.js.",
      "exp.c2.b4":
        "Maintained and enhanced corporate back-office web dashboards built with the Yii Framework.",

      "exp.c3.role": "Web Developer (Remote & Onsite)",
      "exp.c3.loc": "East Jakarta, Indonesia · 1 yr",
      "exp.c3.b1":
        "Built and maintained interactive dashboard web applications using Laravel and JavaScript (Remote Web Developer, Jul–Dec 2022; Onsite Web Developer, Jan–Jun 2023).",
      "exp.c3.b2":
        "Designed and developed backend APIs using Node.js to power dashboard workflows and integrations.",

      "exp.c4.role": "Software Developer",
      "exp.c4.loc": "DKI Jakarta, Indonesia · 3 yrs 4 mos",
      "exp.c4.b1":
        "Built company finance web applications supporting operational and financial workflows.",
      "exp.c4.b2":
        "Developed frontend modules using Laravel and JavaScript with asynchronous API integration via AJAX.",
      "exp.c4.b3": "Built backend API services using Node.js and Express.js.",

      "proj.kicker": "03 / SELECTED WORK",
      "proj.title": "Systems & Products Delivered",
      "proj.lead":
        "Key platforms and applications built across product leadership, real-time messaging, retail POS, enterprise finance, and hospitality.",
      "proj.p1.type": "Product Leadership & Web Platform",
      "proj.p1.title": "Enterprise Web Delivery & Product Team Leadership",
      "proj.p1.desc":
        "Directing product development and cross-functional delivery as Product Team Lead while architecting responsive, brand-aligned web experiences from design mockups to optimized production interfaces.",
      "proj.p2.type": "Retail & Real-Time Systems",
      "proj.p2.title": "POS Frontend & Real-Time Chat Platform",
      "proj.p2.desc":
        "Built a modern Point of Sale (POS) web application with React.js (Remix), paired with a real-time chat engine using Socket.io, Node.js/Express APIs, and Yii back-office dashboard maintenance.",
      "proj.p3.type": "Enterprise Finance",
      "proj.p3.title": "Company Finance Web Application",
      "proj.p3.desc":
        "Engineered internal financial management applications combining Laravel & JavaScript frontends, dynamic AJAX API integrations, and Node.js (Express) backend services.",
      "proj.p4.type": "Operations Dashboard",
      "proj.p4.title": "Web Dashboard & API Suite",
      "proj.p4.desc":
        "Developed and maintained business web dashboards in Laravel and JavaScript supported by custom Node.js REST APIs across both remote and onsite delivery teams.",
      "proj.p5.type": "Hospitality / Capstone",
      "proj.p5.title": "Hotel Booking Application",
      "proj.p5.desc":
        "Designed and delivered a complete end-to-end hotel reservation web application using CodeIgniter 3 and MySQL as the formal bootcamp graduation milestone.",

      "skills.kicker": "04 / CAPABILITIES",
      "skills.title": "Product & Engineering Stack",
      "skills.lead":
        "A balanced toolkit combining agile product leadership with practical full-stack web technologies.",
      "skills.g1.badge": "Leadership",
      "skills.g1.title": "Product & Delivery",
      "skills.g1.s1": "Product Development & Roadmapping",
      "skills.g1.s2": "Scrum & Agile Team Leadership",
      "skills.g1.s3": "Project Planning & Client Alignment",
      "skills.g1.s4": "UX Responsiveness & Performance",
      "skills.g2.badge": "Frontend",
      "skills.g2.title": "Interface Engineering",
      "skills.g3.badge": "Backend",
      "skills.g3.title": "APIs & Server Systems",
      "skills.g4.badge": "Foundation",
      "skills.g4.title": "Data & Workflow",

      "edu.kicker": "05 / EDUCATION",
      "edu.title": "Academic & Technical Foundation",
      "edu.e1.gpa": "GPA 3.70",
      "edu.e1.degree": "Bachelor of Science in Informatics Engineering (Teknik Informatika)",
      "edu.e1.desc":
        "Completed undergraduate studies in Informatics Engineering while actively working in industry as a software developer—combining computer science fundamentals with production delivery.",
      "edu.e2.badge": "Bootcamp",
      "edu.e2.degree": "Intensive IT & Software Engineering Bootcamp",
      "edu.e2.desc":
        "Completed an intensive one-year software engineering program, delivering a full CodeIgniter 3 hotel booking web application as the final graduation project.",
      "edu.e3.year": "Vocational",
      "edu.e3.badge": "RPL",
      "edu.e3.degree": "High School Diploma in Software Engineering",
      "edu.e3.desc":
        "Built my earliest foundation in programming logic, databases, and structured software development.",

      "contact.kicker": "06 / GET IN TOUCH",
      "contact.title": "Let’s Build Something Impactful",
      "contact.lead":
        "Open to conversations around Product Leadership, Engineering Management, Technical Advisory, and Full-Stack Web Architecture.",
      "contact.emailLabel": "Primary Email",
      "contact.phoneLabel": "Phone / WhatsApp",
      "contact.copy": "Copy",
      "contact.open": "Open",
      "contact.formTitle": "Send a Quick Note",
      "contact.formHint": "Composes an email draft in your default mail client.",
      "contact.nameLabel": "Your Name",
      "contact.subjectLabel": "Topic",
      "contact.messageLabel": "Message",
      "contact.submit": "Compose Email",

      "footer.note": "Product Team Lead & Software Engineer",
      "footer.top": "Back to top ↑",

      "_toast.copied": "Copied to clipboard:",
      "_toast.mailOpened": "Opening your email client...",
      "_placeholder.name": "e.g. Budi Santoso",
      "_placeholder.subject": "e.g. Product Leadership Inquiry",
      "_placeholder.message": "Tell me about your product or team..."
    },

    id: {
      "nav.skip": "Langsung ke konten utama",
      "nav.role": "Product Lead & Engineer",
      "nav.about": "Profil",
      "nav.experience": "Pengalaman",
      "nav.projects": "Proyek",
      "nav.skills": "Keahlian",
      "nav.education": "Pendidikan",
      "nav.contact": "Kontak",
      "nav.print": "Cetak PDF",

      "hero.status": "Product Team Lead @ InterActive Technologies Corp",
      "hero.title":
        'Menjembatani <span class="text-gradient">Strategi Produk</span> &amp; Rekayasa Web Full-Stack.',
      "hero.subtitle":
        "Saya <strong>Moh. Sodik Fikri</strong> — seorang Programmer dan Software Engineer yang kini memimpin tim sebagai Product Leader dengan pengalaman 7+ tahun membangun aplikasi web yang andal, memimpin tim lintas fungsi dengan Scrum, dan mengubah kebutuhan bisnis menjadi produk nyata.",
      "hero.ctaPrimary": "Mari Berkolaborasi",
      "hero.ctaSecondary": "Lihat Perjalanan Karier",
      "hero.replay": "Putar Ulang Build",
      "hero.location": "Surabaya & Probolinggo, Jawa Timur, Indonesia",

      "swarm.building": "3 agen membangun halaman...",
      "swarm.skip": "Lewati · Esc",
      "swarm.agent1": "Sodik · Product Lead",
      "swarm.agent2": "Frontend · Next.js/TS",
      "swarm.agent3": "Backend · Node/Laravel",

      "snapshot.role": "Product Team Lead & Software Engineer",
      "snapshot.yrs": "Thn",
      "snapshot.expLabel": "Engineering & Produk (2019–Sekarang)",
      "snapshot.leadLabel": "Menjabat Product Team Lead",
      "snapshot.gpaLabel": "IPK S1 Teknik Informatika (Nurul Fikri)",
      "snapshot.stackLabel": "Next.js, TS, React/Remix & Node.js",
      "snapshot.coreLabel": "Fokus Utama",

      "about.kicker": "01 / PROFIL",
      "about.title": "Ketajaman Teknis Bertemu Kepemilikan Produk",
      "about.lead":
        "Sejak membangun sistem PHP & JavaScript pertama saya di tahun 2019 hingga memimpin tim produk saat ini, fokus saya selalu sama: menghadirkan perangkat lunak yang rapi, berpusat pada pengguna, dan berdampak bagi bisnis.",
      "about.summaryTitle": "Ringkasan Profesional",
      "about.summaryP1":
        "Saya adalah profesional pengembangan web dan Product Team Lead dengan rekam jejak membangun, mengoptimalkan, dan memimpin pengembangan aplikasi web sesuai kebutuhan klien dan tujuan bisnis.",
      "about.summaryP2":
        "Berangkat dari latar belakang full-stack software engineering—mulai dari Next.js, React.js (Remix), TypeScript, Node.js, Express, Socket.io, Laravel, Yii, hingga CodeIgniter—saya mampu menyelaraskan visi produk, eksekusi Scrum, standar UI/UX, serta kesiapan sistem backend.",
      "about.h1":
        "Eksekusi menyeluruh dari mockup antarmuka hingga API backend dan optimasi UX responsif",
      "about.h2":
        "Kolaborasi tim lintas fungsi berbasis Scrum dan pengembangan produk iteratif",
      "about.h3":
        "Berpengalaman di sistem keuangan perusahaan, POS retail, chat real-time, dan dashboard back-office",
      "about.pillar1Title": "Kepemimpinan Produk & Tim",
      "about.pillar1Desc":
        "Mengarahkan pengembangan produk, ritme sprint Scrum, penyelarasan stakeholder, dan menerjemahkan target bisnis menjadi milestone engineering yang terukur.",
      "about.pillar2Title": "Arsitektur Web Full-Stack",
      "about.pillar2Desc":
        "Pengalaman langsung membangun frontend Next.js/TypeScript/React, API Node.js/Express & real-time Socket.io, serta framework PHP (Laravel, Yii, CodeIgniter) dengan database MySQL.",

      "exp.kicker": "02 / REKAM JEJAK KARIER",
      "exp.title": "Pengalaman Profesional",
      "exp.filterAll": "Semua Peran",
      "exp.filterLead": "Produk & Kepemimpinan",
      "exp.filterEng": "Engineering",
      "exp.currentBadge": "Perusahaan Saat Ini",

      "exp.c1.loc": "Surabaya / Indonesia · 2 tahun 7 bulan",
      "exp.c1.r1Title": "Product Team Lead",
      "exp.c1.r1Date": "Apr 2025 – Sekarang · 1 tahun 9 bulan",
      "exp.c1.r1Desc":
        "Memimpin arah pengembangan produk, koordinasi tim, dan eksekusi Scrum—menyelaraskan hasil kerja engineering dengan target bisnis dan standar merek.",
      "exp.c1.r2Title": "Software Engineer & Web Project Leader",
      "exp.c1.r2Date": "Jun 2024 – Sekarang · 2 tahun 7 bulan",
      "exp.c1.b1":
        "Merencanakan pengembangan website secara menyeluruh dan mengonversi mockup desain menjadi aplikasi web produksi dengan Next.js, TypeScript, HTML, CSS, JavaScript, jQuery, AJAX, dan JSON.",
      "exp.c1.b2":
        "Memberikan dukungan arsitektur dan implementasi front-end untuk menghasilkan antarmuka yang konsisten dengan standar visual perusahaan.",
      "exp.c1.b3":
        "Meningkatkan pengalaman pengguna melalui penerapan desain responsif dan optimasi performa website.",

      "exp.c2.role": "Web Developer",
      "exp.c2.loc": "Jakarta Selatan, Indonesia · 8 bulan",
      "exp.c2.b1": "Membangun aplikasi frontend Point of Sale (POS) menggunakan React.js (Remix).",
      "exp.c2.b2": "Merancang dan membangun API chat real-time menggunakan Socket.io.",
      "exp.c2.b3": "Mengembangkan sistem REST API backend dengan Node.js dan Express.js.",
      "exp.c2.b4":
        "Melakukan pemeliharaan dan pengembangan aplikasi dashboard back-office perusahaan berbasis Yii Framework.",

      "exp.c3.role": "Web Developer (Remote & Onsite)",
      "exp.c3.loc": "Jakarta Timur, Indonesia · 1 tahun",
      "exp.c3.b1":
        "Membangun dan memelihara aplikasi web dashboard interaktif menggunakan Laravel dan JavaScript (Remote Web Developer, Jul–Des 2022; Onsite Web Developer, Jan–Jun 2023).",
      "exp.c3.b2":
        "Merancang dan membangun API backend menggunakan Node.js untuk mendukung alur kerja dan integrasi dashboard.",

      "exp.c4.role": "Software Developer",
      "exp.c4.loc": "Area DKI Jakarta · 3 tahun 4 bulan",
      "exp.c4.b1":
        "Membangun aplikasi keuangan perusahaan untuk mendukung operasional dan pencatatan finansial.",
      "exp.c4.b2":
        "Mengembangkan modul frontend menggunakan Laravel dan JavaScript dengan integrasi API asinkron melalui AJAX.",
      "exp.c4.b3": "Membangun layanan API backend menggunakan Node.js dan Express.js.",

      "proj.kicker": "03 / KARYA TERPILIH",
      "proj.title": "Sistem & Produk yang Dibangun",
      "proj.lead":
        "Ringkasan platform dan aplikasi utama yang dibangun lintas kepemimpinan produk, komunikasi real-time, POS ritel, keuangan korporat, dan perhotelan.",
      "proj.p1.type": "Kepemimpinan Produk & Platform Web",
      "proj.p1.title": "Pengiriman Web Enterprise & Kepemimpinan Tim Produk",
      "proj.p1.desc":
        "Mengarahkan pengembangan produk dan eksekusi tim lintas fungsi sebagai Product Team Lead sekaligus membangun antarmuka web responsif dari mockup hingga produksi.",
      "proj.p2.type": "Ritel & Sistem Real-Time",
      "proj.p2.title": "Frontend POS & Platform Chat Real-Time",
      "proj.p2.desc":
        "Membangun aplikasi web Point of Sale (POS) dengan React.js (Remix), layanan chat real-time berbasis Socket.io, backend API Node.js/Express, serta pemeliharaan dashboard back-office Yii.",
      "proj.p3.type": "Keuangan Perusahaan",
      "proj.p3.title": "Aplikasi Web Keuangan Perusahaan",
      "proj.p3.desc":
        "Mengembangkan sistem manajemen keuangan internal dengan frontend Laravel & JavaScript, integrasi API AJAX, serta backend Node.js (Express).",
      "proj.p4.type": "Dashboard Operasional",
      "proj.p4.title": "Aplikasi Web Dashboard & API Suite",
      "proj.p4.desc":
        "Membangun dan memelihara dashboard operasional bisnis menggunakan Laravel dan JavaScript yang terhubung dengan REST API Node.js dalam tim remote maupun onsite.",
      "proj.p5.type": "Perhotelan / Tugas Akhir",
      "proj.p5.title": "Aplikasi Pemesanan Hotel",
      "proj.p5.desc":
        "Merancang dan menyelesaikan aplikasi reservasi hotel berbasis web menggunakan CodeIgniter 3 dan MySQL sebagai syarat kelulusan bootcamp IT.",

      "skills.kicker": "04 / KAPABILITAS",
      "skills.title": "Keahlian Produk & Teknologi",
      "skills.lead":
        "Kombinasi seimbang antara kepemimpinan produk agile dan keahlian rekayasa web full-stack.",
      "skills.g1.badge": "Kepemimpinan",
      "skills.g1.title": "Produk & Pengiriman",
      "skills.g1.s1": "Pengembangan Produk & Roadmap",
      "skills.g1.s2": "Scrum & Kepemimpinan Tim Agile",
      "skills.g1.s3": "Perencanaan Proyek & Penyelarasan Klien",
      "skills.g1.s4": "UX Responsif & Optimasi Performa",
      "skills.g2.badge": "Frontend",
      "skills.g2.title": "Rekayasa Antarmuka",
      "skills.g3.badge": "Backend",
      "skills.g3.title": "API & Sistem Server",
      "skills.g4.badge": "Fondasi",
      "skills.g4.title": "Data & Alur Kerja",

      "edu.kicker": "05 / PENDIDIKAN",
      "edu.title": "Latar Belakang Akademik & Teknis",
      "edu.e1.gpa": "IPK 3.70",
      "edu.e1.degree": "Sarjana (S1) Teknik Informatika",
      "edu.e1.desc":
        "Menyelesaikan studi Sarjana Teknik Informatika sembari aktif bekerja di industri sebagai software developer—memadukan fondasi ilmu komputer dengan praktik produksi nyata.",
      "edu.e2.badge": "Bootcamp",
      "edu.e2.degree": "Program Intensif IT & Rekayasa Perangkat Lunak",
      "edu.e2.desc":
        "Menyelesaikan program intensif satu tahun dengan proyek akhir membangun aplikasi pemesanan hotel menggunakan CodeIgniter 3.",
      "edu.e3.year": "Kejuruan",
      "edu.e3.badge": "RPL",
      "edu.e3.degree": "SMK — Rekayasa Perangkat Lunak",
      "edu.e3.desc":
        "Membangun fondasi awal dalam logika pemrograman, basis data, dan pengembangan perangkat lunak terstruktur.",

      "contact.kicker": "06 / HUBUNGI SAYA",
      "contact.title": "Mari Bangun Produk yang Berdampak",
      "contact.lead":
        "Terbuka untuk diskusi seputar Product Leadership, Engineering Management, konsultasi teknis, dan pengembangan arsitektur web full-stack.",
      "contact.emailLabel": "Email Utama",
      "contact.phoneLabel": "Telepon / WhatsApp",
      "contact.copy": "Salin",
      "contact.open": "Buka",
      "contact.formTitle": "Kirim Pesan Cepat",
      "contact.formHint": "Akan membuka draf email di aplikasi email bawaan Anda.",
      "contact.nameLabel": "Nama Anda",
      "contact.subjectLabel": "Topik",
      "contact.messageLabel": "Pesan",
      "contact.submit": "Buat Draf Email",

      "footer.note": "Product Team Lead & Software Engineer",
      "footer.top": "Kembali ke atas ↑",

      "_toast.copied": "Disalin ke clipboard:",
      "_toast.mailOpened": "Membuka aplikasi email Anda...",
      "_placeholder.name": "mis. Budi Santoso",
      "_placeholder.subject": "mis. Diskusi Product Leadership",
      "_placeholder.message": "Ceritakan tentang produk atau tim Anda..."
    }
  };

  const HTML_KEYS = new Set(["hero.title", "hero.subtitle"]);

  const state = {
    lang: localStorage.getItem("msf_lang") || "en",
    theme: localStorage.getItem("msf_theme") || "dark"
  };

  function getTranslation(key) {
    const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || "";
  }

  function applyLanguage(lang) {
    if (swarmState.active) finishSwarm();
    state.lang = TRANSLATIONS[lang] ? lang : "en";
    localStorage.setItem("msf_lang", state.lang);
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = getTranslation(key);
      if (!value) return;
      if (HTML_KEYS.has(key)) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });

    const nameInput = document.getElementById("sender-name");
    const subjectInput = document.getElementById("sender-subject");
    const msgInput = document.getElementById("sender-message");
    if (nameInput) nameInput.placeholder = getTranslation("_placeholder.name");
    if (subjectInput) subjectInput.placeholder = getTranslation("_placeholder.subject");
    if (msgInput) msgInput.placeholder = getTranslation("_placeholder.message");

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("msf_theme", state.theme);
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function initThemeAndLang() {
    applyTheme(state.theme);
    applyLanguage(state.lang);

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-lang");
        if (chosen && chosen !== state.lang) {
          applyLanguage(chosen);
        }
      });
    });

    const printBtn = document.getElementById("print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  function initMobileDrawer() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", () => {
      setOpen(drawer.hidden);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
      }
    });
  }

  function initExperienceFilter() {
    const buttons = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll("#experience-timeline .timeline-item");
    if (!buttons.length || !items.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });

        items.forEach((item) => {
          const categories = (item.getAttribute("data-category") || "").split(" ");
          const show = filter === "all" || categories.includes(filter);
          item.classList.toggle("is-hidden", !show);
          item.classList.remove("is-filtering-in");
          if (show) {
            item.classList.add("is-visible");
            void item.offsetWidth;
            item.classList.add("is-filtering-in");
          }
        });
      });
    });
  }

  function initCopyButtons() {
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        if (!value) return;

        try {
          await navigator.clipboard.writeText(value);
          showToast(`${getTranslation("_toast.copied")} ${value}`);
        } catch {
          const helper = document.createElement("textarea");
          helper.value = value;
          helper.setAttribute("readonly", "");
          helper.style.position = "absolute";
          helper.style.left = "-9999px";
          document.body.appendChild(helper);
          helper.select();
          document.execCommand("copy");
          document.body.removeChild(helper);
          showToast(`${getTranslation("_toast.copied")} ${value}`);
        }
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = (document.getElementById("sender-name")?.value || "").trim();
      const subject = (document.getElementById("sender-subject")?.value || "").trim();
      const message = (document.getElementById("sender-message")?.value || "").trim();

      const mailSubject = encodeURIComponent(`[Portfolio] ${subject} — ${name}`);
      const mailBody = encodeURIComponent(`Hi Moh. Sodik Fikri,\n\n${message}\n\nBest regards,\n${name}`);

      showToast(getTranslation("_toast.mailOpened"));
      window.location.href = `mailto:sodikfikri.job@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    });
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function animateStatCounters(delayMs = 260) {
    if (prefersReducedMotion()) return;
    document.querySelectorAll(".stat-num[data-count-target]").forEach((el) => {
      const target = Number(el.getAttribute("data-count-target"));
      const start = Number(el.getAttribute("data-count-start") || 0);
      const decimals = Number(el.getAttribute("data-count-decimals") || 0);
      const suffix = el.getAttribute("data-count-suffix") || "";
      if (!Number.isFinite(target)) return;

      const duration = 850;
      const startTime = performance.now() + delayMs;

      const tick = (now) => {
        if (now < startTime) {
          window.requestAnimationFrame(tick);
          return;
        }
        const elapsed = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const current = start + (target - start) * eased;
        const formatted = decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
        el.textContent = `${formatted}${suffix}`;
        if (elapsed < 1) {
          window.requestAnimationFrame(tick);
        }
      };

      window.requestAnimationFrame(tick);
    });
  }

  const BASE_SWARM_TEMPO = 0.85;

  const swarmState = {
    active: false,
    rafId: 0,
    finishTimer: 0,
    speed: 1,
    steps: [],
    targets: []
  };

  function restoreTypedStep(step) {
    if (step && step.mode === "type" && step.originalHTML !== undefined) {
      if (step.el.innerHTML !== step.originalHTML) {
        step.el.innerHTML = step.originalHTML;
      }
      step.el.classList.remove("is-typing-host");
      step.tokens = null;
    }
  }

  function finishSwarm(options = {}) {
    if (!swarmState.active) return;
    swarmState.active = false;
    window.cancelAnimationFrame(swarmState.rafId);
    window.clearTimeout(swarmState.finishTimer);

    swarmState.steps.forEach((step) => restoreTypedStep(step));
    swarmState.steps = [];

    swarmState.targets.forEach((el) => {
      el.classList.add("is-built");
      el.classList.remove("swarm-target", "is-typing-host");
    });
    swarmState.targets = [];

    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("is-visible");
      el.style.removeProperty("--reveal-delay");
    });

    const timelineEl = document.querySelector("#experience .timeline");
    if (timelineEl) timelineEl.classList.remove("rail-built");

    document.documentElement.classList.remove("swarm-active");

    const stage = document.getElementById("swarm-stage");
    const boxes = document.getElementById("swarm-boxes");
    const cursors = document.getElementById("swarm-cursors");
    const hud = document.getElementById("swarm-hud");

    if (boxes) boxes.innerHTML = "";
    if (cursors) cursors.innerHTML = "";
    if (stage) stage.hidden = true;
    if (hud) hud.hidden = true;

    if (options.returnTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function prepareTypedStep(step) {
    const el = step.el;
    const originalHTML = el.innerHTML;
    const totalLen = (el.textContent || "").trim().length;
    if (!totalLen) return false;

    const chunkSize = totalLen <= 65 ? 1 : totalLen <= 170 ? 2 : 3;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.trim().length > 0) {
        textNodes.push(node);
      }
    }
    if (!textNodes.length) return false;

    const tokens = [];
    textNodes.forEach((txtNode, nodeIdx) => {
      const str = txtNode.nodeValue;
      const frag = document.createDocumentFragment();
      let i = 0;
      while (i < str.length) {
        let end = i + chunkSize;
        if (/\s/.test(str[i])) {
          end = i + 1;
          while (end < str.length && /\s/.test(str[end])) {
            end += 1;
          }
          // Skip leading HTML indentation before the first visible character
          if (nodeIdx === 0 && i === 0) {
            frag.appendChild(document.createTextNode(str.slice(i, end)));
            i = end;
            continue;
          }
        } else {
          while (end > i + 1 && /\s/.test(str[end - 1])) {
            end -= 1;
          }
        }
        const span = document.createElement("span");
        span.className = "sw-ch";
        span.textContent = str.slice(i, end);
        frag.appendChild(span);
        tokens.push(span);
        i = end;
      }
      txtNode.parentNode.replaceChild(frag, txtNode);
    });

    if (!tokens.length) {
      el.innerHTML = originalHTML;
      return false;
    }

    step.originalHTML = originalHTML;
    step.tokens = tokens;
    step.revealedCount = 0;
    return true;
  }

  function createCaretEl(color) {
    const caret = document.createElement("div");
    caret.className = "swarm-caret";
    caret.style.setProperty("--agent-color", color);
    caret.hidden = true;
    return caret;
  }

  function createCursorEl(agent) {
    const el = document.createElement("div");
    el.className = "swarm-cursor";
    el.style.setProperty("--agent-color", agent.color);
    el.innerHTML = `
      <svg class="swarm-cursor-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5.5 3.2L19.2 11.4L12.6 13.6L9.4 19.8L5.5 3.2Z" fill="${agent.color}" stroke="#06141a" stroke-width="1.6" stroke-linejoin="round"/>
      </svg>
      <span class="swarm-cursor-pill">${agent.label}</span>
    `;
    return el;
  }

  function createBoxEl(step, color) {
    const box = document.createElement("div");
    box.className = step.mode === "type" ? "swarm-box swarm-box--typing" : "swarm-box";
    box.style.setProperty("--agent-color", color);
    box.style.left = `${step.docLeft - window.scrollX}px`;
    box.style.top = `${step.docTop - window.scrollY}px`;
    box.style.width = step.mode === "type" ? `${step.rectW}px` : "0px";
    box.style.height = step.mode === "type" ? `${step.rectH}px` : "0px";
    box.innerHTML = `
      <span class="swarm-box-label">${step.name} · ${Math.round(step.rectW)}×${Math.round(step.rectH)}</span>
      <span class="swarm-corner swarm-corner--tl"></span>
      <span class="swarm-corner swarm-corner--tr"></span>
      <span class="swarm-corner swarm-corner--bl"></span>
      <span class="swarm-corner swarm-corner--br"></span>
    `;
    return box;
  }

  function spawnClickRing(container, docX, docY, color) {
    const x = docX - window.scrollX;
    const y = docY - window.scrollY;
    if (y < -20 || y > window.innerHeight + 20) return;
    const ring = document.createElement("div");
    ring.className = "swarm-click-ring";
    ring.style.setProperty("--agent-color", color);
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    container.appendChild(ring);
    window.setTimeout(() => ring.remove(), 500);
  }

  function buildFullPageSwarmSpecs() {
    const specs = [];
    const stats = Array.from(document.querySelectorAll(".snapshot-stats .stat-box"));
    const pillars = Array.from(document.querySelectorAll("#about .pillar-card"));
    const timelineItems = Array.from(
      document.querySelectorAll("#experience-timeline .timeline-item:not(.is-hidden)")
    );
    const featuredSubRoles = timelineItems[0]
      ? Array.from(timelineItems[0].querySelectorAll(".sub-role"))
      : [];
    const featuredTags = timelineItems[0]
      ? timelineItems[0].querySelector(".pill-row")
      : null;
    const projectCards = Array.from(document.querySelectorAll("#projects .project-card"));
    const skillCards = Array.from(document.querySelectorAll("#skills .skill-card"));
    const eduCards = Array.from(document.querySelectorAll("#education .edu-card"));
    const contactItems = Array.from(document.querySelectorAll("#contact .contact-item"));

    const add = (track, el, name, start, end, mode = "box") => {
      if (el) specs.push({ track, el, name, start, end, mode });
    };

    // Hero (0 - 2650ms) — live headline + summary typing alongside Snapshot card construction
    add(0, document.querySelector(".status-pill"), "status-pill", 40, 460, "box");
    add(0, document.querySelector(".hero-title"), "type:headline", 500, 1580, "type");
    add(0, document.querySelector(".hero-ctas"), "hero-ctas", 1640, 2140, "box");
    add(0, document.querySelector(".hero-meta"), "hero-meta", 2200, 2580, "box");

    add(1, document.querySelector(".hero-card"), "snapshot-card", 80, 680, "box");
    add(1, document.querySelector(".hero-card-header"), "identity", 740, 1180, "box");
    add(1, document.querySelector(".hero-subtitle"), "type:summary", 1240, 2240, "type");
    add(1, document.querySelector(".snapshot-focus"), "core-stack", 2280, 2660, "box");

    add(2, stats[0], "metric-exp", 420, 900, "box");
    add(2, stats[1], "metric-lead", 940, 1380, "box");
    add(2, stats[2], "metric-gpa", 1420, 1860, "box");
    add(2, stats[3], "metric-stack", 1900, 2320, "box");

    // Section 01: Profile / About (2720 - 4760ms)
    add(0, document.querySelector("#about .section-kicker"), "type:01-kicker", 2720, 3060, "type");
    add(0, document.querySelector("#about .section-title"), "type:01-title", 3100, 3760, "type");
    add(0, document.querySelector("#about .section-lead"), "type:01-lead", 3800, 4560, "type");

    add(1, document.querySelector("#about .about-summary-card"), "exec-card", 2780, 3300, "box");
    add(1, document.querySelector("#about .profile-portrait-wrap"), "profile-photo", 3340, 3780, "box");
    add(1, document.querySelector("#about .about-summary-card .card-title"), "type:summary-head", 3820, 4220, "type");
    add(1, document.querySelector("#about .about-highlights"), "key-highlights", 4260, 4720, "box");

    add(2, pillars[0], "pillar-product", 2940, 3620, "box");
    add(2, pillars[1], "pillar-arch", 3680, 4420, "box");

    // Section 02: Experience (4820 - 8350ms)
    add(0, document.querySelector("#experience .section-kicker"), "type:02-kicker", 4820, 5160, "type");
    add(0, document.querySelector("#experience .section-title"), "type:02-title", 5200, 5780, "type");
    add(1, document.querySelector("#experience .filter-group"), "role-filters", 4940, 5480, "box");

    if (timelineItems[0]) {
      add(0, timelineItems[0], "current-company", 5820, 6240, "box");
      add(0, timelineItems[0].querySelector(".timeline-company"), "type:company", 6280, 6760, "type");
      add(1, featuredSubRoles[0], "role-product-lead", 6280, 6740, "box");
      add(2, featuredSubRoles[1], "role-sw-engineer", 6360, 6860, "box");
      add(0, featuredTags, "current-stack", 6880, 7280, "box");
    }

    timelineItems.slice(1).forEach((item, idx) => {
      const track = (idx + 1) % 3;
      const start = 6960 + idx * 430;
      const end = start + 580;
      add(track, item, `role-${idx + 2}`, start, end, "box");
    });

    // Section 03: Projects (8380 - 10520ms)
    add(0, document.querySelector("#projects .section-kicker"), "type:03-kicker", 8380, 8700, "type");
    add(1, document.querySelector("#projects .section-title"), "type:03-title", 8480, 9020, "type");
    add(2, document.querySelector("#projects .section-lead"), "type:03-lead", 8580, 9220, "type");

    add(0, projectCards[0], "proj-lead", 9080, 9720, "box");
    add(1, projectCards[1], "proj-pos-chat", 9220, 9860, "box");
    add(2, projectCards[2], "proj-finance", 9360, 9980, "box");
    add(0, projectCards[3], "proj-dashboard", 9800, 10360, "box");
    add(1, projectCards[4], "proj-hotel", 9940, 10480, "box");

    // Section 04: Skills (10560 - 12220ms)
    add(0, document.querySelector("#skills .section-kicker"), "type:04-kicker", 10560, 10880, "type");
    add(1, document.querySelector("#skills .section-title"), "type:04-title", 10660, 11180, "type");
    add(2, document.querySelector("#skills .section-lead"), "type:04-lead", 10760, 11340, "type");

    add(0, skillCards[0], "skill-product", 11220, 11780, "box");
    add(1, skillCards[1], "skill-frontend", 11320, 11880, "box");
    add(2, skillCards[2], "skill-backend", 11420, 11960, "box");
    add(0, skillCards[3], "skill-data", 11820, 12240, "box");

    // Section 05: Education (12320 - 13720ms)
    add(0, document.querySelector("#education .section-kicker"), "type:05-kicker", 12320, 12640, "type");
    add(1, document.querySelector("#education .section-title"), "type:05-title", 12440, 12960, "type");

    add(0, eduCards[0], "edu-nurul-fikri", 13000, 13580, "box");
    add(1, eduCards[1], "edu-petik", 13080, 13640, "box");
    add(2, eduCards[2], "edu-smk", 13160, 13700, "box");

    // Section 06: Contact & Footer (13780 - 15850ms)
    add(0, document.querySelector("#contact .contact-panel"), "06-contact-card", 13780, 14280, "box");
    add(0, document.querySelector("#contact .section-kicker"), "type:06-kicker", 14340, 14660, "type");
    add(0, document.querySelector("#contact .section-title"), "type:06-title", 14700, 15240, "type");
    add(0, document.querySelector("#contact .contact-info > .card-text"), "type:06-lead", 15280, 15740, "type");

    add(1, document.querySelector("#contact .contact-form"), "contact-form", 14420, 15220, "box");

    contactItems.forEach((item, idx) => {
      add(2, item, `channel-${idx + 1}`, 14360 + idx * 360, 14680 + idx * 360, "box");
    });

    add(1, document.querySelector(".site-footer"), "footer", 15300, 15760, "box");

    return specs;
  }

  function startSwarm() {
    if (prefersReducedMotion()) return;
    if (swarmState.active) finishSwarm();

    const stage = document.getElementById("swarm-stage");
    const boxesEl = document.getElementById("swarm-boxes");
    const cursorsEl = document.getElementById("swarm-cursors");
    const hud = document.getElementById("swarm-hud");
    if (!stage || !boxesEl || !cursorsEl || !hud) return;

    const rawSpecs = buildFullPageSwarmSpecs();
    if (!rawSpecs.length) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const clampX = (x) => Math.min(Math.max(x, 10), Math.max(vw - 196, 16));
    const clampY = (y) => Math.min(Math.max(y, 10), Math.max(vh - 46, 16));

    document.documentElement.classList.add("swarm-measuring");
    const initScrollX = window.scrollX;
    const initScrollY = window.scrollY;

    const steps = rawSpecs.map((spec) => {
      const r = spec.el.getBoundingClientRect();
      const docLeft = r.left + initScrollX;
      const docTop = r.top + initScrollY;
      const step = {
        ...spec,
        docLeft,
        docTop,
        rectW: r.width,
        rectH: r.height,
        docX0: docLeft + 6,
        docY0: docTop + 6,
        docX1: docLeft + Math.max(r.width - 14, 10),
        docY1: docTop + Math.max(r.height - 14, 10),
        box: null,
        typingStarted: false,
        done: false
      };
      if (step.mode === "type") {
        const ok = prepareTypedStep(step);
        if (!ok) {
          step.mode = "box";
        } else {
          const firstTokRect = step.tokens[0].getBoundingClientRect();
          step.docX0 = firstTokRect.left + initScrollX;
          step.docY0 = firstTokRect.top + initScrollY;
        }
      }
      return step;
    });
    document.documentElement.classList.remove("swarm-measuring");

    swarmState.active = true;
    swarmState.steps = steps;
    swarmState.targets = steps.map((s) => s.el);
    swarmState.targets.forEach((el) => {
      el.classList.remove("is-built", "is-visible", "is-typing-host");
      el.classList.add("swarm-target");
    });

    const timelineEl = document.querySelector("#experience .timeline");
    if (timelineEl) timelineEl.classList.remove("rail-built");

    document.documentElement.classList.remove("js-hero-fallback");
    document.documentElement.classList.add("swarm-active");
    boxesEl.innerHTML = "";
    cursorsEl.innerHTML = "";
    stage.hidden = false;
    hud.hidden = false;

    const agents = [
      {
        color: "#2dd4bf",
        label: getTranslation("swarm.agent1"),
        docX: vw * 0.14 + initScrollX,
        docY: vh * 0.72 + initScrollY
      },
      {
        color: "#38bdf8",
        label: getTranslation("swarm.agent2"),
        docX: vw * 0.82 + initScrollX,
        docY: vh * 0.2 + initScrollY
      },
      {
        color: "#fbbf24",
        label: getTranslation("swarm.agent3"),
        docX: vw * 0.78 + initScrollX,
        docY: vh * 0.78 + initScrollY
      }
    ];

    agents.forEach((agent) => {
      agent.originDocX = agent.docX;
      agent.originDocY = agent.docY;
      agent.caretEl = createCaretEl(agent.color);
      boxesEl.appendChild(agent.caretEl);
      agent.el = createCursorEl(agent);
      agent.el.style.transform = `translate3d(${clampX(agent.docX - initScrollX)}px, ${clampY(agent.docY - initScrollY)}px, 0)`;
      cursorsEl.appendChild(agent.el);
    });

    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const maxStepEnd = Math.max(...steps.map((s) => s.end));
    const returnStart = maxStepEnd + 220;
    const totalDuration = returnStart + 650;

    let virtualElapsed = 0;
    let lastNow = performance.now();
    let camY = initScrollY;
    let countersStarted = false;
    let railRevealed = false;

    const frame = (now) => {
      if (!swarmState.active) return;
      const dtMs = Math.min(now - lastNow, 50);
      lastNow = now;
      const effectiveSpeed = BASE_SWARM_TEMPO * swarmState.speed;
      virtualElapsed += dtMs * effectiveSpeed;

      if (!countersStarted && virtualElapsed >= 850) {
        countersStarted = true;
        animateStatCounters(0);
      }

      if (!railRevealed && virtualElapsed >= 5820) {
        railRevealed = true;
        if (timelineEl) timelineEl.classList.add("rail-built");
      }

      // Compute smooth camera scroll target following active sections
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
      let desiredCamY = camY;
      if (virtualElapsed < 1950) {
        desiredCamY = 0;
      } else if (virtualElapsed < returnStart) {
        const currentSteps = steps.filter(
          (s) => virtualElapsed >= s.start - 180 && virtualElapsed <= s.end + 120
        );
        if (currentSteps.length) {
          const avgDocTop =
            currentSteps.reduce((sum, s) => sum + s.docTop, 0) / currentSteps.length;
          desiredCamY = Math.min(Math.max(avgDocTop - Math.min(130, vh * 0.16), 0), maxScroll);
        }
      } else {
        desiredCamY = 0;
      }

      const followRate = virtualElapsed >= returnStart ? 7.5 : 5.2;
      camY += (desiredCamY - camY) * (1 - Math.exp(-(dtMs / 1000) * followRate * effectiveSpeed));
      window.scrollTo(0, camY);

      const curScrollX = window.scrollX;
      const curScrollY = window.scrollY;

      [0, 1, 2].forEach((trackIdx) => {
        const agent = agents[trackIdx];
        const trackSteps = steps.filter((s) => s.track === trackIdx);
        let activeStep = null;
        let prevStep = null;

        for (let i = 0; i < trackSteps.length; i += 1) {
          const s = trackSteps[i];
          if (virtualElapsed >= s.start && virtualElapsed <= s.end) {
            activeStep = s;
            prevStep = i > 0 ? trackSteps[i - 1] : null;
            break;
          }
          if (virtualElapsed > s.end) {
            prevStep = s;
          }
        }

        trackSteps.forEach((s) => {
          if (virtualElapsed >= s.end && !s.done) {
            s.done = true;
            if (s.mode === "type") {
              restoreTypedStep(s);
              agent.caretEl.hidden = true;
            }
            s.el.classList.add("is-built", "is-visible");
            if (s.box) {
              s.box.style.width = `${s.rectW}px`;
              s.box.style.height = `${s.rectH}px`;
              s.box.classList.add("is-fading");
            }
            spawnClickRing(boxesEl, s.docX1, s.docY1, agent.color);
          }

          // Keep every active/fading wireframe glued to DOM position during scroll
          if (s.box) {
            s.box.style.left = `${s.docLeft - curScrollX}px`;
            s.box.style.top = `${s.docTop - curScrollY}px`;
          }
        });

        if (activeStep) {
          const p = Math.min(
            Math.max((virtualElapsed - activeStep.start) / (activeStep.end - activeStep.start), 0),
            1
          );
          const fromX = prevStep ? prevStep.docX1 : agent.originDocX;
          const fromY = prevStep ? prevStep.docY1 : agent.originDocY;

          if (activeStep.mode === "type") {
            if (p < 0.24) {
              agent.caretEl.hidden = true;
              const moveP = easeInOutCubic(p / 0.24);
              agent.docX = fromX + (activeStep.docX0 - fromX) * moveP;
              agent.docY = fromY + (activeStep.docY0 - fromY) * moveP;
            } else {
              if (!activeStep.typingStarted) {
                activeStep.typingStarted = true;
                activeStep.el.classList.add("is-typing-host", "is-built");
                if (!activeStep.box) {
                  activeStep.box = createBoxEl(activeStep, agent.color);
                  boxesEl.appendChild(activeStep.box);
                }
              }

              const typeP = Math.min(Math.max((p - 0.24) / 0.72, 0), 1);
              const targetCount = Math.ceil(typeP * activeStep.tokens.length);

              while (activeStep.revealedCount < targetCount) {
                activeStep.tokens[activeStep.revealedCount].classList.add("is-typed");
                activeStep.revealedCount += 1;
              }

              const activeTok =
                activeStep.tokens[Math.max(activeStep.revealedCount - 1, 0)];
              const tokRect = activeTok.getBoundingClientRect();
              const caretDocX =
                (activeStep.revealedCount > 0 ? tokRect.right : tokRect.left) + curScrollX;
              const caretDocY = tokRect.top + curScrollY;
              const caretH = Math.max(tokRect.height * 0.92, 16);

              agent.caretEl.hidden = false;
              agent.caretEl.style.height = `${caretH}px`;
              agent.caretEl.style.transform = `translate3d(${(caretDocX - curScrollX).toFixed(1)}px, ${(caretDocY - curScrollY).toFixed(1)}px, 0)`;

              agent.docX = caretDocX + 3;
              agent.docY = caretDocY + caretH * 0.52;
              activeStep.docX1 = caretDocX;
              activeStep.docY1 = caretDocY + caretH * 0.5;
            }
          } else {
            agent.caretEl.hidden = true;
            if (p < 0.34) {
              const moveP = easeInOutCubic(p / 0.34);
              agent.docX = fromX + (activeStep.docX0 - fromX) * moveP;
              agent.docY = fromY + (activeStep.docY0 - fromY) * moveP;
            } else {
              if (!activeStep.box) {
                activeStep.box = createBoxEl(activeStep, agent.color);
                boxesEl.appendChild(activeStep.box);
              }
              const dragP = easeInOutCubic((p - 0.34) / 0.66);
              agent.docX = activeStep.docX0 + (activeStep.docX1 - activeStep.docX0) * dragP;
              agent.docY = activeStep.docY0 + (activeStep.docY1 - activeStep.docY0) * dragP;
              activeStep.box.style.width = `${Math.max(activeStep.rectW * dragP, 8)}px`;
              activeStep.box.style.height = `${Math.max(activeStep.rectH * dragP, 8)}px`;
            }
          }
        } else {
          agent.caretEl.hidden = true;
          if (virtualElapsed > maxStepEnd + 80) {
            agent.el.classList.add("is-leaving");
          }
        }

        const vx = clampX(agent.docX - curScrollX);
        const vy = clampY(agent.docY - curScrollY);
        agent.el.style.transform = `translate3d(${vx.toFixed(1)}px, ${vy.toFixed(1)}px, 0)`;
      });

      if (virtualElapsed < totalDuration) {
        swarmState.rafId = window.requestAnimationFrame(frame);
      } else {
        swarmState.finishTimer = window.setTimeout(() => finishSwarm({ returnTop: true }), 120);
      }
    };

    swarmState.rafId = window.requestAnimationFrame(frame);
  }

  function initCursorSwarm() {
    const skipBtn = document.getElementById("swarm-skip-btn");
    const speedBtn = document.getElementById("swarm-speed-btn");
    const replayBtn = document.getElementById("swarm-replay-btn");

    if (skipBtn) {
      skipBtn.addEventListener("click", () => finishSwarm());
    }

    if (speedBtn) {
      speedBtn.addEventListener("click", () => {
        swarmState.speed = swarmState.speed === 1 ? 2 : 1;
        speedBtn.textContent = `${swarmState.speed}×`;
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        if (window.scrollY > 4) {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
        window.requestAnimationFrame(() => startSwarm());
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && swarmState.active) {
        finishSwarm();
      }
    });

    // Interrupt auto-scroll cleanly if visitor interacts manually via wheel or touch
    window.addEventListener(
      "wheel",
      () => {
        if (swarmState.active) finishSwarm();
      },
      { passive: true }
    );

    window.addEventListener(
      "touchstart",
      () => {
        if (swarmState.active) finishSwarm();
      },
      { passive: true }
    );

    window.addEventListener(
      "resize",
      () => {
        if (swarmState.active) finishSwarm();
      },
      { passive: true }
    );

    if (!prefersReducedMotion() && window.scrollY < 140) {
      window.requestAnimationFrame(() => startSwarm());
    } else {
      document.documentElement.classList.add("js-hero-fallback");
      animateStatCounters(260);
    }
  }

  function initExecutiveMotion() {
    if (prefersReducedMotion()) return;

    document.documentElement.classList.add("js-motion");

    // Stagger siblings cleanly inside multi-card groups
    document
      .querySelectorAll(".bento-grid, .skills-grid, .edu-grid, .pillars-stack, .timeline")
      .forEach((group) => {
        const items = group.querySelectorAll(".reveal");
        items.forEach((item, index) => {
          const delay = Math.min(index * 75, 300);
          item.style.setProperty("--reveal-delay", `${delay}ms`);
        });
      });

    // Subtle scroll progress bar across top of header
    const progressEl = document.getElementById("scroll-progress");
    if (progressEl) {
      let ticking = false;
      const updateProgress = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;
        progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
        ticking = false;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateProgress);
          }
        },
        { passive: true }
      );
      updateProgress();
    }

    // Subtle cursor radial spotlight on desktop hover devices
    if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
      document.querySelectorAll(".card, .hero-card").forEach((card) => {
        card.addEventListener("pointermove", (event) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
          card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
        });
      });
    }
  }

  function initScrollSpyAndReveal() {
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      document.documentElement.classList.add("js-reveal");
      const revealObserver = new IntersectionObserver(
        (entries) => {
          if (swarmState.active) return;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              setTimeout(() => {
                entry.target.style.removeProperty("--reveal-delay");
              }, 900);
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    }

    const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => spyObserver.observe(sec));
    }
  }

  function initYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initYear();
    initThemeAndLang();
    initMobileDrawer();
    initExperienceFilter();
    initCopyButtons();
    initContactForm();
    initExecutiveMotion();
    initCursorSwarm();
    initScrollSpyAndReveal();
  });
})();
